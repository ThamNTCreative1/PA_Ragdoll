using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// The monster's Animator, seen as the clip it is playing (reference: HuggyClipState). Clips are entered with
    /// Play rather than triggers, so the state changes on the same step the code asks for it.
    /// </summary>
    public sealed class MonsterClipState
    {
        public static readonly int Stand = Animator.StringToHash("Stand");
        public static readonly int Walk = Animator.StringToHash("Walk");
        public static readonly int GetUpFromBack = Animator.StringToHash("GetUpFromBack");
        public static readonly int GetUpFromBelly = Animator.StringToHash("GetUpFromBelly");

        /// <summary>Speed multiplier of the walk state: -1 plays the walk backwards.</summary>
        public static readonly int SpeedParameter = Animator.StringToHash("AnimationSpeed");

        private readonly Animator _animator;

        public MonsterClipState(Animator animator)
        {
            this._animator = animator;
        }

        public int Current { get; private set; }

        public bool HasAnimator => this._animator;

        public bool IsWalk => !this._animator || (this.Current == Walk);

        public bool InTransition => this._animator && this._animator.IsInTransition(0);

        /// <summary>Reads the playing state. True when it changed since the last call.</summary>
        public bool Sync()
        {
            if (!this._animator) return false;
            int state = this._animator.GetCurrentAnimatorStateInfo(0).shortNameHash;
            if (state == this.Current) return false;
            this.Current = state;
            return true;
        }

        /// <summary>Holds <paramref name="state"/> on its first frame.</summary>
        public void Rewind(int state)
        {
            if (this._animator) this._animator.Play(state, 0, 0f);
        }

        /// <summary>Starts <paramref name="state"/> from its first frame and evaluates it at once, so the tracks it
        /// writes are already current for this step.</summary>
        public void Enter(int state)
        {
            if (!this._animator) return;
            this._animator.Play(state, 0, 0f);
            this._animator.Update(0f);
            this.Current = this._animator.GetCurrentAnimatorStateInfo(0).shortNameHash;
        }

        public void SetSpeed(float speed)
        {
            if (this._animator) this._animator.SetFloat(SpeedParameter, speed);
        }

        /// <summary>Plays every clip at <paramref name="pace"/> of its speed (1 normal): the tracks, and so the walk,
        /// advance that much slower.</summary>
        public void SetPace(float pace)
        {
            if (this._animator) this._animator.speed = pace;
        }
    }
}
