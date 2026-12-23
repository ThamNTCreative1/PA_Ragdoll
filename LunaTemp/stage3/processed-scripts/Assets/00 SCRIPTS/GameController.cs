using UnityEngine;

public class GameController : MonoBehaviour
{
    [SerializeField] private DuelFighter hero;
    [SerializeField] private DuelFighter[] rivals;
    [System.Serializable]
    private class FighterSkin
    {
        public Sprite[] parts = new Sprite[6];
    }
    [SerializeField] private FighterSkin[] skins;
    [SerializeField] private GameObject[] roundLabels;
    [SerializeField] private GameObject[] moveLabels;
    [SerializeField] private GameObject cleared;
    [SerializeField] private GameObject knockedDown;
    [SerializeField] private RectTransform hand;
    [SerializeField] private AudioSource impact;
    [SerializeField] private AudioSource deathSfx;
    [SerializeField] private AudioClip handHit, heavyHit, hurt;
    [SerializeField] private AudioClip dodge;
    [SerializeField] private LunaController luna;

    [SerializeField] private RectTransform world;
    [SerializeField] private GameObject shade;
    [SerializeField] private RectTransform trail;
    [SerializeField] private RectTransform[] trailSegments;
    [SerializeField, Range(.1f, 1)] private float kickSpeed = .25f;
    [SerializeField, Range(.1f, 1)] private float jumpSpeed = .5f;
    [SerializeField, Range(.1f, 1)] private float punchSpeed = .35f;
    [SerializeField, Range(1f, 2f)] private float opponentApproachSpeed = 1.15f;
    [SerializeField] private GameObject platform;
    [SerializeField] private GameObject pits;
    [SerializeField] private DuelPools liquids;
    [SerializeField] private GameObject pitCollisions;
    [SerializeField] private BoxCollider2D floor;
    [SerializeField] private RectTransform[] sparks;
    [SerializeField] private DuelHitVfx hitVfx;
    [SerializeField] private float finalInputSeconds = 4f;
    [SerializeField] private int freeHitsRequired = 10;

    private enum Phase { EnemyAttack, Approach, Guide, Pull, Flight, Result, End }
    private enum Move { Slip, Counter, Kick, Duck, Push, Fight }
    private Phase phase;
    private Move move;
    private int round;
    private int held;
    private int hits;
    private float elapsed;
    private float remaining;
    private float fightTime;
    private float dragTime;
    private float distance;
    private float duck;
    private float burstTime = 1f;
    private bool moved;
    private bool dodgePlayed;
    private bool released;
    private bool assisted;
    private bool glancing;
    private bool slowing;
    private float previousSpeed, previousStep;
    private Vector2 start;
    private Vector2 gripStart;
    private Vector2 bodyStart;
    private Vector2 burst;
    private DuelFighter Rival { get { return rivals[round]; } }
    private bool FinalMove { get { return move == Move.Duck || move == Move.Push; } }

    private void Start()
    {
        rivals[0].ApplySkin(skins[(int)luna.opponent1].parts);
        rivals[1].ApplySkin(skins[(int)luna.opponent2].parts);
        rivals[2].ApplySkin(skins[(int)luna.opponent3].parts);
        Physics2D.IgnoreLayerCollision(8, 8, true);
        Physics2D.IgnoreLayerCollision(9, 9, true);
        StartRound();
    }

    private void StartRound()
    {
        hits = 0;
        move = round == 0 ? Move.Slip : round == 1 ? Move.Kick : Move.Duck;
        platform.SetActive(round != 2);
        pits.SetActive(round == 2);
        pitCollisions.SetActive(round == 2);
        floor.enabled = round != 2;
        BoxCollider2D ground = floor;
        if (pitCollisions.activeSelf)
        {
            foreach (BoxCollider2D surface in pitCollisions.GetComponents<BoxCollider2D>())
                if (ground == floor || surface.bounds.max.y > ground.bounds.max.y) ground = surface;
        }
        hitVfx.ResetArena(ground, liquids.SurfaceY);
        hero.ApplySkin(skins[(int)luna.PlayerSkinForRound(round)].parts);
        hero.ResetRig(true);
        for (int i = 0; i < rivals.Length; i++)
        {
            rivals[i].ResetRig(i == round);
            roundLabels[i].SetActive(i == round);
        }
        Rival.SetWideStance(move == Move.Slip);
        hero.SetWideStance(move == Move.Kick || move == Move.Duck);
        cleared.SetActive(false);
        knockedDown.SetActive(false);
        ChangePhase(Phase.Approach);
    }

    private void ChangePhase(Phase next)
    {
        RestoreSpeed();
        phase = next;
        elapsed = 0;
        bool guide = phase == Phase.Guide;
        shade.SetActive(guide && move != Move.Fight);
        hand.gameObject.SetActive(guide);
        trail.gameObject.SetActive(guide);
        for (int i = 0; i < moveLabels.Length; i++)
            moveLabels[i].SetActive(guide && i == (int)move);
    }

    private void RestoreSpeed()
    {
        if (!slowing) return;
        Time.fixedDeltaTime = previousStep;
        Time.timeScale = previousSpeed;
        slowing = false;
    }

    private void OnDisable() { RestoreSpeed(); }

    private void Guide()
    {
        hero.Freeze(true);
        Rival.Freeze(true);
        // Only a new instruction starts the clock. CancelPull resumes the same one.
        remaining = luna.AttackDelayForRound(round);
        if (remaining <= 0 && FinalMove) remaining = finalInputSeconds;
        ChangePhase(Phase.Guide);
    }

    public Vector2 ToWorld([Bridge.Ref] Vector2 screen)
    {
        return (screen - world.anchoredPosition) / (world.localScale.x * 100f);
    }

    public bool BeginPull([Bridge.Ref] Vector2 point)
    {
        if (phase != Phase.Guide) return false;
        if (move != Move.Duck)
        {
            int first = move == Move.Slip ? 0 : move == Move.Kick ? DuelFighter.Leg : DuelFighter.Arm;
            int end = move == Move.Slip ? DuelFighter.Arm : move == Move.Kick || move == Move.Fight ? 6 : DuelFighter.Leg;
            held = hero.Grab(point, first, end);
            gripStart = hero.Position(held);
        }
        start = point;
        bodyStart = hero.Position(0);
        moved = released = assisted = glancing = false;
        dodgePlayed = false;
        duck = dragTime = distance = 0;
        ChangePhase(Phase.Pull);
        return true;
    }

    public void Drag([Bridge.Ref] Vector2 point)
    {
        if (phase != Phase.Pull || released) return;
        Vector2 delta = point - start;
        distance = delta.magnitude;
        if (distance > .08f) moved = true;
        if (move == Move.Duck)
        {
            float down = -delta.y;
            if (distance > .12f && (down < 0 || Mathf.Abs(delta.x) > .85f * down || down < duck * .52f - .09f))
            {
                Finish(false);
                return;
            }
            duck = Mathf.Clamp01(down / .52f);
        }
        else hero.Pull(gripStart + delta);

        // Trigger on the swipe, before release and the physics recovery.
        if (!dodgePlayed && ((move == Move.Duck && duck >= .92f) ||
            (move == Move.Slip && distance >= .28f && delta.x >= distance * .25f)))
        {
            dodgePlayed = true;
            impact.PlayOneShot(dodge, .8f);
        }
    }

    public void EndPull([Bridge.Ref] Vector2 point)
    {
        if (phase != Phase.Pull) return;
        Drag(point);
        if (phase != Phase.Pull) return;
        if (move == Move.Duck && duck >= .92f)
        {
            duck = 1;
            released = true;
            dragTime = 0;
        }
        else if (!moved || move == Move.Duck) CancelPull();
        else
        {
            released = true;
            if (move == Move.Push && point.x < start.x - .45f &&
                (gripStart + (point - start) - Rival.Position(DuelFighter.Body)).magnitude < .65f)
            {
                assisted = true;
                hero.Pull(Rival.Position(DuelFighter.Body) + new Vector2(-.25f, .12f));
                dragTime = 0;
            }
            else if (move == Move.Counter && distance < 1.9f)
            {
                assisted = true;
                hero.Pull(Rival.Position(DuelFighter.Head));
                dragTime = 0;
            }
        }
    }

    public void OnGestureReleased(bool swiped)
    {
        luna.OnGestureReleased(swiped);
    }

    public void CancelPull()
    {
        if (phase != Phase.Pull) return;
        hero.Release();
        if (move == Move.Duck && moved)
        {
            duck = 0;
            released = true;
            dragTime = 0;
            return;
        }
        if (move != Move.Fight) hero.Freeze(true);
        ChangePhase(Phase.Guide);
    }

    private void Approach()
    {
        // Slow the incoming strike only. Keep the physics step frequent during the close-up.
        float speed = move == Move.Slip ? kickSpeed : move == Move.Kick ? jumpSpeed : punchSpeed;
        float windup = move == Move.Kick ? .42f : .5f;
        float duration = move == Move.Slip ? .65f : 1.2f;
        bool incoming = move != Move.Counter;
        if (incoming && elapsed >= windup && !slowing)
        {
            previousSpeed = Time.timeScale;
            previousStep = Time.fixedDeltaTime;
            Time.timeScale = previousSpeed * speed;
            Time.fixedDeltaTime = previousStep * speed;
            slowing = true;
        }
        float freezeAt = incoming ? windup + duration * speed : 1f;
        // Only the opponent's travel and jump use the faster clock.
        float travelTime = incoming ? elapsed * opponentApproachSpeed : elapsed;
        float t = Mathf.SmoothStep(0, 1, travelTime / (freezeAt * .8f));
        float lift = move == Move.Kick ? t * 1.1f : 0;
        float advance = move == Move.Slip ? 1.08f : move == Move.Duck ? .82f : .48f;
        float strike = Mathf.SmoothStep(0, 1, (elapsed - windup * .6f) / (freezeAt - windup * .6f));
        Rival.Balance(-1.05f + advance * t, lift, move == Move.Duck ? 24 + 76 * strike : 24,
            move == Move.Slip ? 8 + 92 * strike : 8);
        hero.Balance(1.05f, 0, move == Move.Counter ? 56 : 26, move == Move.Kick ? 32 : 8);
        if (elapsed >= freezeAt) Guide();
    }

    private void FixedUpdate()
    {
        if (phase == Phase.End) return;
        elapsed += Time.fixedDeltaTime;
        if (phase == Phase.EnemyAttack)
        {
            bool kick = move == Move.Slip;
            Rival.Balance(hero.Position(DuelFighter.Body).x - .42f, 0,
                kick ? 24 : 105, kick ? 100 : 8);
            int limb = kick ? DuelFighter.Leg : DuelFighter.Arm;
            if (Rival.Contact(limb, hero, 0, 6) >= 0)
                Finish(false);
            else if (elapsed >= .75f)
                BeginFight();
            return;
        }
        if (phase == Phase.Result)
        {
            if (round == 2) UpdateFall();
            if (elapsed < (round == 2 ? 2.4f : 1.65f)) return;
            if (round + 1 < rivals.Length)
            {
                round++;
                StartRound();
            }
            else
            {
                ChangePhase(Phase.End);
                luna.ShowEndUI();
            }
            return;
        }
        if (phase == Phase.Approach)
        {
            Approach();
            return;
        }
        if (move != Move.Fight && remaining > 0 &&
            (phase == Phase.Guide || (phase == Phase.Pull && (!released || (move == Move.Duck && duck == 0)))))
        {
            remaining -= Time.fixedDeltaTime;
            if (remaining <= 0)
            {
                hero.Release();
                hero.Freeze(false);
                Rival.Freeze(false);
                ChangePhase(Phase.EnemyAttack);
                return;
            }
        }
        if (move == Move.Fight)
        {
            fightTime += Time.fixedDeltaTime;
            float strike = Mathf.Clamp01((fightTime - 1.6f) * 2);
            Rival.Balance(-.52f + .84f * strike, 0, 30 + 78 * strike, 10);
            if (phase == Phase.Guide) hero.Balance(1.05f, 0, 35, 10);
            if (strike >= 1 && (Rival.Contact(2, hero, 0, 2) >= 0 || fightTime > 3.5f))
            {
                Finish(false);
                return;
            }
        }
        if (phase == Phase.Guide || !moved) return;
        if (move == Move.Duck)
        {
            hero.Freeze(false);
            hero.Crouch(duck);
            if (released)
            {
                dragTime += Time.fixedDeltaTime;
                if (dragTime >= .32f)
                {
                    if (duck > 0)
                    {
                        move = Move.Push;
                        Guide();
                    }
                    else
                    {
                        hero.Freeze(true);
                        ChangePhase(Phase.Guide);
                    }
                }
            }
            return;
        }
        if (phase == Phase.Pull)
        {
            dragTime += Time.fixedDeltaTime;
            if (move == Move.Kick && dragTime <= Time.fixedDeltaTime)
            {
                Rival.Freeze(false);
                Rival.KnockBack(new Vector2(3, -1));
            }
            hero.ApplyPull();
            if (released && dragTime >= (assisted ? .36f : .08f))
            {
                hero.Release();
                ChangePhase(Phase.Flight);
            }
        }
        if (move == Move.Slip)
        {
            Vector2 displacement = hero.Position(0) - bodyStart;
            if ((phase == Phase.Flight && elapsed >= .08f) || displacement.x > 1.25f)
            {
                hero.Release();
                if (distance < .28f || displacement.x < .15f || displacement.x < displacement.magnitude * .25f)
                {
                    Finish(false);
                    return;
                }
                Rival.Freeze(false);
                Rival.SetWideStance(false);
                hero.KnockBack(new Vector2(2, 3));
                move = Move.Counter;
                ChangePhase(Phase.Approach);
            }
            return;
        }
        ResolveContact();
    }

    private void PlayStrike(int limb)
    {
        if (limb >= DuelFighter.Leg)
            impact.PlayOneShot(impact.clip, .85f);
        else
            impact.PlayOneShot(Random.value < .5f ? handHit : heavyHit, .9f);
    }

    private void ResolveContact()
    {
        int part = hero.Contact(held, Rival, 1, 2);
        if (part < 0 || move == Move.Kick)
        {
            int torso = hero.Contact(held, Rival, 0, 1);
            if (torso >= 0) part = torso;
        }
        if (part < 0) part = hero.Contact(held, Rival, 2, 6);
        if (!glancing && part >= 0) PlayStrike(held);
        if (move == Move.Push && part >= 0 ||
            move == Move.Kick && part == DuelFighter.Body ||
            (move == Move.Counter || move == Move.Fight) && part == DuelFighter.Head)
        {
            Finish(true, part);
            return;
        }
        if (!glancing && part >= 0)
        {
            glancing = true;
            if (move == Move.Kick)
                Rival.KnockBack(new Vector2(-1, 1));
            else if (move != Move.Push && ++hits >= (move == Move.Counter ? 2 : freeHitsRequired))
            {
                Finish(true, part);
                return;
            }
            impact.PlayOneShot(hurt, .5f);
            Impact(hero.ContactPoint);
            hitVfx.Spray(hero.ContactPoint, false);
        }
        if (phase != Phase.Flight || elapsed < .34f) return;
        if (move == Move.Push)
        {
            Finish(false);
            return;
        }
        if (move == Move.Kick && Rival.Contact(2, hero, 0, 2) >= 0)
        {
            Finish(false);
            return;
        }
        BeginFight();
    }

    private void BeginFight()
    {
        Rival.Freeze(false);
        hero.SetWideStance(false);
        Rival.SetWideStance(false);
        move = Move.Fight;
        fightTime = 0;
        ChangePhase(Phase.Guide);
    }

    private void Finish(bool win, int part = -1)
    {
        hero.Release();
        hero.Freeze(false);
        Rival.Freeze(false);
        hero.SetWideStance(false);
        Rival.SetWideStance(false);
        DuelFighter victim = win ? Rival : hero;
        DuelFighter attacker = win ? hero : Rival;
        if (!win)
        {
            int limb = move == Move.Slip ? DuelFighter.Leg : DuelFighter.Arm;
            part = Rival.Contact(limb, hero, 0, 6);
            if (part >= 0) PlayStrike(limb);
        }
        if (part >= 0)
        {
            Impact(attacker.ContactPoint);
            hitVfx.Spray(attacker.ContactPoint, true);
            hitVfx.Shatter(victim.Artwork(part), victim.Position(part), win ? -1 : 1);
            victim.BreakPart(part);
        }
        else Impact(victim.Position(0));
        float impulse = round == 2 ? 13f : 7f;
        victim.KnockBack(new Vector2(win ? -impulse : impulse, 5));
        deathSfx.PlayOneShot(deathSfx.clip, .9f);
        cleared.SetActive(win);
        knockedDown.SetActive(!win);
        ChangePhase(Phase.Result);
    }

    private void UpdateFall()
    {
        bool won = cleared.activeSelf;
        DuelFighter winner = won ? hero : Rival;
        float side = won ? -1 : 1;
        winner.Balance(-side * .72f, 0, 25, 10);
        liquids.Immerse(won ? Rival : hero, side);
    }

    private void Impact([Bridge.Ref] Vector2 position)
    {
        burstTime = 0;
        burst = position;
        foreach (RectTransform spark in sparks) spark.gameObject.SetActive(true);
    }

    private void FrameArena()
    {
        if (phase == Phase.Pull) return;
        bool wide = phase == Phase.Result || move == Move.Fight;
        float zoom = wide ? 1.04f : round == 2 ? 1.4f : 1.38f;
        Vector2 center = (hero.FocusPosition() + Rival.FocusPosition()) * .5f;
        Vector2 focus = new Vector2(Mathf.Clamp(center.x, -.65f, .65f), Mathf.Clamp(center.y, -.55f, .4f));
        Vector2 framing = -focus * 75f;
        if (!wide)
        {
            if (move == Move.Slip) framing.y = -30f;
            if (move == Move.Kick) framing.y = -105f;
            if (round == 2) framing = new Vector2(-5f, 20f);
        }
        else if (round == 2)
        {
            framing = new Vector2(-center.x * 100, 16f - center.y * 104);
        }
        world.localScale = Vector3.Lerp(world.localScale, Vector3.one * zoom, Time.deltaTime * 6);
        world.anchoredPosition = Vector2.Lerp(world.anchoredPosition, framing, Time.deltaTime * 6);
    }

    private void LateUpdate()
    {
        if (phase == Phase.End) return;
        FrameArena();
        if (burstTime < .42f)
        {
            burstTime += Time.deltaTime;
            for (int i = 0; i < sparks.Length; i++)
            {
                float angle = 2 * Mathf.PI * i / sparks.Length;
                sparks[i].anchoredPosition = burst * 100 + new Vector2(Mathf.Cos(angle), Mathf.Sin(angle)) * (20 + 190 * burstTime)
                    + Vector2.down * (360 * burstTime * burstTime);
                if (burstTime >= .42f) sparks[i].gameObject.SetActive(false);
            }
        }
        if (phase != Phase.Guide) return;
        int part = move == Move.Slip || move == Move.Duck ? 0 : move == Move.Kick ? 4 : 2;
        Vector2 from = hero.Position(part);
        Vector2 to = move == Move.Slip ? from + Vector2.right : move == Move.Duck ? from + Vector2.down * .78f :
            Rival.Position(move == Move.Kick || move == Move.Push ? 0 : 1);
        float duration = round == 1 ? .55f : .75f;
        float cycle = Mathf.Repeat(elapsed, duration + (round == 1 ? .2f : .12f));
        float progress = SwipeProgress(cycle, duration);
        Vector2 path = (to - from) * (world.localScale.x * 100);
        trail.anchoredPosition = world.anchoredPosition + from * (world.localScale.x * 100);
        trail.localRotation = Quaternion.Euler(0, 0, Mathf.Atan2(path.y, path.x) * Mathf.Rad2Deg);
        // Each strip spans an equal time slice of the last 0.4 seconds of motion.
        float length = path.magnitude;
        float front = progress * length;
        for (int i = 0; i < trailSegments.Length; i++)
        {
            float past = cycle - .4f * (i + 1) / trailSegments.Length;
            float back = SwipeProgress(past, duration) * length;
            RectTransform strip = trailSegments[i];
            strip.anchoredPosition = new Vector2(back, 0);
            strip.localScale = new Vector3((front - back) * .01f, 1, 1);
            front = back;
        }
        hand.anchoredPosition = trail.anchoredPosition + path * progress + new Vector2(18, -17);
    }

    private static float SwipeProgress(float time, float duration)
    {
        return .5f - .5f * Mathf.Cos(Mathf.PI * Mathf.Clamp01(time / duration));
    }
}
