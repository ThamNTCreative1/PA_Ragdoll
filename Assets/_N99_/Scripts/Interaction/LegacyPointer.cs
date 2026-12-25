using System.Collections.Generic;
using UnityEngine;

namespace Sandbox.Interaction
{
    /// <summary>
    /// Playable port: one place that reads pointers from legacy <see cref="Input"/> (Luna has no Input System).
    /// A pointer is identified by a finger id, or -1 for the mouse. Touches win over the mouse whenever any
    /// finger is down, so the editor mouse and a real touchscreen go through the same code.
    ///
    /// Presses and releases are NOT taken from TouchPhase.Began/Ended or GetMouseButtonDown/Up: Luna reports a
    /// held touch as Stationary from its first frame and never as Began or Ended, and its mouse-down edge is
    /// unreliable, so taps and grabs were missed. Instead the set of pointers held THIS frame is compared with
    /// the set held LAST frame (computed once per frame, shared by every reader): a new id is a press, a vanished
    /// id is a release at its last known position.
    /// </summary>
    public static class LegacyPointer
    {
        public const int MouseId = -1;

        public struct Pointer
        {
            public int Id;
            public Vector2 Position;
        }

        private static int s_frame = -1;
        private static readonly Dictionary<int, Vector2> s_current = new Dictionary<int, Vector2>();
        private static readonly Dictionary<int, Vector2> s_previous = new Dictionary<int, Vector2>();
        private static readonly List<Pointer> s_began = new List<Pointer>();
        private static readonly List<Pointer> s_ended = new List<Pointer>();
        private static readonly List<Pointer> s_held = new List<Pointer>();
        private static readonly List<int> s_ids = new List<int>();

        /// <summary>Pointers that went down this frame.</summary>
        public static List<Pointer> Began { get { Refresh(); return s_began; } }

        /// <summary>Pointers that were down last frame and are gone now, at their last position.</summary>
        public static List<Pointer> Ended { get { Refresh(); return s_ended; } }

        /// <summary>Pointers down this frame (including the ones that began this frame).</summary>
        public static List<Pointer> Held { get { Refresh(); return s_held; } }

        private static void Refresh()
        {
            int frame = Time.frameCount;
            if (frame == s_frame) return;
            s_frame = frame;

            s_previous.Clear();
            foreach (KeyValuePair<int, Vector2> kv in s_current) s_previous[kv.Key] = kv.Value;
            s_current.Clear();

            int touches = Input.touchCount;
            if (touches > 0)
            {
                for (int i = 0; i < touches; i++)
                {
                    Touch t = Input.GetTouch(i);
                    if (t.phase == TouchPhase.Ended || t.phase == TouchPhase.Canceled) continue;
                    s_current[t.fingerId] = t.position;
                }

                // Luna emulates a touch from the mouse: if the mouse press was seen first (as id -1), keep following
                // it under that id rather than ending it and starting a second press under the finger id.
                if (s_current.Count == 1 && s_previous.Count == 1 && s_previous.ContainsKey(MouseId) && Input.GetMouseButton(0))
                {
                    Vector2 only = default;
                    foreach (KeyValuePair<int, Vector2> kv in s_current) only = kv.Value;
                    s_current.Clear();
                    s_current[MouseId] = only;
                }
            }
            else if (Input.GetMouseButton(0) || Input.GetMouseButtonDown(0))
            {
                s_current[MouseId] = Input.mousePosition;
            }

            s_began.Clear();
            s_ended.Clear();
            s_held.Clear();
            foreach (KeyValuePair<int, Vector2> kv in s_current)
            {
                Pointer p = new Pointer { Id = kv.Key, Position = kv.Value };
                s_held.Add(p);
                if (!s_previous.ContainsKey(kv.Key)) s_began.Add(p);
            }

            s_ids.Clear();
            foreach (KeyValuePair<int, Vector2> kv in s_previous)
                if (!s_current.ContainsKey(kv.Key)) s_ids.Add(kv.Key);
            for (int i = 0; i < s_ids.Count; i++)
                s_ended.Add(new Pointer { Id = s_ids[i], Position = s_previous[s_ids[i]] });
        }

        /// <summary>A pointer that went down this frame (the first one when several did).</summary>
        public static bool TryGetNewPress(out int id, out Vector2 position)
        {
            Refresh();
            if (s_began.Count > 0)
            {
                id = s_began[0].Id;
                position = s_began[0].Position;
                return true;
            }
            id = 0;
            position = default;
            return false;
        }

        /// <summary>Reads a pointer being followed. False when it is unknown (never pressed, or lifted earlier).
        /// <paramref name="released"/> is true on the frame it lifts; position is then its last position.</summary>
        public static bool TryRead(int id, out Vector2 position, out bool released)
        {
            Refresh();
            if (s_current.TryGetValue(id, out position))
            {
                released = false;
                return true;
            }
            if (s_previous.TryGetValue(id, out position))
            {
                released = true;
                return true;
            }
            position = default;
            released = true;
            return false;
        }

        /// <summary>Number of pointers currently down.</summary>
        public static int ActiveCount
        {
            get { Refresh(); return s_current.Count; }
        }

        /// <summary>Any pointer went down this frame (used by the click-count store rule).</summary>
        public static bool AnyPressThisFrame()
        {
            Refresh();
            return s_began.Count > 0;
        }
    }
}
