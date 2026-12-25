using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// The monster's attack sounds (source MonsterVoice + MonsterAudio, cut to the attack entries): the windup
    /// (*AttackStart), the swing as the blow leaves the top (*Swing), Catnap's thrown blows (CatnapStomp,
    /// CatnapBackKick, CatnapTailWhip) and each landed hit (*AttackHit). Listens to
    /// <see cref="MonsterAttackEvents"/> for its own monster and plays through one shared 2D AudioSource, as the
    /// playable's other systems do.
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class MonsterSounds : MonoBehaviour
    {
        [SerializeField] private AudioClip attackStart;
        [SerializeField, Range(0f, 1f)] private float attackStartVolume = 0.35f;
        [SerializeField] private AudioClip swing;
        [SerializeField, Range(0f, 1f)] private float swingVolume = 0.35f;
        [SerializeField] private AudioClip attackHit;
        [SerializeField, Range(0f, 1f)] private float attackHitVolume = 0.3f;
        [SerializeField] private AudioClip stomp;
        [SerializeField] private AudioClip kick;
        [SerializeField] private AudioClip tailWhip;
        [SerializeField, Range(0f, 1f)] private float blowVolume = 0.35f;

        private static AudioSource s_audio;
        private Component _self;
        [SerializeField] private AudioClip[] actionClips;
        [SerializeField] private AudioClip[] electricClips;

        private void OnAction(Component monster, MonsterActionCue cue, Vector2 at)
        {
            int index = (int)cue;
            if (monster && monster.gameObject == gameObject && actionClips != null && index < actionClips.Length)
                Play(actionClips[index], this.blowVolume);
        }

        private void OnElectric(Component monster, Harley.Core.ElectricMove move, ElectricCue cue, Vector2 at, float strength)
        {
            if (!monster || monster.gameObject != gameObject || electricClips == null || electricClips.Length != 7) return;
            int index = -1;
            if (cue == ElectricCue.WindUp) index = 0;
            if (cue == ElectricCue.Release && move == Harley.Core.ElectricMove.ChainArc) index = 1;
            if (cue == ElectricCue.Release && move == Harley.Core.ElectricMove.Pulse) index = 2;
            if (cue == ElectricCue.StaticZap) index = 3;
            if (cue == ElectricCue.TetherAttached) index = 4;
            if (cue == ElectricCue.ZoneMarked) index = 5;
            if (cue == ElectricCue.Strike) index = 6;
            if (index >= 0) Play(electricClips[index], this.blowVolume);
        }

        private void Awake()
        {
            // The monster's body raises the events: MonsterStance, or CatnapStance for Catnap.
            this._self = this.GetComponent<IMonsterBody>() as Component;
        }

        private void OnEnable()
        {
            MonsterAttackEvents.ActionCue += OnAction;
            HarleyElectricEvents.Cued += OnElectric;
            MonsterAttackEvents.Started += this.OnStarted;
            MonsterAttackEvents.Struck += this.OnStruck;
            MonsterAttackEvents.Landed += this.OnLanded;
        }

        private void OnDisable()
        {
            MonsterAttackEvents.ActionCue -= OnAction;
            HarleyElectricEvents.Cued -= OnElectric;
            MonsterAttackEvents.Started -= this.OnStarted;
            MonsterAttackEvents.Struck -= this.OnStruck;
            MonsterAttackEvents.Landed -= this.OnLanded;
        }

        private void OnStarted(object attack, Component monster, Vector2 at)
        {
            if (monster == this._self) Play(this.attackStart, this.attackStartVolume);
        }

        private void OnStruck(Component monster, MonsterBlow blow, Vector2 at)
        {
            if (monster != this._self) return;
            switch (blow)
            {
                case MonsterBlow.Stomp:
                    Play(this.stomp, this.blowVolume);
                    break;
                case MonsterBlow.ThrustRake:
                case MonsterBlow.Kick:
                    Play(this.kick, this.blowVolume);
                    break;
                case MonsterBlow.TailWhip:
                    Play(this.tailWhip, this.blowVolume);
                    break;
                default:
                    Play(this.swing, this.swingVolume);
                    break;
            }
        }

        private void OnLanded(Component monster, Vector2 at)
        {
            if (monster == this._self) Play(this.attackHit, this.attackHitVolume);
        }

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics() => s_audio = null;

        private static void Play(AudioClip clip, float volume)
        {
            if (!clip || !Application.isPlaying) return;
            if (!s_audio)
            {
                GameObject go = new GameObject("MonsterAudio");
                s_audio = go.AddComponent<AudioSource>();
                s_audio.playOnAwake = false;
            }
            s_audio.PlayOneShot(clip, volume);
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab setup.</summary>
        public void EditorConfigureActions(AudioClip[] actions, AudioClip[] electric)
        {
            actionClips = actions;
            electricClips = electric;
        }

        public void EditorConfigure(AudioClip start, AudioClip swingClip, AudioClip hit)
        {
            this.attackStart = start;
            this.swing = swingClip;
            this.attackHit = hit;
        }

        /// <summary>Editor-only wiring for the prefab setup: Catnap's thrown blows.</summary>
        public void EditorConfigureBlows(AudioClip stompClip, AudioClip kickClip, AudioClip tailWhipClip)
        {
            this.stomp = stompClip;
            this.kick = kickClip;
            this.tailWhip = tailWhipClip;
        }
#endif
    }
}
