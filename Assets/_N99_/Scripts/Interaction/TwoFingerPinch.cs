using UnityEngine;

namespace Sandbox.Interaction
{
    /// <summary>
    /// Recognises a two-finger pinch on the touchscreen, for zooming the map. A pinch begins when two
    /// fingers are down and BOTH started on empty world - neither over UI nor on a body BodyPicker would
    /// grab - and ends when either of them lifts. So a finger that landed on a body stays that body's
    /// drag, and several fingers can still hold several bodies; only a pinch that really is a zoom
    /// takes its two touches away from selecting and dragging.
    ///
    /// Static and derived from the device alone, like BodyPicker, so the zoom (ZoomSliderInput), the
    /// camera focus (CameraPanController) and every PointerGestureInput can each ask without any scene
    /// wiring. State advances at most once per frame, lazily on the first query, so whichever of them
    /// runs first that frame sees the same answer as the others. Reads Touchscreen directly rather
    /// than EnhancedTouch, whose enable count DragController already owns.
    /// </summary>
    public static class TwoFingerPinch
    {
        private static int s_frame = -1;
        private static bool s_isActive;
        private static int s_firstId;
        private static int s_secondId;
        private static Vector2 s_firstPosition;
        private static Vector2 s_secondPosition;
        private static int s_rejectedFirstId = -1;
        private static int s_rejectedSecondId = -1;

        /// <summary>True while a pinch is in progress this frame.</summary>
        public static bool IsActive
        {
            get
            {
                Refresh();
                return s_isActive;
            }
        }

        /// <summary>Counts pinches begun, so a caller can tell a new pinch from the one it was
        /// already following even when one ends and the next begins between two of its frames.</summary>
        public static int SessionId { get; private set; }

        /// <summary>Screen distance between the two fingers now.</summary>
        public static float Distance
        {
            get
            {
                Refresh();
                return Vector2.Distance(s_firstPosition, s_secondPosition);
            }
        }

        /// <summary>Screen point halfway between the two fingers now - the zoom's centre.</summary>
        public static Vector2 Midpoint
        {
            get
            {
                Refresh();
                return (s_firstPosition + s_secondPosition) * 0.5f;
            }
        }

        // Playable port: legacy UnityEngine.Input touches. Legacy touches carry no start position, so the
        // first position seen per finger is recorded here (Refresh runs every frame a gesture is live).
        private static readonly System.Collections.Generic.Dictionary<int, Vector2> s_startPositions =
            new System.Collections.Generic.Dictionary<int, Vector2>();

        private static void Refresh()
        {
            if (s_frame == Time.frameCount) return;
            s_frame = Time.frameCount;

            if (Input.touchCount == 0)
            {
                s_isActive = false;
                s_startPositions.Clear();
                return;
            }

            for (int i = 0; i < Input.touchCount; i++)
            {
                Touch t = Input.GetTouch(i);
                if (t.phase == TouchPhase.Began || !s_startPositions.ContainsKey(t.fingerId))
                    s_startPositions[t.fingerId] = t.position;
            }

            if (s_isActive)
            {
                // Ends the moment either finger lifts; the one left down does not become a new tap or drag,
                // because PointerGestureInput already cancelled its gesture and only a fresh press restarts it.
                s_isActive = TryReadPosition(s_firstId, out s_firstPosition)
                             && TryReadPosition(s_secondId, out s_secondPosition);
                return;
            }

            TryBegin();
        }

        private static void TryBegin()
        {
            int first = -1, second = -1, found = 0;
            for (int i = 0; i < Input.touchCount; i++)
            {
                Touch t = Input.GetTouch(i);
                if (t.phase == TouchPhase.Ended || t.phase == TouchPhase.Canceled) continue;
                if (found == 0) first = i;
                else if (found == 1) second = i;
                else return;
                found++;
            }

            if (found < 2) return;

            Touch a = Input.GetTouch(first), b = Input.GetTouch(second);
            int firstId = a.fingerId;
            int secondId = b.fingerId;
            // A pair already turned down (a finger on a body) keeps its answer for as long as both stay
            // down, so holding two bodies does not re-pick under both fingers every frame.
            if ((firstId == s_rejectedFirstId) && (secondId == s_rejectedSecondId)) return;
            if (!StartedOnEmptyWorld(firstId, a.position) || !StartedOnEmptyWorld(secondId, b.position))
            {
                s_rejectedFirstId = firstId;
                s_rejectedSecondId = secondId;
                return;
            }

            s_firstId = firstId;
            s_secondId = secondId;
            s_firstPosition = a.position;
            s_secondPosition = b.position;
            s_isActive = true;
            SessionId++;
        }

        /// <summary>Where the finger first touched: not on UI, and not on a body DragController would
        /// have grabbed there.</summary>
        private static bool StartedOnEmptyWorld(int fingerId, Vector2 fallback)
        {
            Vector2 start = s_startPositions.TryGetValue(fingerId, out Vector2 p) ? p : fallback;
            if (PointerGestureInput.IsOverUi(start)) return false;

            Camera camera = Camera.main;
            return !camera || !BodyPicker.Pick(Sandbox.Interaction.CameraMath.ScreenToWorld(camera, start));
        }

        private static bool TryReadPosition(int touchId, out Vector2 position)
        {
            for (int i = 0; i < Input.touchCount; i++)
            {
                Touch t = Input.GetTouch(i);
                if (t.fingerId == touchId && t.phase != TouchPhase.Ended && t.phase != TouchPhase.Canceled)
                {
                    position = t.position;
                    return true;
                }
            }

            position = default;
            return false;
        }

        /// <summary>Forgets a pinch that outlived its session when domain reload is disabled in Enter
        /// Play Mode options.</summary>
        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics()
        {
            s_frame = -1;
            s_isActive = false;
            s_rejectedFirstId = -1;
            s_rejectedSecondId = -1;
            SessionId = 0;
            s_startPositions.Clear();
        }
    }
}
