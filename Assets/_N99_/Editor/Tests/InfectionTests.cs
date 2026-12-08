using System.Collections.Generic;
using N99.EditorTools;
using NUnit.Framework;
using Sandbox.Character;
using Sandbox.Ragdoll;
using Sandbox.Zombie;
using UnityEditor;
using UnityEngine;

namespace N99.EditorTests
{
    using Ragdoll = Sandbox.Ragdoll.Ragdoll;

    /// <summary>Task 9: roster pairs, bite counting and the conversion request.</summary>
    public sealed class InfectionTests
    {
        private const string CharRoot = "Assets/_N99_/Prefabs/Character/";
        private readonly List<Object> _trash = new List<Object>();
        private int _requests;
        private bool _failConversion;

        [SetUp]
        public void SetUp()
        {
            this._requests = 0;
            this._failConversion = false;
            // Stands in for the real conversion: a non-null handle means it happened.
            ZombieInfector.Converter = h => { this._requests++; return this._failConversion ? null : h; };
        }

        [TearDown]
        public void TearDown()
        {
            ZombieInfector.Converter = CharacterConverter.Convert;
            foreach (Object o in this._trash) if (o) Object.DestroyImmediate(o);
            this._trash.Clear();
        }

        [Test]
        public void Roster_EveryHumanHasZombie()
        {
            var roster = AssetDatabase.LoadAssetAtPath<CharacterRoster>(N99ZombieSetup.RosterPath);
            Assert.IsNotNull(roster, "roster asset");
            var human1 = AssetDatabase.LoadAssetAtPath<GameObject>(CharRoot + "Humans/Human_1.prefab");
            Assert.AreEqual(roster, human1.GetComponent<HumanInfection>().Roster, "humans carry the roster");

            string[,] items = N99SceneBuilder.Items;
            int humans = 0;
            for (int i = 0; i < items.GetLength(0); i++)
            {
                if (!items[i, 1].StartsWith("Humans/")) continue;
                var prefab = AssetDatabase.LoadAssetAtPath<GameObject>(CharRoot + items[i, 1] + ".prefab");
                Assert.IsNotNull(prefab, items[i, 1]);
                humans++;
                CharacterIdentity id = prefab.GetComponent<CharacterIdentity>();
                Assert.AreEqual(Faction.Human, id.Faction, items[i, 1]);
                GameObject zombie = roster.ZombieFor(id.VariantId);
                Assert.IsNotNull(zombie, items[i, 1] + " has no zombie pair");
                CharacterIdentity zid = zombie.GetComponent<CharacterIdentity>();
                Assert.AreEqual(Faction.Zombie, zid.Faction, zombie.name);
                Assert.AreEqual(id.VariantId, zid.VariantId, zombie.name);
                Assert.IsNotNull(zombie.GetComponent<CharacterHandle>(), zombie.name + " poolable");
                Assert.IsNotNull(zombie.GetComponent<ZombieChaseAgent>(), zombie.name + " chases");
                Assert.IsNotNull(zombie.GetComponent<ZombieInfector>(), zombie.name + " infects");
            }
            Assert.Greater(humans, 0);
        }

        [Test]
        public void Infection_ThreeBites_Converts()
        {
            Ragdoll human = this.New("Humans/Human_1");
            ZombieInfector infector = this.New("Zombies/Zombie_1").GetComponent<ZombieInfector>();
            RagdollPart torso = human.Torso;

            Assert.AreEqual(ZombieInfector.BiteResult.Counted, infector.RegisterBite(torso, 1.0));
            Assert.AreEqual(ZombieInfector.BiteResult.Counted, infector.RegisterBite(torso, 1.1));
            Assert.AreEqual(ZombieInfector.BiteResult.Converted, infector.RegisterBite(torso, 1.2));
            Assert.AreEqual(ZombieInfector.BiteResult.None, infector.RegisterBite(torso, 1.3), "no bite after infection");
            Assert.AreEqual(ZombieInfector.BiteResult.None, infector.RegisterBite(human.Head, 1.4), "other parts too");

            Assert.AreEqual(1, this._requests);
            Assert.IsTrue(human.GetComponent<HumanInfection>().IsInfected);
        }

        [Test]
        public void Infection_FailedConversion_StaysBiteable()
        {
            this._failConversion = true;
            Ragdoll human = this.New("Humans/Human_1");
            ZombieInfector infector = this.New("Zombies/Zombie_1").GetComponent<ZombieInfector>();
            RagdollPart torso = human.Torso;

            infector.RegisterBite(torso, 1.0);
            infector.RegisterBite(torso, 1.1);
            Assert.AreEqual(ZombieInfector.BiteResult.Counted, infector.RegisterBite(torso, 1.2), "failed conversion");
            Assert.IsFalse(human.GetComponent<HumanInfection>().IsInfected, "not left un-biteable");
            Assert.AreEqual(1, this._requests);

            this._failConversion = false;
            Assert.AreEqual(ZombieInfector.BiteResult.Converted, infector.RegisterBite(torso, 1.3), "next bite tries again");
            Assert.AreEqual(2, this._requests);
        }

        [Test]
        public void Infection_BitesWithin50ms_CountOnce()
        {
            Ragdoll human = this.New("Humans/Human_1");
            ZombieInfector infector = this.New("Zombies/Zombie_1").GetComponent<ZombieInfector>();
            InfectionCounter counter = human.Head.GetComponent<InfectionCounter>();

            infector.RegisterBite(human.Head, 1.0);
            infector.RegisterBite(human.Head, 1.02);
            infector.RegisterBite(human.Head, 1.04);

            Assert.AreEqual(2f, counter.Life, 1e-4f);
            Assert.AreEqual(1, infector.BiteCount);
            Assert.AreEqual(0, this._requests);
        }

        [Test]
        public void Infection_ZombieAndDeadAndFrozen_NotBitten()
        {
            Ragdoll other = this.New("Zombies/Zombie_2");
            Ragdoll zombieBody = this.New("Zombies/Zombie_1");
            ZombieInfector infector = zombieBody.GetComponent<ZombieInfector>();
            Assert.AreEqual(ZombieInfector.BiteResult.None, infector.RegisterBite(other.Torso, 1.0), "zombie on zombie");

            Ragdoll human = this.New("Humans/Human_1");
            zombieBody.SetRigid(true);
            Assert.AreEqual(ZombieInfector.BiteResult.None, infector.RegisterBite(human.Torso, 2.0), "frozen zombie");
            zombieBody.SetRigid(false);

            human.GetComponent<Sandbox.Combat.CharacterLife>().Kill();
            Assert.AreEqual(ZombieInfector.BiteResult.None, infector.RegisterBite(human.Torso, 3.0), "dead human");
        }

        [Test]
        public void Infection_Reset_RestoresCounters()
        {
            Ragdoll human = this.New("Humans/Human_1");
            ZombieInfector infector = this.New("Zombies/Zombie_1").GetComponent<ZombieInfector>();
            infector.RegisterBite(human.Torso, 1.0);
            infector.RegisterBite(human.Torso, 1.1);
            infector.RegisterBite(human.Torso, 1.2);
            HumanInfection infection = human.GetComponent<HumanInfection>();

            infection.Initialize();

            Assert.IsFalse(infection.IsInfected);
            Assert.AreEqual(3f, human.Torso.GetComponent<InfectionCounter>().Life, 1e-4f);
        }

        [Test]
        public void Convert_ErasedHuman_ReturnsNullWithoutThrowing()
        {
            Ragdoll human = this.New("Humans/Human_1");
            human.gameObject.SetActive(false);
            Assert.IsNull(CharacterConverter.Convert(human.GetComponent<CharacterHandle>()));
            Assert.IsNull(CharacterConverter.Convert(null));
        }

        [Test]
        public void JumpObserver_HopsOncePerCooldown()
        {
            var jump = new ZombieJumpObserver();
            int hops = 0;
            for (int i = 0; i < 100; i++)
            {
                jump.Advance(0.02f);
                if (jump.ShouldJump(true, true, 1f)) hops++;
            }
            Assert.AreEqual(2, hops);
        }

        private Ragdoll New(string rel)
        {
            var prefab = AssetDatabase.LoadAssetAtPath<GameObject>(CharRoot + rel + ".prefab");
            Assert.IsNotNull(prefab, rel);
            var go = (GameObject)PrefabUtility.InstantiatePrefab(prefab);
            this._trash.Add(go);
            PrefabUtility.UnpackPrefabInstance(go, PrefabUnpackMode.Completely, InteractionMode.AutomatedAction);
            Ragdoll ragdoll = go.GetComponent<Ragdoll>();
            ragdoll.Initialize();
            foreach (ICharacterSpawnReset reset in go.GetComponents<ICharacterSpawnReset>()) reset.Initialize();
            return ragdoll;
        }
    }
}
