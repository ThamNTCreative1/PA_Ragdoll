using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// A monster's body as its health sees it (<see cref="MonsterStance"/>'s rig). Playable port: the source's
    /// freeze / float / pace hooks (Ice Gun, Ballooning Staff, vortex) are not ported (spec non-goals).
    /// </summary>
    public interface IMonsterBody
    {
        /// <summary>The vital body: the one whose HP running out kills.</summary>
        Rigidbody2D Core { get; }

        /// <summary>Let go of for good: dead, or headless.</summary>
        bool IsCollapsed { get; }

        /// <summary>Whether the dead body keeps its head and limbs jointed to it. False sheds every limb at death,
        /// as a character's corpse does.</summary>
        bool KeepsLimbsOnDeath { get; }

        /// <summary>Held by at least one drag.</summary>
        bool IsDragged { get; }

        /// <summary>Whether <paramref name="body"/> is dealing the monster's own blow right now, so a zombie it touches
        /// is being hit rather than hitting (source GD ruling, 2026-11-23).</summary>
        bool IsStrikingWith(Rigidbody2D body);

        /// <summary>Lets the body go for good, on death. Nothing undoes it but a fresh spawn.</summary>
        void Collapse();
    }
}
