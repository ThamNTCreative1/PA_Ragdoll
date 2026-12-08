using UnityEngine;

namespace _Project.Scripts.Bomb
{
    /// <summary>The scene's one driver of <see cref="BlastQueue"/>: one <see cref="BlastQueue.ProcessAll"/> per frame,
    /// in LateUpdate, after every fuse and contact of the frame has queued its bomb.</summary>
    [DisallowMultipleComponent]
    public sealed class BlastQueueRunner : MonoBehaviour
    {
        private void LateUpdate() => BlastQueue.ProcessAll();

        private void OnDestroy() => BlastQueue.Clear();
    }
}
