using _Project.Scripts.Ice;
using NUnit.Framework;
using Sandbox.Ragdoll;
using UnityEditor;
using UnityEngine;

namespace N99.EditorTests
{
    using Ragdoll = Sandbox.Ragdoll.Ragdoll;

    /// <summary>Task 11: the Ice Gun's freeze and thaw.</summary>
    public sealed class IceTests
    {
        private GameObject _go;

        [TearDown]
        public void TearDown()
        {
            if (this._go) Object.DestroyImmediate(this._go);
        }

        private CharacterIce Spawn(out Ragdoll ragdoll)
        {
            var prefab = AssetDatabase.LoadAssetAtPath<GameObject>("Assets/_N99_/Prefabs/Character/Humans/Human_1.prefab");
            this._go = (GameObject)PrefabUtility.InstantiatePrefab(prefab);
            ragdoll = this._go.GetComponent<Ragdoll>();
            ragdoll.Initialize();
            CharacterIce ice = this._go.GetComponent<CharacterIce>();
            Assert.IsNotNull(ice, "CharacterIce on the character");
            return ice;
        }

        [Test]
        public void Freeze_ThenThaws()
        {
            CharacterIce ice = this.Spawn(out Ragdoll ragdoll);
            ice.Freeze(0.1f);
            Assert.IsTrue(ice.IsFrozen);
            Assert.IsTrue(ragdoll.IsRigid);
            ice.Tick(0.05f);
            Assert.IsTrue(ice.IsFrozen, "not yet");
            ice.Tick(0.06f);
            Assert.IsFalse(ice.IsFrozen);
            Assert.IsFalse(ragdoll.IsRigid);
        }

        [Test]
        public void Thaw_RestoresColours()
        {
            CharacterIce ice = this.Spawn(out Ragdoll ragdoll);
            var before = new System.Collections.Generic.List<Color>();
            foreach (RagdollPart p in ragdoll.Parts) before.Add(p.Sprite ? p.Sprite.color : Color.clear);
            ice.Freeze(1f);
            RagdollPart first = ragdoll.Parts[0];
            Assert.Greater(ragdoll.Parts.Count, 0);
            Assert.AreNotEqual(before[0], first.Sprite.color, "tinted");
            ice.Thaw();
            for (int i = 0; i < before.Count; i++)
                if (ragdoll.Parts[i].Sprite) Assert.AreEqual(before[i], ragdoll.Parts[i].Sprite.color, "part " + i);
        }

        [Test]
        public void Initialize_ClearsFrozenState()
        {
            CharacterIce ice = this.Spawn(out Ragdoll ragdoll);
            ice.Freeze(5f);
            ice.Initialize();
            Assert.IsFalse(ice.IsFrozen);
            Assert.IsFalse(ragdoll.IsRigid);
        }
    }
}
