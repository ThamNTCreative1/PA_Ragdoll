using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Luna-safe helpers for the monsters' attack VFX: Luna's ParticleSystem has only <c>Emit(int)</c> and its
    /// TrailRenderer no <c>emitting</c>, so a burst moves its world-space system to the point before emitting, and a
    /// smear is its TrailRenderer switched on or off (each trail is saved emitting, see N99MonsterSetup).
    /// </summary>
    public static class MonsterVfx
    {
        /// <summary>Emits <paramref name="count"/> particles of <paramref name="system"/> at <paramref name="point"/>.</summary>
        public static void Emit(ParticleSystem system, Vector2 point, int count)
        {
            if (!system || (count <= 0)) return;
            Transform t = system.transform;
            t.position = new Vector3(point.x, point.y, t.position.z);
            system.Emit(count);
        }

        /// <summary>Shows each smear while <paramref name="isActive"/> and its body moves faster than <paramref name="speed"/>.</summary>
        public static void ShowSmears(TrailRenderer[] smears, Rigidbody2D[] bodies, bool isActive, float speed)
        {
            float threshold = speed * speed;
            for (int i = 0; i < smears.Length; i++)
            {
                TrailRenderer smear = smears[i];
                if (!smear) continue;
                Rigidbody2D body = (i < bodies.Length) ? bodies[i] : null;
                bool show = isActive && body && (body.linearVelocity.sqrMagnitude > threshold);
                if (smear.enabled == show) continue;
                // A smear switched on starts fresh, not from where the arm was when it last showed.
                if (show) smear.Clear();
                smear.enabled = show;
            }
        }
    }
}
