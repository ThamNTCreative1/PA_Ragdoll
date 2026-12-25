using System;
using _Project.Scripts.World;
using Sandbox.Ragdoll;
using Sandbox.Zombie;
using UnityEngine;

namespace Sandbox.Character
{
    using Ragdoll = Sandbox.Ragdoll.Ragdoll;

    /// <summary>
    /// Turns a human into a zombie (source CharacterConverter): spawns the roster's Zombie_N (by
    /// CharacterIdentity.VariantId) right on the spot through <see cref="CharacterSystem.Spawn"/>, copies every
    /// part's position, rotation and velocity across so the body does not jump, detaches on the new zombie any part
    /// the human had already lost, gives both hands the source's conversion flail, then releases the human through
    /// <see cref="CharacterSystem.Release"/> (helmets and held weapons drop first) and registers the zombie in
    /// <see cref="PlacedObjects"/> so Erase / Reset reach it. Nothing tutorial-related is raised.
    /// A human that is gone, inactive, not a human or has no roster pair converts to nothing (null), never throws.
    /// </summary>
    public static class CharacterConverter
    {
        /// <summary>Source CharacterHealthConfig.ConversionArmTorque: each hand of a fresh zombie gets a random torque
        /// in [-25000, 25000) x (-Deg2Rad) (ReferenceLifeEffectRules.ConversionArmTorque). 0 = off.</summary>
        public const float ConversionArmTorque = 25000f;

        /// <summary>(old human, new zombie), after the zombie is posed and before the human is released.</summary>
        public static event Action<CharacterHandle, CharacterHandle> Converted;

        /// <summary>Conversions since the session started — seed for the hand torque (source: 7919 x count).</summary>
        private static int s_converted;

        public static CharacterHandle Convert(CharacterHandle human)
        {
            if (!human || !human.gameObject.activeInHierarchy) return null;
            Ragdoll src = human.GetComponent<Ragdoll>();
            CharacterIdentity identity = human.GetComponent<CharacterIdentity>();
            HumanInfection infection = human.GetComponent<HumanInfection>();
            if (!src || !src.Torso || !identity || identity.Faction != Faction.Human) return null;

            CharacterRoster roster = infection ? infection.Roster : null;
            GameObject prefabGo = roster ? roster.ZombieFor(identity.VariantId) : null;
            CharacterHandle prefab = prefabGo ? prefabGo.GetComponent<CharacterHandle>() : null;
            if (!prefab)
            {
                Debug.LogWarning("[CharacterConverter] " + human.name + ": no zombie for VariantId " + identity.VariantId + ", not converted.");
                return null;
            }

            Transform root = human.transform;
            CharacterHandle zombie = CharacterSystem.Spawn(prefab, root.position, root.rotation, root.parent);
            Ragdoll dst = zombie ? zombie.GetComponent<Ragdoll>() : null;
            if (!dst)
            {
                if (zombie) CharacterSystem.Release(zombie.gameObject);
                return null;
            }
            if (!dst.TorsoRigidbody2D) dst.Initialize();

            CharacterMirror.Apply(dst, CharacterMirror.IsMirrored(src));
            CopyOrDetach(src.Torso, dst.Torso, dst);
            CopyOrDetach(src.Head, dst.Head, dst);
            CopyOrDetach(src.HandLeft, dst.HandLeft, dst);
            CopyOrDetach(src.HandRight, dst.HandRight, dst);
            CopyOrDetach(src.FootLeft, dst.FootLeft, dst);
            CopyOrDetach(src.FootRight, dst.FootRight, dst);
            FlailHands(dst);

            CharacterSorting.Apply(zombie.gameObject);

            Action<CharacterHandle, CharacterHandle> handler = Converted;
            if (handler != null) handler(human, zombie);

            // Out of physics at once (Release deactivates before anything else): the zombie lies exactly on top.
            // Release also lets go of the player's grabs on the human; the source hands nothing over to the zombie.
            CharacterSystem.Release(human.gameObject);
            PlacedObjects.Register(zombie.gameObject);
            return zombie;
        }

        /// <summary>Copies one part's pose and velocity; a part the human had already lost is taken off the zombie too
        /// (detached and destroyed at once, never dropped a second time).</summary>
        private static void CopyOrDetach(RagdollPart from, RagdollPart to, Ragdoll dst)
        {
            if (!to) return;
            if (!from)
            {
                GameObject gone = dst.DetachPart(to);
                if (gone)
                {
                    gone.SetActive(false);
                    if (Application.isPlaying) UnityEngine.Object.Destroy(gone);
                    else UnityEngine.Object.DestroyImmediate(gone);
                }
                return;
            }

            to.transform.SetPositionAndRotation(from.transform.position, from.transform.rotation);
            Rigidbody2D rb = to.Rigidbody;
            Rigidbody2D srcRb = from.Rigidbody;
            if (!rb || !srcRb) return;
            rb.position = srcRb.position;
            rb.rotation = srcRb.rotation;
            rb.linearVelocity = srcRb.linearVelocity;
            rb.angularVelocity = srcRb.angularVelocity;
        }

        private static void FlailHands(Ragdoll dst)
        {
            if (ConversionArmTorque <= 0f) return;
            var random = new System.Random(unchecked(7919 + (s_converted++) * 7919));
            FlailHand(dst.HandLeft, random);
            FlailHand(dst.HandRight, random);
        }

        private static void FlailHand(RagdollPart hand, System.Random random)
        {
            float value = (float)Math.Floor(random.NextDouble() * (ConversionArmTorque * 2f) - ConversionArmTorque);
            if (hand && hand.Rigidbody) hand.Rigidbody.AddTorque(-value * Mathf.Deg2Rad);
        }

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics()
        {
            Converted = null;
            s_converted = 0;
        }
    }
}
