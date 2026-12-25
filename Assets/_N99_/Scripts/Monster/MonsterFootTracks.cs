namespace Sandbox.Monster
{
    /// <summary>The clip's per-foot "on the ground" tracks for this step (reference: HuggyFootTracks).</summary>
    public struct MonsterFootTracks
    {
        public readonly bool IsNearGrounded;
        public readonly bool IsFarGrounded;

        public MonsterFootTracks(bool isNearGrounded, bool isFarGrounded)
        {
            this.IsNearGrounded = isNearGrounded;
            this.IsFarGrounded = isFarGrounded;
        }
    }
}
