using System;

namespace _Project.Scripts.Bomb
{
    /// <summary>How a bomb travels once spawned (source BombMotionKind; serialized on the copied prefabs, only
    /// FreeFall is used by the palette bombs).</summary>
    public enum BombMotionKind { FreeFall, StraightLine, Arc }

    /// <summary>Contact: Impact / ContactTrip triggers are live. Timer: only the self-detonate countdown is
    /// (source BombDetonationMode, values kept for the serialized prefabs).</summary>
    public enum BombDetonationMode { Contact = 0, Timer = 1 }

    /// <summary>Which contact triggers are live in Contact mode (source BombTriggers, values kept).</summary>
    [Flags]
    public enum BombTriggers
    {
        None = 0,
        Impact = 1 << 0,
        ContactTrip = 1 << 2,
    }

    /// <summary>Armed: waiting for its trigger. Fusing: triggered, counting fuseSeconds. Queued: handed to
    /// <see cref="BlastQueue"/>. Spent: blown up or despawned - never goes off again.</summary>
    public enum BombPhase { Armed, Fusing, Queued, Spent }

    public enum BombContactVerdict { Ignore, Arm, Detonate }

    /// <summary>
    /// The mine's ContactTrip (source BombContactArming): the first contact with an arming surface (Tile - the
    /// floor) arms it against that surface; afterwards any contact with a DIFFERENT surface trips it, repeats on
    /// the same surface (landing bounce) are ignored. A contact with a non-arming surface before it is armed trips
    /// it straight away.
    /// </summary>
    public sealed class BombContactArming
    {
        private const int NoSurfaceId = -1;
        private int _armingSurfaceMask;

        public bool IsArmed { get; private set; }
        public int RestingSurfaceId { get; private set; } = NoSurfaceId;

        public void Configure(int armingSurfaceMask)
        {
            this._armingSurfaceMask = armingSurfaceMask;
            this.IsArmed = false;
            this.RestingSurfaceId = NoSurfaceId;
        }

        public BombContactVerdict RegisterContact(int otherLayer, int otherSurfaceId)
        {
            if (!this.IsArmed)
            {
                if (((1 << otherLayer) & this._armingSurfaceMask) == 0) return BombContactVerdict.Detonate;
                this.IsArmed = true;
                this.RestingSurfaceId = otherSurfaceId;
                return BombContactVerdict.Arm;
            }

            return otherSurfaceId == this.RestingSurfaceId ? BombContactVerdict.Ignore : BombContactVerdict.Detonate;
        }
    }

    /// <summary>Pure trigger rules shared by <see cref="BombBody"/> and the tests.</summary>
    public static class BombRules
    {
        /// <summary>
        /// Source BombImpactRule: never while held (unless allowed); a contact with one of the impact surfaces
        /// always; otherwise only when the contact impulse reaches a positive threshold.
        /// </summary>
        public static bool ImpactShouldDetonate(bool surfaceMatches, float impulse, float impulseThreshold,
                                                bool isHeld, bool detonateWhileHeld)
        {
            if (isHeld && !detonateWhileHeld) return false;
            if (surfaceMatches) return true;
            return impulseThreshold > 0f && impulse >= impulseThreshold;
        }
    }
}
