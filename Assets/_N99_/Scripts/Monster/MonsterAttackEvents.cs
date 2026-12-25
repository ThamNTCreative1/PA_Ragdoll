using System;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>A blow a monster throws, for its own sound (<see cref="MonsterAttackEvents.Struck"/>).</summary>
    public enum MonsterActionCue { GrabExtend, GrabCatch, Finisher, NearHit, FrenzyLash, PunchRelease, SpringBreak }

    public enum MonsterBlow
    {
        /// <summary>A slam's arm leaving the top of its windup (Huggy Wuggy Monster, Nightmare, Mama Long Legs).</summary>
        Swing,
        ThrustRake,

        /// <summary>Catnap's fore paws landing from the stomp, struck or not.</summary>
        Stomp,

        /// <summary>Catnap's back kick being thrown.</summary>
        Kick,

        /// <summary>Catnap's tail whip being thrown.</summary>
        TailWhip,
    }

    /// <summary>
    /// Every monster attack's presentation events (source MonsterAttackEvents, cut to what the ported attacks raise). <c>monster</c> is the monster's root component (its <see cref="MonsterStance"/>); <c>attack</c>
    /// identifies one attack, so a cancel stops only its own warning.
    /// </summary>
    public static class MonsterAttackEvents
    {
        /// <summary>An attack began its windup: the attack, the monster and where (source SFX *AttackStart).</summary>
        public static event Action<object, Component, Vector2> Started;

        /// <summary>A running attack was cut short before it finished on its own.</summary>
        public static event Action<object> Cancelled;

        /// <summary>An attack damaged a human or zombie part: the monster and the contact point (source SFX *AttackHit).</summary>
        public static event Action<Component, Vector2> Landed;

        /// <summary>An attack's windup reached its top: the monster and the striking fist.</summary>
        public static event Action<Component, Vector2> Cocked;

        /// <summary>A sweep launched a character (Mama Long Legs): the monster, the contact point and the launch's direction.</summary>
        public static event Action<Component, Vector2, Vector2> SweepHit;

        /// <summary>A sweep's hand skimmed the floor: the monster and the point on the ground. At most once per half unit.</summary>
        public static event Action<Component, Vector2> SweepSkimmed;

        /// <summary>A ground pound's fists hit the floor (Verity Monster): the monster, the point on the ground and the
        /// shockwave's radius either side of it, units.</summary>
        public static event Action<Component, Vector2, float> Pounded;

        /// <summary>A blow should shake the camera: the monster, where, and how hard (1 = the scene shaker's own strength).</summary>
        public static event Action<Component, Vector2, float> Shook;

        /// <summary>A blow was thrown, hit or miss: the monster, which blow and where (source SFX *Swing).</summary>
        public static event Action<Component, MonsterBlow, Vector2> Struck;

        public static event Action<Component, Vector2> Clawed;
        public static event Action<Component, MonsterActionCue, Vector2> ActionCue;

        public static void RaiseClawed(Component monster, Vector2 point) => Clawed?.Invoke(monster, point);
        public static void RaiseAction(Component monster, MonsterActionCue cue, Vector2 point) => ActionCue?.Invoke(monster, cue, point);

        public static void RaiseStarted(object attack, Component monster, Vector2 position)
        {
            Action<object, Component, Vector2> handler = Started;
            if (handler != null) handler(attack, monster, position);
        }

        public static void RaiseCancelled(object attack)
        {
            Action<object> handler = Cancelled;
            if (handler != null) handler(attack);
        }

        public static void RaiseLanded(Component monster, Vector2 point)
        {
            Action<Component, Vector2> handler = Landed;
            if (handler != null) handler(monster, point);
        }

        public static void RaiseSweepHit(Component monster, Vector2 point, Vector2 direction)
        {
            Action<Component, Vector2, Vector2> handler = SweepHit;
            if (handler != null) handler(monster, point, direction);
        }

        public static void RaiseSweepSkimmed(Component monster, Vector2 point)
        {
            Action<Component, Vector2> handler = SweepSkimmed;
            if (handler != null) handler(monster, point);
        }

        public static void RaisePounded(Component monster, Vector2 point, float radius)
        {
            Action<Component, Vector2, float> handler = Pounded;
            if (handler != null) handler(monster, point, radius);
        }

        public static void RaiseShake(Component monster, Vector2 point, float strength)
        {
            Action<Component, Vector2, float> handler = Shook;
            if (handler != null) handler(monster, point, strength);
        }

        public static void RaiseCocked(Component monster, Vector2 fist)
        {
            Action<Component, Vector2> handler = Cocked;
            if (handler != null) handler(monster, fist);
        }

        public static void RaiseStruck(Component monster, MonsterBlow blow, Vector2 point)
        {
            Action<Component, MonsterBlow, Vector2> handler = Struck;
            if (handler != null) handler(monster, blow, point);
        }

        /// <summary>Drops stale subscribers when domain reload is disabled in Enter Play Mode options.</summary>
        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics()
        {
            Started = null;
            Cancelled = null;
            Landed = null;
            Cocked = null;
            SweepHit = null;
            SweepSkimmed = null;
            Pounded = null;
            Shook = null;
            Struck = null;
            Clawed = null;
            ActionCue = null;
        }
    }
}
