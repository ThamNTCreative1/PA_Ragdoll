using UnityEngine;

namespace Sandbox.Character
{
    /// <summary>
    /// When a body hitting the tile world counts as an impact. A single asset is assigned on
    /// Base_Character (Settings/Character/SO_ImpactConfig); if left empty, a default instance is
    /// created at runtime, the same fallback <see cref="CharacterHealthConfig"/> uses.
    ///
    /// <see cref="MinTorsoImpulse"/> is the only thing that decides anything. An impact is either reported
    /// or it is not; there is no "how hard" scale, because nothing consumes one - the thud plays at
    /// the entry's own level and the blood is one drop, whatever the landing was (GD decision,
    /// 2026-09-21). Turning this effect up or down means moving that one number.
    ///
    /// The measure is IMPULSE - the torso's mass times the velocity the collision took out of it in
    /// one physics step, in N*s - not speed. Using the velocity the collision REMOVED, rather than the
    /// speed the torso arrived with, is what keeps a body sliding along the floor or clipping a corner
    /// from reading as a slam: it keeps most of its velocity, so its impulse stays near zero.
    ///
    /// There is no reference counterpart - the Construct build has no character impact event at all -
    /// so the default is not converted from anything. It was measured in Play Mode on 2026-09-21,
    /// against the TORSO, which is the only part the sensor watches.
    ///
    /// Two things that measurement showed, and that anyone retuning this has to know:
    ///
    ///   1. An ordinary fall never reaches here. RagdollUprightBalancer lands the body on its feet and
    ///      levers it upright, leaving the torso about 0.9 u clear of the ground; dropped from 1, 1.5,
    ///      2, 3, 6 and 12 u, the torso registered NOTHING even with the threshold at 0.01. The torso
    ///      only touches a tile when the body is limp, or is driven into the ground hard enough to
    ///      beat its own limbs there.
    ///   2. When it does touch, the impulse is wildly pose-dependent. Limp bodies slammed straight
    ///      down measured, by launch speed:
    ///
    ///        speed   10     15     18     22     26     30      40     u/s
    ///        peak    0    1.91     0    1.36   0.54   15.32   97.76   N*s
    ///
    ///      and a limp body merely dropped and settling measured 0.38 and 0.54. The zeros are falls
    ///      where the limbs caught the body first; the spread is which way it happened to be facing.
    ///      The same launch speed does not reproduce - 15 u/s reported 1.91 on one run and nothing on
    ///      the next.
    ///
    /// So the default separates a torso settling onto the ground from one actually driven into it.
    /// Tune against <see cref="CharacterImpactSensor.MaxImpactImpulse"/>, never against
    /// mass * approach speed: the solver does not take all of the velocity out in the step the contact
    /// first appears, so a real landing lands well below that product.
    /// </summary>
    [CreateAssetMenu(fileName = "SO_ImpactConfig", menuName = "Sandbox/Character Impact Config")]
    public class CharacterImpactConfig : ScriptableObject
    {
        [Header("Threshold (impulse, N*s = kg * u/s)")]
        [Tooltip("Smallest torso impulse that counts as an impact. Below this the torso is settling onto the ground, not being driven into it. Default 1.0 sits above a limp body settling (0.38-0.54) and below the softest real slam measured (1.36). This is the one number that decides how often a thud and a drop of blood appear.")]
        [Min(0f)] public float MinTorsoImpulse = 1f;

        [Header("Cooldown")]
        [Tooltip("Shortest gap (s) between two impacts from the same character. Holds off the torso bouncing or rolling on after it first lands - at 0.18 a body slammed down at 30-35 u/s still reports two or three times, so raise this to fold one violent throw into a single impact. Every subscriber inherits the gate, so none needs one of its own.")]
        [Min(0f)] public float CooldownSeconds = 0.18f;
    }
}
