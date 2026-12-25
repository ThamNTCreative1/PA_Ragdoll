using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Verity's body (source VerityBody): one sphere that never moves on its own and only rolls, falls and flies under
    /// physics (GDD Mechanic XIX §2). It has no rig and no attack.
    /// <para>
    /// Playable port: the source's freeze / float / pace hooks (Ice Gun, Ballooning Staff, vortex) are not ported (spec
    /// non-goals), nor is the spawn reset through CharacterSystem: a monster is instantiated on placement, so a fresh
    /// instance is already whole. It has no <see cref="MonsterBrain"/>: Verity never hunts, so nothing switches it ON and
    /// humans and zombies never pick it as a target (as the source, whose brainless Verity was never hostile).
    /// </para>
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class VerityBody : MonoBehaviour, IMonsterBody
    {
        [Tooltip("The sphere: its body, its HP piece and what a drag holds.")]
        [SerializeField] private MonsterPart sphere;

        public Rigidbody2D Core => this.sphere ? this.sphere.Body : null;

        public bool IsCollapsed { get; private set; }

        public bool KeepsLimbsOnDeath => false;

        public bool IsDragged => this.sphere && (this.sphere.GrabCount > 0);

        /// <summary>Verity never attacks.</summary>
        public bool IsStrikingWith(Rigidbody2D body)
        {
            return false;
        }

        public void Collapse()
        {
            this.IsCollapsed = true;
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(MonsterPart spherePart)
        {
            this.sphere = spherePart;
        }
#endif
    }
}
