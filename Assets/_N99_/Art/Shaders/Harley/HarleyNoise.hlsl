// Small noise and line helpers shared by Doctor Harley's electric shaders (Pulse, Trail, Column).
//
// Everything here is cheap, texture-free and deterministic. The noise is LINEAR between its lattice points, not smoothed:
// its iso-lines are straight runs with kinks, which is what lightning looks like. Callers re-roll it per integer tick of
// the wrapped clock (_FxTime), so a wrap shows no seam.
#ifndef HARLEY_NOISE_INCLUDED
#define HARLEY_NOISE_INCLUDED

static const float Tau = 6.2831853;

float Hash11(float value)
{
    return frac(sin(value * 12.9898) * 43758.5453);
}

float Hash21(float2 cell)
{
    cell = frac(cell * float2(123.34, 456.21));
    cell += dot(cell, cell + 45.32);
    return frac(cell.x * cell.y);
}

// 2D value noise, linear between the cells.
float KinkNoise(float2 position)
{
    float2 cell = floor(position);
    float2 local = frac(position);
    float bottom = lerp(Hash21(cell), Hash21(cell + float2(1.0, 0.0)), local.x);
    float top = lerp(Hash21(cell + float2(0.0, 1.0)), Hash21(cell + float2(1.0, 1.0)), local.x);
    return lerp(bottom, top, local.y);
}

// 1D value noise, linear between the cells: a jagged line when plotted.
float Kink1(float position)
{
    float cell = floor(position);
    return lerp(Hash11(cell), Hash11(cell + 1.0), frac(position));
}

// 1 on the line, 0 at halfWidth away, smooth between.
float Line(float distanceToLine, float halfWidth)
{
    float shape = saturate(1.0 - (distanceToLine / halfWidth));
    return shape * shape * (3.0 - (2.0 * shape));
}

#endif
