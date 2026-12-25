using System.Collections.Generic;
using UnityEngine;

namespace Sandbox.Character
{
    /// <summary>
    /// Marks a GameObject as one character: what <see cref="CharacterSystem"/> spawns and pools, and what a
    /// world reset can reach. Carries the prefab this instance came from and the authored rest pose of every
    /// part, recorded before anything had a chance to move it.
    /// Playable port: the World (erase/despawn), VFX and Health hooks of the game were removed - the playable
    /// has no erase tool, no combat and plays the spawn VFX from CharacterPlacementController.
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class CharacterHandle : MonoBehaviour
    {
        private readonly struct RestPose
        {
            public readonly Transform Part;
            public readonly Vector3 LocalPosition;
            public readonly Quaternion LocalRotation;
            public readonly RigidbodyType2D BodyType;
            public readonly bool Simulated;

            public RestPose(Rigidbody2D body)
            {
                this.Part = body.transform;
                this.LocalPosition = this.Part.localPosition;
                this.LocalRotation = this.Part.localRotation;
                this.BodyType = body.bodyType;
                this.Simulated = body.simulated;
            }
        }

        private static readonly HashSet<CharacterHandle> s_live = new HashSet<CharacterHandle>();
        private static readonly List<CharacterHandle> s_despawnScratch = new List<CharacterHandle>();

        private RestPose[] _restPose;
        private Joint2D[] _joints;
        private bool[] _jointEnabled;
        private CharacterHandle _prefab;

        /// <summary>The prefab this instance was built from (pool key). Null for a character built any other way.</summary>
        public CharacterHandle Prefab => this._prefab;

        /// <summary>Whether this instance was placed by the player from the palette.</summary>
        public bool IsUserPlaced { get; set; }

        /// <summary>Every live character.</summary>
        public static int AliveCount => s_live.Count;

        internal void ResetForSpawn()
        {
            this.IsUserPlaced = false;
        }

        internal void Bind(CharacterHandle prefab)
        {
            this._prefab = prefab;
            Rigidbody2D[] bodies = this.GetComponentsInChildren<Rigidbody2D>(true);
            this._restPose = new RestPose[bodies.Length];
            for (int i = 0; i < bodies.Length; i++)
            {
                this._restPose[i] = new RestPose(bodies[i]);
            }

            // The prefab's joint switches, read from the PREFAB: Luna turns a joint's enabled off when its
            // GameObject is deactivated and never turns it back on, so the pooled instance can't be trusted.
            this._joints = this.GetComponentsInChildren<Joint2D>(true);
            Joint2D[] source = prefab ? prefab.GetComponentsInChildren<Joint2D>(true) : null;
            this._jointEnabled = new bool[this._joints.Length];
            for (int i = 0; i < this._joints.Length; i++)
                this._jointEnabled[i] = source == null || source.Length != this._joints.Length || source[i].enabled;
        }

        /// <summary>After the body is activated: puts every joint back to the prefab's enabled state
        /// (Luna leaves joints disabled after a SetActive(false) / SetActive(true) cycle, and the limbs fall off).</summary>
        internal void RestoreJoints()
        {
            if (this._joints == null) return;
            for (int i = 0; i < this._joints.Length; i++)
            {
                Joint2D joint = this._joints[i];
                if (joint && joint.enabled != this._jointEnabled[i]) joint.enabled = this._jointEnabled[i];
            }
        }

        internal bool CanRecycle()
        {
            if (this._restPose == null) return false;

            for (int i = 0; i < this._restPose.Length; i++)
            {
                Transform part = this._restPose[i].Part;
                if (!part || !part.IsChildOf(this.transform)) return false;
            }
            return this.GetComponentsInChildren<Rigidbody2D>(true).Length == this._restPose.Length;
        }

        internal void PrepareForSpawn(Vector2 position, Quaternion rotation, Transform parent)
        {
            this.transform.SetParent(parent, false);
            this.transform.SetPositionAndRotation(position, rotation);
            if (this._restPose == null) return;

            for (int i = 0; i < this._restPose.Length; i++)
            {
                RestPose rest = this._restPose[i];
                if (!rest.Part) continue;
                rest.Part.localPosition = rest.LocalPosition;
                rest.Part.localRotation = rest.LocalRotation;
                if (!rest.Part.TryGetComponent(out Rigidbody2D body)) continue;
                body.bodyType = rest.BodyType;
                body.simulated = rest.Simulated;
                body.linearVelocity = Vector2.zero;
                body.angularVelocity = 0f;
            }
        }

        /// <summary>Back to the pool (or destroyed).</summary>
        public void Despawn() => CharacterSystem.Release(this.gameObject);

        /// <summary>Removes every live character.</summary>
        public static void DespawnAll()
        {
            s_despawnScratch.Clear();
            s_despawnScratch.AddRange(s_live);

            for (int i = 0; i < s_despawnScratch.Count; i++)
            {
                CharacterHandle live = s_despawnScratch[i];
                if (live) live.Despawn();
            }

            s_despawnScratch.Clear();
        }

        private void OnEnable()
        {
            s_live.Add(this);
        }

        private void OnDisable()
        {
            s_live.Remove(this);
        }
    }
}
