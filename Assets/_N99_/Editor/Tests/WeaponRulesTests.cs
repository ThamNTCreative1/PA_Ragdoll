using _Project.Scripts.Weapon;
using NUnit.Framework;
using UnityEngine;

namespace N99.EditorTests
{
    /// <summary>Task 8: the pure weapon rules (auto-fire cone, melee hit speed, shot cooldown).</summary>
    public sealed class WeaponRulesTests
    {
        private static Vector2 At(float degrees, float distance)
        {
            float r = degrees * Mathf.Deg2Rad;
            return new Vector2(Mathf.Cos(r), Mathf.Sin(r)) * distance;
        }

        [Test]
        public void InCone_TrueAt20Degrees_InRange()
        {
            Assert.IsTrue(WeaponRules.InCone(Vector2.zero, Vector2.right, At(20f, 5f), 9f, 30f));
            Assert.IsTrue(WeaponRules.InCone(Vector2.zero, Vector2.right, At(-20f, 5f), 9f, 30f));
        }

        [Test]
        public void InCone_FalseAt40Degrees()
        {
            Assert.IsFalse(WeaponRules.InCone(Vector2.zero, Vector2.right, At(40f, 5f), 9f, 30f));
            Assert.IsFalse(WeaponRules.InCone(Vector2.zero, Vector2.right, At(-40f, 5f), 9f, 30f));
        }

        [Test]
        public void InCone_FalseBeyondRange()
        {
            Assert.IsFalse(WeaponRules.InCone(Vector2.zero, Vector2.right, At(0f, 9.5f), 9f, 30f));
        }

        [Test]
        public void MeleeHits_LooseAbove3_5_HeldHandAbove300()
        {
            Assert.IsTrue(WeaponRules.MeleeHits(3.6f, 0f, false));
            Assert.IsFalse(WeaponRules.MeleeHits(3.4f, 0f, false));
            Assert.IsTrue(WeaponRules.MeleeHits(0f, 310f, true));
            Assert.IsTrue(WeaponRules.MeleeHits(0f, -310f, true));
            Assert.IsFalse(WeaponRules.MeleeHits(10f, 290f, true));
        }

        [Test]
        public void NextShotTime_RespectsCooldown()
        {
            float next = WeaponRules.NextShotTime(10f, 0.5f);
            Assert.AreEqual(10.5f, next, 1e-5f);
            Assert.IsFalse(WeaponRules.CanFire(10.4f, next));
            Assert.IsTrue(WeaponRules.CanFire(10.5f, next));
            Assert.AreEqual(10f, WeaponRules.NextShotTime(10f, -1f), 1e-5f);
        }

        [Test]
        public void PelletCount_And_Cooldown_StayInPrefabRange()
        {
            Assert.AreEqual(3, WeaponRules.PelletCount(3, 5, 0f));
            Assert.AreEqual(5, WeaponRules.PelletCount(3, 5, 0.999f));
            Assert.AreEqual(1, WeaponRules.PelletCount(1, 1, 0.7f));
            Assert.AreEqual(1.375f, WeaponRules.Cooldown(1f, 1.75f, 0.5f), 1e-5f);
        }
    }
}
