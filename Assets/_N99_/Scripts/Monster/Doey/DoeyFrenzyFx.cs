using System;
using UnityEngine;

namespace Sandbox.Monster
{
    /// <summary>
    /// Draws Evil Doey's frenzy (GD 2026-12-07, mock-up EvilDoey_v5_Attack_Frenzy_BerserkAura_Redder): everything the
    /// grab's frenzy shows beyond the tentacles themselves. The near strikes draw none of it (GD: "đánh gần thì không
    /// cần").
    /// <list type="bullet">
    /// <item><b>Aura.</b> While <see cref="DoeyGrabAttack.IsFrenzied"/>, every body sprite shows red copies of its own
    /// outline behind the whole body, pushed out to the sides and up and flickering: the burning rim. Flames rise
    /// from random points of the body and the soft limbs, a thin red haze lies over it, and embers fly up. It rises
    /// to full in a moment and dies away once the hands let go.</item>
    /// <item><b>Burst.</b> As the frenzy begins, a red wave runs out along the ground both ways from under the body
    /// and streaks fly up from it.</item>
    /// <item><b>Lash.</b> Each lash leaves a bright arc from where the tentacle swung to where it struck, fading in a
    /// moment, and sparks and red drops at the point.</item>
    /// <item><b>Finishing blow.</b> A larger burst at the point and a white flash over the whole view.</item>
    /// </list>
    /// The camera shake is asked for by the attack (<see cref="MonsterAttackEvents.RaiseShake"/>), not here. All
    /// particles live in world space and are emitted by hand, so nothing is allocated per frame. The flash is its own
    /// object outside the rig's sorting group, made once and destroyed with this component.
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class DoeyFrenzyFx : MonoBehaviour
    {
        private const int ArcPoints = 12;
        // Share of the aura's flames that rise from a soft limb rather than a body sprite.
        private const float LimbShare = 0.5f;
        // The flash covers this many times the camera's view, so a shaking camera never shows its edge.
        private const float FlashCover = 1.5f;
        private const int FlashOrder = 32000;
        // The rim: this many copies a sprite, each pushed out by its own multiple of the spread and in its own colour.
        private const int RimCopies = 4;
        private const float RimFlickerRate = 34f;
        private const float RimFlicker = 0.25f;

        private static readonly Vector2[] s_rimOffsets = { new Vector2(-1f, 0.4f), new Vector2(1f, 0.4f), new Vector2(0f, 2f), new Vector2(0f, 4.5f) };
        private static readonly Color[] s_rimColours =
        {
            new Color(0.92f, 0.04f, 0.04f, 0.9f), new Color(0.92f, 0.04f, 0.04f, 0.9f), new Color(1f, 0.1f, 0.06f, 0.85f), new Color(1f, 0.24f, 0.08f, 0.45f),
        };

        private static readonly Color32 s_spark = new Color32(255, 215, 90, 255);
        private static readonly Color32 s_drop = new Color32(205, 30, 30, 255);
        private static readonly Color32 s_core = new Color32(255, 245, 215, 255);
        private static readonly Color32 s_wave = new Color32(240, 30, 20, 255);

        [SerializeField] private DoeyGrabAttack attack;
        [SerializeField] private MonsterSoftLimbs limbs;

        [Tooltip("Every sprite of the body the aura burns around.")]
        [SerializeField] private SpriteRenderer[] bodySprites = new SpriteRenderer[0];

        [Tooltip("The rim: four solid-colour copies of every body sprite, the sprites' order, each a child of its sprite; and each copy's sprite.")]
        [SerializeField] private SpriteRenderer[] rimCopies = new SpriteRenderer[0];
        [SerializeField] private SpriteRenderer[] rimSources = new SpriteRenderer[0];

        [Tooltip("How far the rim's copies are pushed out, units; the tallest reaches 4.5 times this.")]
        [Min(0f)]
        [SerializeField] private float rimSpread = 0.13f;

        [Tooltip("The piece the opening burst spreads from under.")]
        [SerializeField] private Transform burstOrigin;

        [Tooltip("Behind the body: the flame that shows as its burning outline. Over it: a thin red haze, and embers.")]
        [SerializeField] private ParticleSystem auraFlame;
        [SerializeField] private ParticleSystem auraHaze;
        [SerializeField] private ParticleSystem embers;

        [Tooltip("Stretched streaks (sparks, the burst's wave), round glows (a blow's core) and falling drops.")]
        [SerializeField] private ParticleSystem streaks;
        [SerializeField] private ParticleSystem glows;
        [SerializeField] private ParticleSystem drops;

        [Tooltip("One line a tentacle: the arc its lash leaves.")]
        [SerializeField] private LineRenderer[] arcs = new LineRenderer[0];

        [Tooltip("A plain white sprite and the sorting layer for the finishing blow's flash; no sprite, no flash.")]
        [SerializeField] private Sprite flashSprite;
        [SerializeField] private int flashSortingLayer;

        [Tooltip("Flames, haze puffs and embers a second at full frenzy.")]
        [Min(0f)]
        [SerializeField] private float flameRate = 320f;
        [Min(0f)]
        [SerializeField] private float hazeRate = 90f;
        [Min(0f)]
        [SerializeField] private float emberRate = 45f;

        [Tooltip("Seconds the aura takes to rise, and to die away after the hands let go.")]
        [Min(0.01f)]
        [SerializeField] private float riseSeconds = 0.1f;
        [Min(0.01f)]
        [SerializeField] private float fadeSeconds = 0.4f;

        [Tooltip("Seconds a lash's arc stays, its width in units, and its colour.")]
        [Min(0.01f)]
        [SerializeField] private float arcSeconds = 0.15f;
        [Min(0f)]
        [SerializeField] private float arcWidth = 0.16f;
        [SerializeField] private Color arcColour = new Color(1f, 0.92f, 0.67f, 0.95f);

        [Tooltip("The flash's strongest alpha and how long it takes to clear, seconds.")]
        [Range(0f, 1f)]
        [SerializeField] private float flashAlpha = 0.43f;
        [Min(0.01f)]
        [SerializeField] private float flashSeconds = 0.12f;

        private float[] _arcLeft = new float[0];
        private int _nextArc;
        private float _level;
        private float _flameOwed;
        private float _hazeOwed;
        private float _emberOwed;
        private bool _wasFrenzied;
        private bool _isRimShown;
        private bool _isSubscribed;
        private SpriteRenderer _flash;
        private float _flashLeft;
        private Camera _camera;

        private void Awake()
        {
            this._arcLeft = new float[this.arcs.Length];
            foreach (LineRenderer arc in this.arcs)
            {
                if (arc) arc.enabled = false;
            }
        }

        private void OnEnable()
        {
            if (!this.attack || this._isSubscribed) return;

            this.attack.Lashed += this.OnLashed;
            this.attack.Finished += this.OnFinished;
            this._isSubscribed = true;
        }

        private void OnDisable()
        {
            if (this._isSubscribed && this.attack)
            {
                this.attack.Lashed -= this.OnLashed;
                this.attack.Finished -= this.OnFinished;
            }
            this._isSubscribed = false;
            this._level = 0f;
            this._wasFrenzied = false;
            this.DrawRim();
            this.HideFlash();
            for (int i = 0; i < this.arcs.Length; i++)
            {
                this._arcLeft[i] = 0f;
                if (this.arcs[i]) this.arcs[i].enabled = false;
            }
        }

        private void OnDestroy()
        {
            if (this._flash) Destroy(this._flash.gameObject);
        }

        private void Update()
        {
            float dt = Time.deltaTime;
            bool isFrenzied = this.attack && this.attack.IsFrenzied;
            if (isFrenzied && !this._wasFrenzied) this.Burst();
            this._wasFrenzied = isFrenzied;

            float rate = isFrenzied ? (1f / this.riseSeconds) : (1f / this.fadeSeconds);
            this._level = Mathf.MoveTowards(this._level, isFrenzied ? 1f : 0f, rate * dt);
            if (this._level > 0f) this.EmitAura(dt);
            this.DrawRim();

            this.FadeArcs(dt);
            this.FadeFlash(dt);
        }

        // The copies of each sprite's outline, pushed out in world space whatever way the piece is turned, the tall
        // ones flickering. Hidden once, when the aura has died away.
        private void DrawRim()
        {
            bool isShown = this._level > 0f;
            if (!isShown && !this._isRimShown) return;

            this._isRimShown = isShown;
            float time = Time.time * RimFlickerRate;
            for (int i = 0; i < this.rimCopies.Length; i++)
            {
                SpriteRenderer copy = this.rimCopies[i];
                SpriteRenderer source = this.rimSources[i];
                if (!copy) continue;

                bool isDrawn = isShown && source && source.enabled;
                if (copy.enabled != isDrawn) copy.enabled = isDrawn;
                if (!isDrawn) continue;

                int slot = i % RimCopies;
                float flicker = 1f + (RimFlicker * Mathf.Sin(time + i));
                Vector2 offset = s_rimOffsets[slot] * this.rimSpread;
                offset.y *= flicker;
                Transform place = source.transform;
                Vector3 position = place.position;
                copy.transform.SetPositionAndRotation(new Vector3(position.x + offset.x, position.y + offset.y, position.z), place.rotation);
                Color colour = s_rimColours[slot];
                colour.a *= this._level * source.color.a;
                copy.color = colour;
            }
        }

        // Flames, haze and embers owed for this frame, each from a random point of the body or of a soft limb.
        private void EmitAura(float dt)
        {
            this._flameOwed += this.flameRate * this._level * dt;
            this._hazeOwed += this.hazeRate * this._level * dt;
            this._emberOwed += this.emberRate * this._level * dt;
            for (; this._flameOwed >= 1f; this._flameOwed -= 1f)
            {
                Emit(this.auraFlame, this.RandomBodyPoint(), new Vector2(UnityEngine.Random.Range(-0.35f, 0.35f), UnityEngine.Random.Range(1.1f, 2.4f)));
            }
            for (; this._hazeOwed >= 1f; this._hazeOwed -= 1f)
            {
                Emit(this.auraHaze, this.RandomBodyPoint(), new Vector2(0f, UnityEngine.Random.Range(0.2f, 0.6f)));
            }
            for (; this._emberOwed >= 1f; this._emberOwed -= 1f)
            {
                Emit(this.embers, this.RandomBodyPoint(), new Vector2(UnityEngine.Random.Range(-0.5f, 0.5f), UnityEngine.Random.Range(1.5f, 3.2f)));
            }
        }

        private Vector2 RandomBodyPoint()
        {
            bool fromLimb = this.limbs && (this.limbs.Count > 0)
                && ((this.bodySprites.Length == 0) || (UnityEngine.Random.value < LimbShare));
            if (fromLimb)
            {
                return this.limbs.PointWorld(UnityEngine.Random.Range(0, this.limbs.Count), UnityEngine.Random.value);
            }

            if (this.bodySprites.Length == 0) return this.transform.position;

            SpriteRenderer sprite = this.bodySprites[UnityEngine.Random.Range(0, this.bodySprites.Length)];
            if (!sprite || !sprite.sprite) return this.transform.position;

            Bounds bounds = sprite.sprite.bounds;
            Vector3 local = new Vector3(
                UnityEngine.Random.Range(bounds.min.x, bounds.max.x),
                UnityEngine.Random.Range(bounds.min.y, bounds.max.y),
                0f);
            return sprite.transform.TransformPoint(local);
        }

        // The frenzy's opening: a red wave along the ground both ways, and streaks thrown up over the body.
        private void Burst()
        {
            Vector2 origin = this.burstOrigin ? (Vector2)this.burstOrigin.position : (Vector2)this.transform.position;
            Vector2 ground = new Vector2(origin.x, this.LowestPoint());
            for (int i = 0; i < 28; i++)
            {
                float side = ((i & 1) == 0) ? 1f : -1f;
                Vector2 velocity = new Vector2(side * UnityEngine.Random.Range(7f, 17f), UnityEngine.Random.Range(0f, 0.8f));
                Emit(this.streaks, ground + new Vector2(side * UnityEngine.Random.Range(0f, 1.5f), 0.1f), velocity, s_wave, 0.5f, 0.3f);
            }
            for (int i = 0; i < 16; i++)
            {
                Vector2 direction = PrototypeRig.Direction(UnityEngine.Random.Range(15f, 165f));
                Emit(this.streaks, origin + (direction * UnityEngine.Random.Range(1.5f, 3f)), direction * UnityEngine.Random.Range(6f, 12f), s_wave, 0.4f, 0.3f);
            }
        }

        // The lowest body sprite's underside: the ground the wave runs along.
        private float LowestPoint()
        {
            float lowest = this.transform.position.y;
            bool hasAny = false;
            for (int i = 0; i < this.bodySprites.Length; i++)
            {
                SpriteRenderer sprite = this.bodySprites[i];
                if (!sprite) continue;

                float bottom = sprite.bounds.min.y;
                if (hasAny && (bottom >= lowest)) continue;

                lowest = bottom;
                hasAny = true;
            }
            return lowest;
        }

        private void OnLashed(Vector2 from, Vector2 point, float sag)
        {
            this.ShowArc(from, point, sag);
            this.Impact(point, 1f, 6, 4);
        }

        private void OnFinished(Vector2 point)
        {
            this.Impact(point, 2.2f, 14, 10);
            this.ShowFlash();
        }

        // Sparks flying out, a bright core, and red drops that fall.
        private void Impact(Vector2 point, float scale, int sparkCount, int dropCount)
        {
            Emit(this.glows, point, Vector2.zero, s_core, 1.1f * scale, 0.1f * scale);
            for (int i = 0; i < sparkCount; i++)
            {
                Vector2 direction = PrototypeRig.Direction(UnityEngine.Random.Range(0f, 360f));
                Emit(this.streaks, point + (direction * 0.2f), direction * (UnityEngine.Random.Range(5f, 10f) * scale), s_spark, 0.32f * scale, 0.16f * scale);
            }
            for (int i = 0; i < dropCount; i++)
            {
                Vector2 direction = PrototypeRig.Direction(UnityEngine.Random.Range(20f, 160f));
                Emit(this.drops, point, direction * (UnityEngine.Random.Range(2.5f, 6f) * scale), s_drop, 0.12f * scale, 0.45f);
            }
        }

        // The next free line drawn as a bowed arc from where the tentacle swung to where it struck.
        private void ShowArc(Vector2 from, Vector2 to, float sag)
        {
            if (this.arcs.Length == 0) return;

            int index = this._nextArc;
            this._nextArc = (this._nextArc + 1) % this.arcs.Length;
            LineRenderer arc = this.arcs[index];
            if (!arc) return;

            Vector2 axis = to - from;
            Vector2 normal = new Vector2(-axis.y, axis.x).normalized;
            arc.positionCount = ArcPoints;
            for (int i = 0; i < ArcPoints; i++)
            {
                float share = i / (float)(ArcPoints - 1);
                arc.SetPosition(i, from + (axis * share) + (normal * (sag * Mathf.Sin(Mathf.PI * share))));
            }
            arc.enabled = true;
            this._arcLeft[index] = this.arcSeconds;
        }

        private void FadeArcs(float dt)
        {
            for (int i = 0; i < this.arcs.Length; i++)
            {
                if (this._arcLeft[i] <= 0f) continue;

                LineRenderer arc = this.arcs[i];
                this._arcLeft[i] -= dt;
                if (!arc) continue;

                if (this._arcLeft[i] <= 0f)
                {
                    arc.enabled = false;
                    continue;
                }

                // Thin and clear at the end the tentacle left, full at the end it struck.
                float life = this._arcLeft[i] / this.arcSeconds;
                Color head = this.arcColour;
                head.a *= life;
                Color tail = head;
                tail.a *= 0.15f;
                arc.startColor = tail;
                arc.endColor = head;
                arc.startWidth = this.arcWidth * 0.2f;
                arc.endWidth = this.arcWidth * (0.5f + (0.5f * life));
            }
        }

        private void ShowFlash()
        {
            if (!this.flashSprite) return;

            if (!this._camera) this._camera = Camera.main;
            if (!this._camera) return;

            if (!this._flash)
            {
                GameObject flash = new GameObject("EvilDoeyFrenzyFlash");
                this._flash = flash.AddComponent<SpriteRenderer>();
                this._flash.sprite = this.flashSprite;
                this._flash.sortingLayerID = this.flashSortingLayer;
                this._flash.sortingOrder = FlashOrder;
            }

            this._flashLeft = this.flashSeconds;
            this._flash.enabled = true;
            this.PlaceFlash();
        }

        private void FadeFlash(float dt)
        {
            if (this._flashLeft <= 0f) return;

            this._flashLeft -= dt;
            if ((this._flashLeft <= 0f) || !this._flash || !this._camera)
            {
                this.HideFlash();
                return;
            }

            this.PlaceFlash();
        }

        // Over the whole of the camera's view, at the alpha its remaining time gives.
        private void PlaceFlash()
        {
            float height = this._camera.orthographicSize * 2f * FlashCover;
            Vector2 size = this._flash.sprite.bounds.size;
            Vector3 centre = this._camera.transform.position;
            this._flash.transform.position = new Vector3(centre.x, centre.y, 0f);
            this._flash.transform.localScale = new Vector3((height * this._camera.aspect) / size.x, height / size.y, 1f);
            this._flash.color = new Color(1f, 1f, 1f, this.flashAlpha * (this._flashLeft / this.flashSeconds));
        }

        private void HideFlash()
        {
            this._flashLeft = 0f;
            if (this._flash) this._flash.enabled = false;
        }

        // One particle with the system's own colour, size and lifetime.
        private static void Emit(ParticleSystem system, Vector2 position, Vector2 velocity)
        {
            if (!system) return;

            MonsterVfx.Emit(system, position, 1);
        }

        private static void Emit(ParticleSystem system, Vector2 position, Vector2 velocity, Color32 colour, float size, float lifetime)
        {
            if (!system) return;

            MonsterVfx.Emit(system, position, 1);
        }

#if UNITY_EDITOR
        /// <summary>Editor-only wiring for the prefab builder.</summary>
        public void EditorConfigure(DoeyGrabAttack grab, MonsterSoftLimbs softLimbs, SpriteRenderer[] sprites, Transform origin)
        {
            this.attack = grab;
            this.limbs = softLimbs;
            this.bodySprites = sprites;
            this.burstOrigin = origin;
        }

        /// <summary>Editor-only wiring for the prefab builder: the rim's copies (<see cref="CopiesPerSprite"/> a sprite)
        /// and the sprite each copies.</summary>
        public void EditorConfigureRim(SpriteRenderer[] copies, SpriteRenderer[] sources)
        {
            this.rimCopies = copies;
            this.rimSources = sources;
        }

        public const int CopiesPerSprite = RimCopies;

        /// <summary>Editor-only wiring for the prefab builder: the particle systems, the arcs and the flash.</summary>
        public void EditorConfigureDrawing(ParticleSystem flame, ParticleSystem haze, ParticleSystem ember, ParticleSystem streak,
            ParticleSystem glow, ParticleSystem drop, LineRenderer[] lashArcs, Sprite white, int sortingLayer)
        {
            this.auraFlame = flame;
            this.auraHaze = haze;
            this.embers = ember;
            this.streaks = streak;
            this.glows = glow;
            this.drops = drop;
            this.arcs = lashArcs;
            this.flashSprite = white;
            this.flashSortingLayer = sortingLayer;
        }
#endif
    }
}
