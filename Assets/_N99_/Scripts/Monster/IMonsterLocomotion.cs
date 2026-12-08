using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// A monster body that moves and attacks on its own, as <see cref="MonsterBrain"/> drives it:
    /// <see cref="MonsterStance"/>'s humanoid (Huggy Wuggy Monster and Nightmare). The brain decides where to go and
    /// when to strike; how the body walks, turns and strikes is the implementation's.
    /// </summary>
    public interface IMonsterLocomotion
    {
        /// <summary>The body the brain measures from and walks.</summary>
        Rigidbody2D Torso { get; }

        /// <summary>The head's body, where a target search measures to; null once the head is gone.</summary>
        Rigidbody2D Head { get; }

        /// <summary>+1 facing right, -1 facing left.</summary>
        float FacingSign { get; }

        /// <summary>Dead or headless: let go of for good.</summary>
        bool IsCollapsed { get; }

        /// <summary>Down on the ground rather than standing on its own.</summary>
        bool IsFallen { get; }

        /// <summary>Held by at least one drag.</summary>
        bool IsDragged { get; }

        /// <summary>Walking right now.</summary>
        bool IsWalking { get; }

        /// <summary>An attack is under way (windup, strike or hold).</summary>
        bool IsAttacking { get; }

        /// <summary>The blow is coming down or holding down; the brain keeps the body standing meanwhile.</summary>
        bool IsStriking { get; }

        /// <summary>Standing calmly, where a turn disturbs nothing.</summary>
        bool CanTurn { get; }

        /// <summary>A piece the body needs to move and attack on its own is gone (GDD Mechanic XIX §4.2, §5.2):
        /// The body still answers physics.</summary>
        bool IsActionLost { get; }

        /// <summary>Horizontal gap to a target's head within which the brain starts an attack, units.</summary>
        float AttackRange { get; }

        /// <summary>Turns to face +1 (right) or -1 (left), in place.</summary>
        void Face(float sign);

        /// <summary>Walks toward world x sign <paramref name="moveInput"/> (-1..1) while
        /// <paramref name="isControlled"/>, or stands still.</summary>
        void SetWalk(bool isControlled, float moveInput);

        /// <summary>Starts an attack now. False while it cannot (down, grabbed, already attacking, cooling down).</summary>
        bool Attack();

        /// <summary>Stops a running attack and switches its damage off; the cooldown starts as on a miss.</summary>
        void CancelAttack();

        /// <summary>Brings the next blow down on a world point (the target's head). A body whose blow always lands on
        /// its own fixed point (The Prototype, as its reference) ignores it.</summary>
        void AimAttack(Vector2 point);

        /// <summary>Goes back to the fixed strike pose; ignored where <see cref="AimAttack"/> is.</summary>
        void ClearAttackAim();

        /// <summary>Drops the body to the ground now; it gets up on its own once settled. False when it cannot.</summary>
        bool Knockdown();
    }
}
