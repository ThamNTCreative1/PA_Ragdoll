using System;
using Sandbox.Monster.Harley.Core;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>The moments of an electric attack that presentation (VFX, sound) reacts to.</summary>
    public enum ElectricCue
    {
        WindUp,
        Tremble,
        Release,
        Hit,
        Fizzle,
        StaticTell,
        StaticZap,
        ZoneMarked,
        Strike,
        TetherAttached,
        TetherDetached,
    }

    /// <summary>
    /// Doctor Harley's presentation events. Scene-level listeners (<c>MonsterAudio</c>) cannot reference a prefab
    /// instance, and Harley deliberately raises none of <see cref="MonsterAttackEvents"/>' Started, Landed or Struck:
    /// <c>MonsterAudio</c> would fall back to Verity's global sound for every empty slot and double it. The cue names
    /// the monster so a listener can find its voice, the move (None for Static Body), the point it happened at and a
    /// 0..1 strength.
    /// </summary>
    public static class HarleyElectricEvents
    {
        public static event Action<Component, ElectricMove, ElectricCue, Vector2, float> Cued;

        public static void Cue(Component monster, ElectricMove move, ElectricCue cue, Vector2 point, float strength)
        {
            Cued?.Invoke(monster, move, cue, point, strength);
        }

        /// <summary>Drops stale subscribers when domain reload is disabled in Enter Play Mode options.</summary>
        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics()
        {
            Cued = null;
        }
    }
}
