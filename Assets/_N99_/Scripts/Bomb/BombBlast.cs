using System.Collections.Generic;
using _Project.Scripts.Breakable;
using _Project.Scripts.World;
using Sandbox.Combat;
using Sandbox.Ragdoll;
using UnityEngine;

namespace _Project.Scripts.Bomb
{
    /// <summary>
    /// Resolves one bomb's blast, port of the source BlastResolver.Apply (tiles → knockback → props → damage), with the
    /// source's chain reaction folded in:
    /// - Placed tiles inside the <see cref="BombBody.DamageArea"/> box (the same grid-snapped square as the damage
    ///   below) are removed through <see cref="TileDamage"/> (null-safe). Source ApplyToTiles: the atomic clears that
    ///   square; other bombs land 100 small crack hits that break the 3×3 ring - without tile cracking here, a 3×3
    ///   bomb removes its whole 3×3 square. The level floor is not in the placed-tile grid, so it is never hit.
    /// - Reach, <c>OverlapCircleAll(centre, actor radius, damageLayers)</c>, triggers skipped, per collider as the
    ///   source loops (one collider per ragdoll part, so per part):
    ///   - the bomb itself → nothing; another bomb this blast chains → <see cref="BlastQueue"/> once, no push;
    ///   - a breakable prop → <see cref="BreakableBody.Break"/> once (cause Blast; immune props stay put - the source
    ///     never pushes props); a debris piece → nothing;
    ///   - any other dynamic body (ragdoll parts included, damaged or not) → the source's FLAT push
    ///     <see cref="BlastMath.Impulse"/> = normalize(body − centre) × knockbackImpulse.
    /// - Damage (source ApplyDamage): FLAT <see cref="BombBody.Damage"/> to every ragdoll part inside the
    ///   <see cref="BombBody.DamageArea"/> box - (2·half+1)×0.64 m square centred on the grid cell holding the blast
    ///   (Grenade/TNT/Mine 3×3 = 1.92 m, Atomic 17×17 = 10.88 m); a point area (0,0)/(1,1) hits only the first part
    ///   within 0.05 m. Through <see cref="Damage.Hit"/> (kind Blast) with no extra push - the knockback above is the
    ///   push, as in the source, where TakeDamage carries no impulse.
    /// </summary>
    public static class BombBlast
    {
        private const float PointQueryRadius = 0.05f;

        /// <summary>Tile damage hook (Task 7 sets it); null = tiles are not touched.</summary>
        public static ITileGridDamage TileDamage { get; set; }

        private static readonly HashSet<Rigidbody2D> s_seen = new HashSet<Rigidbody2D>();

        public static int LastPartsHit { get; private set; }
        public static float LastDamagePerPart { get; private set; }
        public static int LastBodiesPushed { get; private set; }
        public static int LastPropsBroken { get; private set; }
        public static int LastBombsChained { get; private set; }

        public static void Apply(Vector2 centre, BombBody source)
        {
            LastPartsHit = 0;
            LastDamagePerPart = 0f;
            LastBodiesPushed = 0;
            LastPropsBroken = 0;
            LastBombsChained = 0;
            if (!source) return;

            if (source.DamagesTiles && TileDamage != null)
                TileDamage.DamageBox(BlastMath.SnapToCellCentre(centre), BlastMath.DamageBoxSize(source.DamageArea));

            float knockback = source.KnockbackImpulse;
            Rigidbody2D own = source.Body;
            int layers = source.DamageLayers.value;

            Collider2D[] hits = Physics2D.OverlapCircleAll(centre, source.ActorBlastRadius, layers);
            s_seen.Clear();
            for (int i = 0; i < hits.Length; i++)
            {
                Collider2D col = hits[i];
                if (!col || col.isTrigger) continue;
                Rigidbody2D rb = col.attachedRigidbody;
                if (!rb || rb == own) continue;
                bool first = s_seen.Add(rb);

                BombBody bomb = rb.GetComponent<BombBody>();
                if (bomb && bomb.IsChainedBy(source))
                {
                    if (first)
                    {
                        bomb.Chain();
                        LastBombsChained++;
                    }
                    continue;
                }

                BreakableBody prop = rb.GetComponent<BreakableBody>();
                if (prop)
                {
                    Vector2 shove = BlastMath.Impulse(centre, rb.position, source.ActorBlastRadius, knockback);
                    if (first && source.AffectsBreakables && prop.Break(shove / Mathf.Max(rb.mass, 0.0001f), DamageKind.Blast)) LastPropsBroken++;
                    continue;
                }
                if (rb.GetComponent<BreakablePiece>()) continue;

                if (rb.bodyType != RigidbodyType2D.Dynamic) continue;
                Vector2 impulse = BlastMath.Impulse(centre, rb.position, source.ActorBlastRadius, knockback);
                if (impulse == Vector2.zero) continue;
                rb.AddForce(impulse, ForceMode2D.Impulse);
                LastBodiesPushed++;
            }

            if (source.DamagesActors) ApplyDamage(centre, source, own, layers);
            s_seen.Clear();
        }

        private static void ApplyDamage(Vector2 centre, BombBody source, Rigidbody2D own, int layers)
        {
            Vector2Int area = source.DamageArea;
            bool point = BlastMath.IsPointArea(area);
            Collider2D[] hits = point
                ? Physics2D.OverlapCircleAll(centre, PointQueryRadius, layers)
                : Physics2D.OverlapBoxAll(BlastMath.SnapToCellCentre(centre), BlastMath.DamageBoxSize(area), 0f, layers);

            s_seen.Clear();
            float amount = source.Damage;
            for (int i = 0; i < hits.Length; i++)
            {
                Collider2D col = hits[i];
                if (!col || col.isTrigger) continue;
                Rigidbody2D rb = col.attachedRigidbody;
                if (!rb || rb == own || !s_seen.Add(rb)) continue;
                RagdollPart part = rb.GetComponent<RagdollPart>();
                if (!part)
                {
                    // Source: a blast resolves a monster piece through its MonsterPartHealth (IDamageable) the same way.
                    Sandbox.Monster.MonsterPart piece = rb.GetComponent<Sandbox.Monster.MonsterPart>();
                    if (!piece) continue;
                    Damage.Hit(piece, amount, rb.position, Vector2.zero, DamageKind.Blast);
                    LastPartsHit++;
                    LastDamagePerPart = amount;
                    if (point) return;
                    continue;
                }

                Damage.Hit(part, amount, rb.position, Vector2.zero, DamageKind.Blast);
                LastPartsHit++;
                LastDamagePerPart = amount;
                if (point) return; // source: a point area hits exactly one target
            }
        }

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        private static void ResetStatics()
        {
            TileDamage = null;
            s_seen.Clear();
        }
    }
}
