namespace Sandbox.Monster
{
    /// <summary>
    /// An attack a component on the root brings to <see cref="CatnapStance"/>'s quadruped body in place of Catnap's own
    /// stomp, kick and tail whip (Evil Doey's tentacle grab, <see cref="DoeyGrabAttack"/>). The body starts it when the
    /// brain calls for an attack, ticks it once per physics step, stands still while it runs and cancels it whenever it
    /// cancels its own.
    /// </summary>
    internal interface ICatnapHostedAttack
    {
        /// <summary>Horizontal gap from the body to the target's head within which the brain calls for the attack, units.</summary>
        float AttackRange { get; }

        /// <summary>The brain's target is ahead and farther than the attack reaches from where the body stands now.
        /// <paramref name="facing"/>: +1 right, -1 left.</summary>
        bool IsTargetBeyondReach(float facing);

        /// <summary>Running: the body stands still and does not turn.</summary>
        bool IsActive { get; }

        /// <summary>Goes on attacking from where the body lies once it has lost too many legs to stand (dormant).</summary>
        bool StrikesWhileDown { get; }

        /// <summary>Starts the attack on the brain's target; false when it cannot start now. <paramref name="facing"/>:
        /// +1 right, -1 left. <paramref name="intactFrontLegs"/>: front legs the body still has whole, for an attack whose
        /// moves depend on them.</summary>
        bool TryBegin(float facing, int intactFrontLegs);

        /// <summary>One physics step, <paramref name="dt"/> already scaled by the body's pace.
        /// <paramref name="canAct"/>: free to attack (on its own feet, or down for an attack that
        /// <see cref="StrikesWhileDown"/>); false cancels a running attack.</summary>
        void Tick(float dt, bool canAct, float facing);

        /// <summary>Cuts a running attack short and lets go of whatever it holds.</summary>
        void Cancel();

        /// <summary>A freshly spawned monster: nothing running, nothing held, no cooldown.</summary>
        void ResetState();
    }
}
