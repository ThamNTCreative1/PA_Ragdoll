using System.Collections.Generic;

namespace _Project.Scripts.Bomb
{
    /// <summary>Something the queue can set off: true if it actually went off.</summary>
    public interface IBlastDetonatable
    {
        bool Detonate();
    }

    /// <summary>
    /// Chain reactions without recursion: a bomb whose fuse ran out, or that a blast reached, is queued here; the
    /// scene's single <see cref="BlastQueueRunner"/> calls <see cref="ProcessAll"/> once per frame in LateUpdate,
    /// which drains the queue iteratively - bombs queued by a blast during the drain go off in the same pass, one
    /// after another, never inside each other. Each item detonates at most once per drain (and a real bomb is
    /// spent after its blast, so at most once ever).
    /// </summary>
    public static class BlastQueue
    {
        /// <summary>Safety cap on detonations per drain; anything left waits for the next frame.</summary>
        public const int MaxPerPass = 256;

        private static readonly Queue<IBlastDetonatable> s_queue = new Queue<IBlastDetonatable>();
        private static readonly HashSet<IBlastDetonatable> s_pending = new HashSet<IBlastDetonatable>();
        private static readonly HashSet<IBlastDetonatable> s_done = new HashSet<IBlastDetonatable>();
        private static readonly List<IBlastDetonatable> s_keep = new List<IBlastDetonatable>();
        private static bool s_processing;

        public static int Pending => s_pending.Count;

        public static void Enqueue(BombBody bomb)
        {
            if (!bomb) return;
            Enqueue((IBlastDetonatable)bomb);
        }

        public static void Enqueue(IBlastDetonatable item)
        {
            if (item == null || s_pending.Contains(item) || s_done.Contains(item)) return;
            s_pending.Add(item);
            s_queue.Enqueue(item);
        }

        /// <summary>Drops a queued item (erase / reset mid-fuse).</summary>
        public static void Remove(IBlastDetonatable item)
        {
            if (item == null || !s_pending.Remove(item)) return;
            s_keep.Clear();
            while (s_queue.Count > 0)
            {
                IBlastDetonatable next = s_queue.Dequeue();
                if (!ReferenceEquals(next, item)) s_keep.Add(next);
            }
            for (int i = 0; i < s_keep.Count; i++) s_queue.Enqueue(s_keep[i]);
            s_keep.Clear();
        }

        /// <summary>Detonates everything queued, including what those blasts queue. Returns the number that went off.
        /// Re-entrant calls (from inside a detonation) do nothing.</summary>
        public static int ProcessAll()
        {
            if (s_processing || s_queue.Count == 0) return 0;
            s_processing = true;
            int detonated = 0;
            int steps = 0;
            try
            {
                while (s_queue.Count > 0 && steps < MaxPerPass)
                {
                    IBlastDetonatable item = s_queue.Dequeue();
                    if (!s_pending.Remove(item)) continue;
                    s_done.Add(item);
                    steps++;
                    if (item.Detonate()) detonated++;
                }
            }
            finally
            {
                s_done.Clear();
                s_processing = false;
            }
            return detonated;
        }

        public static void Clear()
        {
            s_queue.Clear();
            s_pending.Clear();
            s_done.Clear();
            s_processing = false;
        }

        [UnityEngine.RuntimeInitializeOnLoadMethod(UnityEngine.RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics() => Clear();
    }
}
