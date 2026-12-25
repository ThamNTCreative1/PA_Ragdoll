using UnityEngine;

namespace Sandbox.Zombie
{
    /// <summary>
    /// The reference's ObserveJump (99Night-Unity, ReferenceEnemyDriver), extracted as a plain class: reports
    /// whether this tick should trigger a hop, from a "torso is touching the jump surface" bit the caller
    /// measures. Copied verbatim, including the "bug" that produces the behavior: after a jump, the method
    /// returns early for the whole cooldown without recording a visit, so once the cooldown ends
    /// <c>lastVisit &lt; tick − 1</c> holds true and, if the torso is still touching the ground, it jumps again
    /// immediately — a zombie lying on the ground hops once every JumpCooldown, which combined with the
    /// torso pull force is how it crawls toward a human.
    /// </summary>
    public sealed class ZombieJumpObserver
    {
        /// <summary>A cooldown this close to zero counts as elapsed.</summary>
        private const float CooldownEpsilon = 0.000001f;

        private float _remaining;
        private long _tick;
        private long _lastVisit = -2;

        /// <summary>Whether the torso was touching the jump surface at the last check. Diagnostic.</summary>
        public bool TouchingSurface { get; private set; }

        /// <summary>The cooldown has elapsed, so the next <see cref="ShouldJump"/> will actually look at the
        /// surface bit. While this is false that bit is discarded, so the caller can skip measuring it.</summary>
        public bool Ready => this._remaining <= CooldownEpsilon;

        /// <summary>Call every tick BEFORE <see cref="ShouldJump"/> (reference: inside AdvanceAttack).</summary>
        public void Advance(float dt)
        {
            this._tick++;
            this._remaining = Mathf.Max(0f, this._remaining - dt);
        }

        /// <summary>True on the exact tick a jump impulse should fire. <paramref name="targetBeside"/> = the
        /// target is not standing directly overhead (reference: target.x != head.x) — without it, the cooldown
        /// still starts but no jump fires.</summary>
        public bool ShouldJump(bool touchingSurface, bool targetBeside, float cooldown)
        {
            if (!this.Ready) return false;
            bool jump = false;
            if (touchingSurface && (!this.TouchingSurface || this._lastVisit < this._tick - 1))
            {
                this._remaining = cooldown;
                jump = targetBeside;
            }
            this.TouchingSurface = touchingSurface;
            this._lastVisit = this._tick;
            return jump;
        }

        public void Reset()
        {
            this._remaining = 0f;
            this._tick = 0;
            this._lastVisit = -2;
            this.TouchingSurface = false;
        }
    }
}
