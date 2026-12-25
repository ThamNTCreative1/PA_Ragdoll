using System.Collections.Generic;
using _Project.Scripts.Breakable;
using _Project.Scripts.Weapon;
using NUnit.Framework;
using Sandbox.Combat;
using Sandbox.Ragdoll;
using UnityEditor;
using UnityEngine;

namespace N99.EditorTests
{
    using Ragdoll = Sandbox.Ragdoll.Ragdoll;

    /// <summary>Task 8 fix 1: what a bullet passes through and what stops it (source BulletImpactResolver.TryHit).</summary>
    public sealed class WeaponHitTests
    {
        private const string ZombiePrefab = "Assets/_N99_/Prefabs/Character/Zombies/Zombie_1.prefab";
        private const string CratePrefab = "Assets/_N99_/Prefabs/Props/Breakable_Crate.prefab";
        // Far from the level geometry of whatever scene is open.
        private static readonly Vector2 Origin = new Vector2(500f, 500f);
        private readonly List<Object> _trash = new List<Object>();

        [TearDown]
        public void TearDown()
        {
            foreach (Object o in this._trash) if (o) Object.DestroyImmediate(o);
            this._trash.Clear();
        }

        [Test]
        public void Bullet_PassesDeadBody_HitsLiveZombieBehind()
        {
            Ragdoll front = this.NewZombie(Origin);
            Ragdoll back = this.NewZombie(Origin + new Vector2(3f, 0f));
            front.GetComponent<CharacterLife>().Kill();
            Dictionary<RagdollPart, float> frontHp = Snapshot(front);
            float backHp = TotalHp(back);

            this.Shoot((Vector2)front.Head.Collider.bounds.center + new Vector2(-3f, 0f));

            Assert.Less(TotalHp(back), backHp, "the live zombie behind takes the round");
            foreach (KeyValuePair<RagdollPart, float> kv in frontHp)
                Assert.AreEqual(kv.Value, kv.Key.GetComponent<PartHealth>().Hp, 1e-4f, "dead body untouched: " + kv.Key.name);
        }

        [Test]
        public void Bullet_PassesZeroHpPart_HitsLiveZombieBehind()
        {
            Ragdoll front = this.NewZombie(Origin);
            Ragdoll back = this.NewZombie(Origin + new Vector2(3f, 0f));
            PartHealth frontHead = front.Head.GetComponent<PartHealth>();
            frontHead.Apply(100f);
            Assert.AreEqual(0f, frontHead.Hp, 1e-4f);
            Assert.IsFalse(WeaponSystem.IsHittablePart(front.Head));
            float backHp = TotalHp(back);

            this.Shoot((Vector2)front.Head.Collider.bounds.center + new Vector2(-3f, 0f));

            Assert.Less(TotalHp(back), backHp, "the round goes through the 0-hp head");
        }

        [Test]
        public void Bullet_SeveredPart_IsNotHittable()
        {
            Ragdoll zombie = this.NewZombie(Origin);
            RagdollPart hand = zombie.HandRight;
            this._trash.Add(zombie.DetachPart(hand));
            Assert.IsFalse(WeaponSystem.IsHittablePart(hand));
            Assert.IsTrue(WeaponSystem.IsHittablePart(zombie.Head));
        }

        [Test]
        public void Bullet_BreaksCrate()
        {
            var prefab = AssetDatabase.LoadAssetAtPath<GameObject>(CratePrefab);
            Assert.IsNotNull(prefab, CratePrefab);
            GameObject crate = Object.Instantiate(prefab, new Vector3(Origin.x, Origin.y, 0f), Quaternion.identity);
            this._trash.Add(crate);
            BreakableBody body = crate.GetComponent<BreakableBody>();

            bool stopped = this.Shoot(Origin + new Vector2(-3f, 0f));

            Assert.IsTrue(stopped, "the crate stops the round");
            Assert.IsTrue(body.IsBroken, "the crate breaks");
        }

        // ------------------------------------------------------------------ helpers

        /// <summary>Fires one auto round (damage 6, the Pistol's) along +x; true when it was consumed.</summary>
        private bool Shoot(Vector2 from)
        {
            Physics2D.SyncTransforms();
            var go = new GameObject("TestBullet");
            this._trash.Add(go);
            BulletBody bullet = go.AddComponent<BulletBody>();
            bullet.Launch(from, Vector2.right, 6f, false, null);
            for (int i = 0; i < 20; i++)
            {
                if (!bullet.Step(0.05f)) return bullet.Position.x < from.x + 20f;
            }
            return false;
        }

        private Ragdoll NewZombie(Vector2 at)
        {
            var prefab = AssetDatabase.LoadAssetAtPath<GameObject>(ZombiePrefab);
            Assert.IsNotNull(prefab, ZombiePrefab);
            var go = (GameObject)PrefabUtility.InstantiatePrefab(prefab);
            this._trash.Add(go);
            PrefabUtility.UnpackPrefabInstance(go, PrefabUnpackMode.Completely, InteractionMode.AutomatedAction);
            go.transform.position = new Vector3(at.x, at.y, 0f);
            Ragdoll ragdoll = go.GetComponent<Ragdoll>();
            ragdoll.Initialize();
            CharacterLife life = go.GetComponent<CharacterLife>();
            if (life) life.Initialize();
            foreach (Rigidbody2D rb in go.GetComponentsInChildren<Rigidbody2D>())
            {
                rb.position = rb.transform.position;
                rb.rotation = rb.transform.eulerAngles.z;
            }
            return ragdoll;
        }

        private static float TotalHp(Ragdoll ragdoll)
        {
            float sum = 0f;
            foreach (RagdollPart part in ragdoll.Parts)
            {
                PartHealth h = part.GetComponent<PartHealth>();
                if (h) sum += h.Hp;
            }
            return sum;
        }

        private static Dictionary<RagdollPart, float> Snapshot(Ragdoll ragdoll)
        {
            var hp = new Dictionary<RagdollPart, float>();
            foreach (RagdollPart part in ragdoll.Parts)
            {
                PartHealth h = part.GetComponent<PartHealth>();
                if (h) hp[part] = h.Hp;
            }
            return hp;
        }
    }
}
