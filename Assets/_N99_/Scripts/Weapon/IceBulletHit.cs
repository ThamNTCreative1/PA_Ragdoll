using Sandbox.Ragdoll;
using UnityEngine;

namespace _Project.Scripts.Ice
{
    using _Project.Scripts.Weapon;

    /// <summary>
    /// The Ice Gun shard's hit hook (source class name and GUID, so the copied BulletIce prefab keeps it): the hit
    /// character is frozen for <see cref="freezeSeconds"/> (source IceTuning freeze 3 s; the playable freezes on the
    /// first hit instead of the source's three rounds). The ordinary push + damage still follow.
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class IceBulletHit : BulletHitBehaviour
    {
        [SerializeField, Min(0.1f)] private float freezeSeconds = 3f;

        public float FreezeSeconds => this.freezeSeconds;

        public override bool OnPartHit(BulletBody bullet, RagdollPart part, Vector2 point)
        {
            Component owner = part ? part.Owner : null;
            CharacterIce ice = owner ? owner.GetComponent<CharacterIce>() : null;
            if (ice) ice.Freeze(this.freezeSeconds);
            return false;
        }
    }
}
