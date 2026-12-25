using System.Collections.Generic;
using _Project.Scripts.World;
using NUnit.Framework;
using Sandbox.Character;
using Sandbox.Combat;
using Sandbox.Monster;
using Sandbox.Zombie;
using UnityEditor;
using UnityEngine;

namespace N99.EditorTests
{
    using Ragdoll = Sandbox.Ragdoll.Ragdoll;

    /// <summary>Task 10: the Huggy Wuggy monsters (spawn ON, damage bridge, death, zombie touch, motor sign).</summary>
    public sealed class MonsterTests
    {
        private const string MonsterRoot = "Assets/_N99_/Prefabs/Character/Monsters/";
        private const string CharRoot = "Assets/_N99_/Prefabs/Character/";
        private readonly List<Object> _trash = new List<Object>();

        [TearDown]
        public void TearDown()
        {
            foreach (Object o in this._trash) if (o) Object.DestroyImmediate(o);
            this._trash.Clear();
            // Severed pieces leave the monster's hierarchy and are registered on their own.
            foreach (GameObject go in new List<GameObject>(PlacedObjects.All))
                if (go && go.GetComponent<MonsterPart>()) Object.DestroyImmediate(go);
        }

        private static IEnumerable<string> Monsters()
        {
            foreach (string name in N99.EditorTools.N99MonsterSetup.Monsters)
                if (AssetDatabase.LoadAssetAtPath<GameObject>(MonsterRoot + name + ".prefab")) yield return name;
        }

        [Test]
        public void PosedMonster_CanBePickedWhileKinematic()
        {
            var go = new GameObject("Posed monster part");
            this._trash.Add(go);
            go.transform.position = new Vector3(150f, 150f, 0f);
            var rb = go.AddComponent<Rigidbody2D>();
            rb.bodyType = RigidbodyType2D.Kinematic;
            go.AddComponent<BoxCollider2D>();
            var part = go.AddComponent<MonsterPart>();
            Physics2D.SyncTransforms();

            Assert.IsNull(Sandbox.Interaction.BodyPicker.Pick(rb.position));
            part.IsPosedKinematic = true;
            Assert.AreSame(rb, Sandbox.Interaction.BodyPicker.Pick(rb.position));
            part.IsPosedKinematic = false;
            Assert.IsNull(Sandbox.Interaction.BodyPicker.Pick(rb.position));
            rb.bodyType = RigidbodyType2D.Dynamic;
            Assert.AreSame(rb, Sandbox.Interaction.BodyPicker.Pick(rb.position));
        }

        [Test]
        public void Monster_PrefabIsAnItem()
        {
            int count = 0;
            foreach (string name in Monsters())
            {
                GameObject prefab = AssetDatabase.LoadAssetAtPath<GameObject>(MonsterRoot + name + ".prefab");
                Assert.IsNull(prefab.GetComponent<CharacterHandle>(), name + ": placed as an item, not a character");
                Assert.IsNotNull(prefab.GetComponent<IMonsterBody>(), name + " body");
                // Verity is a sphere that never moves on its own: no locomotion, no brain (as the source).
                if (!prefab.GetComponent<VerityBody>())
                {
                    Assert.IsNotNull(prefab.GetComponent<IMonsterLocomotion>(), name + " locomotion");
                    Assert.IsNotNull(prefab.GetComponent<MonsterBrain>(), name);
                }
                Assert.IsNotNull(prefab.GetComponent<MonsterHealth>(), name);
                // Verity Monster's and Verity's source prefabs have no attack voice: silent, as the source.
                if ((name != "VerityMonster") && (name != "Verity")) Assert.IsNotNull(prefab.GetComponent<MonsterSounds>(), name);
                // The humanoid rigs play AC_VerityMonster; Catnap's gait is procedural, with no Animator.
                if (prefab.GetComponent<MonsterStance>())
                    Assert.IsNotNull(prefab.GetComponentInChildren<Animator>(true).runtimeAnimatorController, name + " animator");
                foreach (Component c in prefab.GetComponentsInChildren<Component>(true))
                    Assert.IsNotNull(c, name + ": no missing script");
                count++;
            }
            Assert.AreEqual(System.Enum.GetValues(typeof(N99.Playable.TutorialMonster)).Length, count, "every tutorial choice needs a prefab");
        }

        [Test]
        public void Monster_SpawnsOn()
        {
            foreach (string name in Monsters())
            {
                MonsterBrain brain = this.New(name).GetComponent<MonsterBrain>();
                if (!brain) continue; // Verity never hunts
                brain.Initialize(); // what Awake runs on a placed instance
                Assert.IsTrue(brain.IsOn, name + " starts switched ON");
                Assert.IsTrue(brain.IsHostile, name + " is a target for humans and zombies");
                Assert.IsNotNull(brain.Locomotion, name);
            }
        }

        [Test]
        public void Monster_DamageBridge()
        {
            GameObject monster = this.New("HuggyWuggyMonster");
            MonsterPartHealth piece = ArmPiece(monster);
            float before = piece.Health;
            Assert.Greater(before, 10f);

            Damage.Hit(piece.Part, 10f, piece.transform.position, Vector2.zero, DamageKind.Bullet);

            Assert.AreEqual(before - 10f, piece.Health, 1e-4f);
            Assert.IsTrue(Damage.IsHittable(piece.Part));
        }

        [Test]
        public void Monster_LimbDepleted_ComesOff()
        {
            GameObject monster = this.New("HuggyWuggyMonster");
            MonsterPartHealth piece = ArmPiece(monster);

            Damage.Hit(piece.Part, 1000f, piece.transform.position, Vector2.zero, DamageKind.Melee);

            Assert.IsTrue(piece.IsDetached);
            Assert.IsFalse(piece.transform.IsChildOf(monster.transform), "severed limb leaves the rig");
            Assert.IsTrue(PlacedObjects.RootOf(piece.transform), "severed limb is erasable");
            Assert.IsFalse(monster.GetComponent<MonsterHealth>().IsDead);
        }

        [Test]
        public void Monster_HeadDepleted_Dies_AndFades()
        {
            GameObject monster = this.New("HuggyWuggyMonster");
            MonsterHealth health = monster.GetComponent<MonsterHealth>();
            MonsterPartHealth head = null;
            foreach (MonsterPartHealth p in health.Pieces) if (p.Part.IsHead) head = p;
            Assert.IsNotNull(head);
            int died = 0;
            health.Died += h => died++;

            Damage.Hit(head.Part, 1000f, head.transform.position, Vector2.zero, DamageKind.Bullet);
            Damage.Hit(head.Part, 1000f, head.transform.position, Vector2.zero, DamageKind.Bullet);

            Assert.IsTrue(health.IsDead);
            Assert.AreEqual(1, died);
            Assert.IsTrue(monster.GetComponent<MonsterStance>().IsCollapsed);
            Assert.IsFalse(monster.GetComponent<MonsterBrain>().IsHostile, "a dead monster is no target");
            Assert.IsNotNull(monster.GetComponent<PartFade>(), "corpse fades like a character's");
            Assert.IsFalse(Damage.IsHittable(head.Part));
        }

        [Test]
        public void Monster_ZombieTouch_Takes1Hp_OnTheBiteClock()
        {
            GameObject monster = this.New("HuggyWuggyMonster");
            MonsterPartHealth piece = ArmPiece(monster);
            float before = piece.Health;
            ZombieInfector infector = this.NewCharacter("Zombies/Zombie_1").GetComponent<ZombieInfector>();

            Assert.AreEqual(1f, ZombieInfector.MonsterBiteDamage, "source ContactDamage 1");
            Assert.IsTrue(infector.HitMonster(piece.Part, 1.0, piece.transform.position));
            Assert.AreEqual(before - 1f, piece.Health, 1e-4f);
            Assert.IsFalse(infector.HitMonster(piece.Part, 1.01, piece.transform.position), "0.05 s clock");
            Assert.AreEqual(before - 1f, piece.Health, 1e-4f);
            Assert.IsTrue(infector.HitMonster(piece.Part, 1.1, piece.transform.position));
            Assert.AreEqual(2, infector.MonsterHitCount);
        }

        [Test]
        public void Monster_Turn_AfterSeveredLimbDestroyed_NoThrow_MirrorsRemainingJoints()
        {
            GameObject monster = this.New("HuggyWuggyMonster");
            MonsterStance stance = monster.GetComponent<MonsterStance>();
            stance.Face(1f); // builds the part caches while the arm is still on
            MonsterPartHealth arm = ArmPiece(monster);
            HingeJoint2D knee = null;
            foreach (MonsterPartHealth p in monster.GetComponent<MonsterHealth>().Pieces)
                if (p && p.name == "legNear_1") knee = p.Part.Hinge;
            Assert.IsNotNull(knee);
            Assert.IsTrue(knee.useLimits);
            JointAngleLimits2D before = knee.limits;

            Damage.Hit(arm.Part, 1000f, arm.transform.position, Vector2.zero, DamageKind.Bullet);
            Assert.IsTrue(arm.IsDetached);
            Object.DestroyImmediate(arm.gameObject); // its fade despawned it

            Assert.DoesNotThrow(() => stance.Face(-1f));
            Assert.AreEqual(-1f, stance.FacingSign);
            Assert.AreEqual(-before.max, knee.limits.min, 1e-3f, "remaining joints mirrored");
            Assert.AreEqual(-before.min, knee.limits.max, 1e-3f);
            Assert.DoesNotThrow(() => stance.Face(1f));
            Assert.AreEqual(before.min, knee.limits.min, 1e-3f);
        }

        [Test]
        public void EveryMonster_DamageBridge_AndBite()
        {
            int count = 0;
            foreach (string name in Monsters())
            {
                GameObject monster = this.New(name);
                MonsterPartHealth piece = ArmPiece(monster);
                float before = piece.Health;
                Damage.Hit(piece.Part, 1f, piece.transform.position, Vector2.zero, DamageKind.Bullet);
                Assert.AreEqual(before - 1f, piece.Health, 1e-4f, name + " weapon hit");
                count++;
            }
            Assert.AreEqual(14, count, "all monsters in the RSFN2 catalog exist");
        }

        [Test]
        public void DoctorHarley_SpawnsDynamicAtThePlacementPoint()
        {
            GameObject monster = this.New("DoctorHarley");
            Vector3 at = new Vector3(2f, 4f, 0f);
            monster.transform.position = at;
            HarleyStance stance = monster.GetComponent<HarleyStance>();
            // A palette item is instantiated directly, without the character pool reset.
            stance.Step(Time.fixedDeltaTime);
            Assert.AreEqual(at, monster.transform.position);
            Assert.IsTrue(stance.IsFallen);
            Assert.IsFalse(stance.IsUpright);
            Assert.AreEqual(RigidbodyType2D.Dynamic, stance.Torso.bodyType);
        }

        [Test]
        public void AddedMonsters_HaveTheirAttackComponents()
        {
            AssertAttack<BoxyBooStance>("BoxyBoo");
            AssertAttack<HarleyElectricAttack>("DoctorHarley");
            AssertAttack<MonsterBellyBump>("Doey");
            AssertAttack<DoeyGrabAttack>("EvilDoey");
            AssertAttack<MonsterLegKick>("KissyMissy");
            AssertAttack<DeerClawAttack>("TheDeer");
            AssertAttack<MonsterFireBreath>("Yarnaby");
        }

        private static void AssertAttack<T>(string name) where T : Component
        {
            var prefab = AssetDatabase.LoadAssetAtPath<GameObject>(MonsterRoot + name + ".prefab");
            Assert.IsNotNull(prefab.GetComponentInChildren<T>(true), name);
            Assert.IsTrue(System.Enum.IsDefined(typeof(N99.Playable.TutorialMonster), name), name);
        }

        [Test]
        public void EveryMonster_AttackMode()
        {
            AssertMode("HuggyWuggyMonster", "isUppercut");
            AssertMode("HuggyWuggyNightmare", "isTwoHanded");
            AssertMode("MamaLongLegs", "isSweep");
            AssertMode("VerityMonster", "isGroundPound");

            GameObject mama = AssetDatabase.LoadAssetAtPath<GameObject>(MonsterRoot + "MamaLongLegs.prefab");
            Assert.AreEqual(2, mama.GetComponentsInChildren<MonsterArmStretch>(true).Length, "both forearms telescope");
            Assert.IsNotNull(mama.GetComponentInChildren<MonsterSweepEffects>(true));
            Assert.IsNotNull(mama.GetComponent<MonsterSounds>(), "Mama Long Legs keeps its attack sounds");
            GameObject verity = AssetDatabase.LoadAssetAtPath<GameObject>(MonsterRoot + "VerityMonster.prefab");
            Assert.IsNotNull(verity.GetComponentInChildren<MonsterPoundEffects>(true));
            foreach (GameObject prefab in new[] { mama, verity })
            {
                TrailRenderer[] trails = prefab.GetComponentsInChildren<TrailRenderer>(true);
                Assert.AreEqual(2, trails.Length, prefab.name + " smears");
                foreach (TrailRenderer trail in trails) Assert.IsTrue(trail.emitting, prefab.name + " smear saved emitting (Luna toggles enabled)");
            }
        }

        private static void AssertMode(string name, string flag)
        {
            GameObject prefab = AssetDatabase.LoadAssetAtPath<GameObject>(MonsterRoot + name + ".prefab");
            Assert.IsNotNull(prefab, name);
            var so = new SerializedObject(prefab.GetComponent<MonsterStance>());
            foreach (string f in new[] { "isUppercut", "isTwoHanded", "isSweep", "isGroundPound" })
                Assert.AreEqual(f == flag, so.FindProperty("attackSettings." + f).boolValue, name + " " + f);
        }

        [Test]
        public void Verity_IsAFacedSphere_AndThePrototype_HasItsSixLegs()
        {
            GameObject verity = AssetDatabase.LoadAssetAtPath<GameObject>(MonsterRoot + "Verity.prefab");
            Assert.IsNotNull(verity, "Verity ported");
            Assert.IsNotNull(verity.GetComponent<VerityBody>());
            Assert.IsNull(verity.GetComponent<MonsterBrain>(), "Verity never hunts");
            var face = new SerializedObject(verity.GetComponent<VerityFace>());
            Assert.AreEqual(4, face.FindProperty("faces").arraySize, "one face per HP band");
            for (int i = 0; i < 4; i++) Assert.IsNotNull(face.FindProperty("faces").GetArrayElementAtIndex(i).objectReferenceValue, "face " + i);
            Assert.AreEqual(1, VerityFace.BandOf(0.75f, new[] { 75f, 50f, 25f }), "75 % is already the second face");

            GameObject prototype = AssetDatabase.LoadAssetAtPath<GameObject>(MonsterRoot + "ThePrototype.prefab");
            Assert.IsNotNull(prototype, "The Prototype ported");
            PrototypeStance stance = prototype.GetComponent<PrototypeStance>();
            Assert.IsNotNull(stance);
            Assert.AreEqual(6, stance.Legs.Count, "six legs");
            Assert.AreEqual(4, prototype.GetComponentsInChildren<PrototypeHingeLeg>(true).Length, "outer legs hinged");
            Assert.AreEqual(2, prototype.GetComponentsInChildren<PrototypeTelescopeLeg>(true).Length, "middle legs telescope");
            var sounds = new SerializedObject(prototype.GetComponent<MonsterSounds>());
            foreach (string clip in new[] { "attackStart", "attackHit" })
                Assert.IsNotNull(sounds.FindProperty(clip).objectReferenceValue, "The Prototype sound " + clip);
        }

        [Test]
        public void Catnap_HasItsRigAndAttacks()
        {
            GameObject prefab = AssetDatabase.LoadAssetAtPath<GameObject>(MonsterRoot + "Catnap.prefab");
            Assert.IsNotNull(prefab, "Catnap ported");
            CatnapStance stance = prefab.GetComponent<CatnapStance>();
            Assert.IsNotNull(stance);
            Assert.AreEqual(4, stance.Legs.Count, "four legs");
            Assert.IsTrue(stance is IMonsterRearAttack, "kick and tail whip behind");
            Assert.IsNotNull(prefab.GetComponent<CatnapTail>());
            Assert.IsNotNull(prefab.GetComponent<CatnapTailStrip>());
            foreach (string mat in new[] { "Mat_CatnapTailStrip", "Mat_CatnapTailCap" })
            {
                Material material = AssetDatabase.LoadAssetAtPath<Material>("Assets/_N99_/Art/NewSprites/Characters/Catnap/" + mat + ".mat");
                Assert.IsNotNull(material, mat);
                Assert.IsNotNull(material.mainTexture, mat + " textured (ships its strip / cap texture)");
                Assert.AreEqual("Sprites/Default", material.shader.name, mat);
            }
            foreach (MeshRenderer renderer in prefab.GetComponentsInChildren<MeshRenderer>(true))
                Assert.IsNotNull(renderer.sharedMaterial && renderer.sharedMaterial.mainTexture ? renderer.sharedMaterial : null, renderer.name + " material textured");
            Assert.IsNotNull(prefab.GetComponentInChildren<CatnapAttackEffects>(true));
            foreach (TrailRenderer trail in prefab.GetComponentsInChildren<TrailRenderer>(true))
                Assert.IsTrue(trail.emitting, "kick streak saved emitting (Luna toggles enabled)");

            var sounds = new SerializedObject(prefab.GetComponent<MonsterSounds>());
            foreach (string clip in new[] { "attackStart", "attackHit", "stomp", "kick", "tailWhip" })
                Assert.IsNotNull(sounds.FindProperty(clip).objectReferenceValue, "Catnap sound " + clip);

            var settings = new SerializedObject(stance);
            Assert.Greater(settings.FindProperty("attackSettings.stompRange").floatValue, 0f, "stomp ahead");
            Assert.Greater(settings.FindProperty("attackSettings.kickRange").floatValue, 0f, "kick behind");
            Assert.Greater(settings.FindProperty("attackSettings.whipRange").floatValue,
                settings.FindProperty("attackSettings.kickRange").floatValue, "tail whip past the kick");
        }

        [Test]
        public void Catnap_DiesAsOneLimpRig_AndFades()
        {
            GameObject catnap = this.New("Catnap");
            MonsterHealth health = catnap.GetComponent<MonsterHealth>();
            health.Initialize();
            MonsterPartHealth head = null;
            foreach (MonsterPartHealth p in health.Pieces) if (p.Part.IsHead) head = p;
            Assert.IsNotNull(head);

            Damage.Hit(head.Part, 1000f, head.transform.position, Vector2.zero, DamageKind.Bullet);

            Assert.IsTrue(health.IsDead);
            Assert.IsTrue(catnap.GetComponent<CatnapStance>().IsCollapsed);
            foreach (MonsterPartHealth p in health.Pieces)
                Assert.IsTrue(p.transform.IsChildOf(catnap.transform), "Catnap keeps its limbs on death (source): " + p.name);
            Assert.IsNotNull(catnap.GetComponent<PartFade>());
        }

        [Test]
        public void ArmStretch_GrowsReachCollider_AndReturns()
        {
            GameObject mama = this.New("MamaLongLegs");
            MonsterArmStretch stretch = mama.GetComponentInChildren<MonsterArmStretch>(true);
            BoxCollider2D reach = stretch.GetComponent<BoxCollider2D>();
            Assert.IsNotNull(reach);
            float rest = reach.size.y;
            stretch.SetStretch(1f);
            Assert.Greater(reach.size.y, rest + 0.5f, "stretched reach");
            stretch.SetStretch(0f);
            Assert.AreEqual(rest, reach.size.y, 1e-4f);
        }

        [Test]
        public void Ghost_Characters_SwitchesLayer_AndRestores()
        {
            GameObject verity = this.New("VerityMonster");
            var parts = new List<MonsterPart>();
            foreach (MonsterPart p in verity.GetComponentsInChildren<MonsterPart>(true))
                if (p.name.StartsWith("armNear")) parts.Add(p);
            Assert.AreEqual(2, parts.Count);
            int original = parts[0].gameObject.layer;
            var ghost = new MonsterGhost(parts, LayerMask.GetMask("RagdollPart", "EnemyPart"), MonsterGhost.Mode.Characters);
            ghost.Ghost(Vector2.zero, 0f);
            Assert.AreEqual(LayerMask.NameToLayer("Debris"), parts[0].gameObject.layer);
            Assert.IsTrue(Physics2D.GetIgnoreLayerCollision(parts[0].gameObject.layer, LayerMask.NameToLayer("RagdollPart")));
            ghost.Restore();
            Assert.AreEqual(original, parts[0].gameObject.layer);
            Assert.IsFalse(ghost.IsGhosted);
        }

        [Test]
        public void JointSign_MeasuresFromMotion()
        {
            var sign = new MonsterJointSign();
            Assert.AreEqual(-1f, sign.Read(0f, 10f, -1f), "fallback until both angles move");
            Assert.AreEqual(1f, sign.Read(5f, 15f, -1f), "joint grows with the relative angle");
            sign.Forget();
            sign.Read(0f, 10f, 1f);
            Assert.AreEqual(-1f, sign.Read(5f, 5f, 1f), "joint shrinks as the relative angle grows");
        }

        [Test]
        public void Geometry_ClosestPoint_Box()
        {
            var go = new GameObject("box");
            this._trash.Add(go);
            var box = go.AddComponent<BoxCollider2D>();
            box.size = new Vector2(2f, 1f);
            Vector2 p = MonsterGeometry.ClosestPoint(box, new Vector2(5f, 0.2f));
            Assert.AreEqual(1f, p.x, 1e-4f);
            Assert.AreEqual(0.2f, p.y, 1e-4f);
            Vector2 inside = MonsterGeometry.ClosestPoint(box, new Vector2(0.3f, 0.1f));
            Assert.AreEqual(new Vector2(0.3f, 0.1f), inside);
        }

        private static MonsterPartHealth ArmPiece(GameObject monster)
        {
            MonsterHealth health = monster.GetComponent<MonsterHealth>();
            health.Initialize();
            foreach (MonsterPartHealth p in health.Pieces)
                if (p.name.StartsWith("armNear_1") || (p.name == "legBackNearPaw")) return p;
            // The Prototype's claw arm, Verity's sphere (only tried when the humanoid / Catnap pieces are absent).
            foreach (MonsterPartHealth p in health.Pieces)
                if ((p.name == "armNear") || (p.name == "body")) return p;
            // Non-humanoid rigs have different limb names.
            foreach (var piece in health.Pieces)
                if (piece && piece.CanBeHit && !piece.Part.IsVital) return piece;
            Assert.Fail(monster.name + " has no hittable limb");
            return null;
        }

        private GameObject New(string name)
        {
            var prefab = AssetDatabase.LoadAssetAtPath<GameObject>(MonsterRoot + name + ".prefab");
            Assert.IsNotNull(prefab, name);
            var go = (GameObject)PrefabUtility.InstantiatePrefab(prefab);
            this._trash.Add(go);
            PrefabUtility.UnpackPrefabInstance(go, PrefabUnpackMode.Completely, InteractionMode.AutomatedAction);
            return go;
        }

        private Ragdoll NewCharacter(string rel)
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
