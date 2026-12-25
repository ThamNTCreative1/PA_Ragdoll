using System;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>One arm the belly bump throws (<see cref="MonsterBellyBumpArms"/>).</summary>
    [Serializable]
    public struct MonsterBellyBumpArm
    {
        public MonsterPart upper;
        public MonsterPart lower;

        [Tooltip("How far behind the attack's clock this arm runs, seconds, so the two arms do not move as one.")]
        [Min(0f)]
        public float lagSeconds;
    }
}
