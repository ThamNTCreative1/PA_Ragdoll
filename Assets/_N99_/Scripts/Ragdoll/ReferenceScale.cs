namespace Sandbox.Ragdoll
{
    /// <summary>
    /// Converts the reference template's (99Night-Unity) figures into this project's scale, gathered in one
    /// place so every force / impulse copied from the reference uses the same rule instead of each call site
    /// estimating it on its own.
    ///
    /// The two scales differ in two ways:
    ///   • Sprites are imported at 100 px/unit instead of 50 → the same body is HALF the size in units.
    ///   • Mass: the reference enables useAutoMass (area × density 0.5), totaling ~1.89 kg on frame 4;
    ///     this project keeps that exact RATIO but normalizes the total to 7 kg (RagdollReferenceSync).
    ///
    /// The chosen convention (already used for GlideForce and DragController's throw): a force / impulse
    /// from the reference must produce the EXACT SAME acceleration / velocity measured in screen PIXELS.
    /// Pixel acceleration = (F / m) × px-per-unit, so F' = F × (m' / m) × (50 / 100) = F × <see cref="Force"/>.
    /// The same applies to impulses (equal Δv in pixels). Torque and angular gains (upright 30, ramp 6/s,
    /// hand aim 20/7/30, spawn torque ±1000, hand torque on turning into a zombie ±25000) are copied
    /// VERBATIM — angles have no pixel unit, and every measurement in the README was taken with those gains.
    ///
    /// Pixel distances are divided by 100 instead of 50: the zombie's 2500 px detection range = 25 units.
    ///
    /// Gravity must follow the same convention, otherwise every force converted correctly in pixel terms
    /// ends up half as strong RELATIVE TO WEIGHT: Physics2D.gravity of −10 u/s² here is 1000 px/s², double
    /// the reference's 500 px/s², and measurement (2026-09-13) showed the ±7.5 N head bite no longer tips the
    /// zombie over, so it never crawls toward the human the way the reference does. Since project-wide gravity
    /// is also used by bombs / weapons / bricks, the character carries its own <see cref="GravityScale"/> = 0.5
    /// on the six body parts (Rigidbody2D.gravityScale, written by RagdollConfig.GravityScale during Initialize):
    /// 500 px/s² exactly matches the reference. With that gravity, all three conversions line up: force × 1.85 =
    /// the same pixel acceleration, torque copied verbatim = the same angular acceleration
    /// (I' = m'L'² = 0.93 I), and the torso's gravity torque m g L (7 × 5 × L/2 = 17.5 L) matches the
    /// reference's (1.89 × 10 × L = 18.9 L) within 7% error, so the upright gain of 30 keeps the correct
    /// ratio against what it has to counteract.
    /// </summary>
    public static class ReferenceScale
    {
        /// <summary>Rigidbody2D.gravityScale for the six body parts: (50 / 100) × (10 / |Physics2D.gravity.y|)
        /// with gravity −10 = 0.5, so pixel gravity equals the reference's 500 px/s². Carried gear / weapons
        /// don't get this value (they belong to the weapon system and keep project-wide gravity).</summary>
        public const float GravityScale = 0.5f;

        /// <summary>Pixels per unit for this project.</summary>
        public const float PixelsPerUnit = 100f;
        /// <summary>Pixels per unit for the reference (SourceUnits.PixelsPerUnit).</summary>
        public const float ReferencePixelsPerUnit = 50f;
        /// <summary>Total mass of the six parts that RagdollReferenceSync normalizes to (kg).</summary>
        public const float TotalMass = 7f;
        /// <summary>The reference's total auto-mass on frame 4: 0.473 kg at 100 px/unit × 4
        /// (area is four times larger at 50 px/unit) = 1.89 kg. Measured from Base_Character's own collider.</summary>
        public const float ReferenceTotalMass = 1.892f;

        /// <summary>Multiply a reference FORCE (N) by this to get the equivalent force here: ≈ 1.85.</summary>
        public const float Force = (ReferencePixelsPerUnit / PixelsPerUnit) * (TotalMass / ReferenceTotalMass);
        /// <summary>Multiply a reference IMPULSE (N·s) by this: same factor as force (equal Δv in pixels).</summary>
        public const float Impulse = Force;
        /// <summary>Multiply a reference DISTANCE measured in pixels by this to get units here.</summary>
        public const float UnitsPerReferencePixel = 1f / PixelsPerUnit;
        /// <summary>Multiply a reference TORQUE applied to an object of the SAME MASS as in the reference
        /// (weapons: the reference multiplies recoil torque by the gun's real mass) by this to get the same
        /// angular acceleration: sprites here are half the size, so moment of inertia per kg is (50/100)² = ¼.
        /// Different from torque applied to a body part (copied verbatim): there, mass has already been
        /// normalized up 3.7x, which offsets nearly all of this ¼.</summary>
        public const float SameMassTorque = (ReferencePixelsPerUnit / PixelsPerUnit) * (ReferencePixelsPerUnit / PixelsPerUnit);

        /// <summary>Multiply a reference object's MASS by this (≈3.7) to keep the SAME proportion against a
        /// character's body weight here as it had against the reference's own body weight — e.g.
        /// DragController's proxy, which isn't a body part and so never received the body's own ×3.7
        /// normalization (<see cref="TotalMass"/> vs <see cref="ReferenceTotalMass"/>). Converting an object's
        /// mass by area alone (the ¼ from the 100-vs-50-px sprite scale, as <see cref="SameMassTorque"/> does
        /// for a torque) leaves it proportionally this much too light against a body that was deliberately
        /// inflated past its own natural area-scaled mass — under-powered exactly the way a too-light drag
        /// proxy barely moves the character it's supposed to be dragging.</summary>
        public const float MassRatio = TotalMass / ReferenceTotalMass;
    }
}
