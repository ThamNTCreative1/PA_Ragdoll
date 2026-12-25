namespace _Project.Scripts.Combat.Core
{
    /// <summary>
    /// A seeded xorshift32 generator. Shared Core must not touch UnityEngine.Random, and
    /// System.Random does not qualify either: its implementation differs between Mono and
    /// IL2CPP, so the same seed would produce a different result in the editor harness than on an
    /// ARM64 device - the exact divergence TileMapData avoids integer arithmetic to rule out.
    ///
    /// A struct rather than a class so the system's generator allocates nothing. Pass it by ref
    /// so advancing it is visible to the caller.
    ///
    /// Lives in Combat/Core rather than under one feature's own Core folder because both the bomb
    /// feature's arc launches and the weapon feature's shot spread need the identical seeded
    /// sequence guarantee - a feature-specific home would have made one of them depend on the
    /// other's folder for no reason tied to what either actually does.
    /// </summary>
    public struct DeterministicRandom
    {
        // Any non-zero state; xorshift32 is stuck at zero forever if it ever reaches it.
        private uint _state;

        public DeterministicRandom(uint seed)
        {
            this._state = seed == 0u ? 1u : seed;
        }

        public uint NextUInt()
        {
            uint x = this._state;
            x ^= x << 13;
            x ^= x >> 17;
            x ^= x << 5;
            this._state = x;
            return x;
        }

        /// <summary>Uniform in [0, 1). Uses the top 24 bits, which are the well-mixed ones in
        /// xorshift32, scaled by 2^-24 so the result is exact in float.</summary>
        public float NextUnit()
        {
            return (this.NextUInt() >> 8) * (1f / 16777216f);
        }

        public float NextRange(float min, float max)
        {
            return min + ((max - min) * this.NextUnit());
        }

        /// <summary>Uniform in [0, 1) as a double. Widens <see cref="NextUnit"/>'s float result rather
        /// than drawing fresh bits, since a 24-bit float value converts to double exactly - added for
        /// VFX.Core, which simulates entirely in double to match the reference effect math.</summary>
        public double NextDouble()
        {
            return this.NextUnit();
        }
    }
}
