// Doctor Harley's lightning column, drawn analytically on ONE world-aligned quad: the Ground Current's pillar (a short
// column of twisting strands standing on the floor) and the Sky Strike's beam (a tall column of heavy bolts with side
// branches, a flare at its foot and, above it, the storm vortex that builds during the warning).
//
// The column is a cylinder seen from a slight height. Its body is a soft glow with a lit edge and bands rising along it
// that curve like the floor's ellipses; strands are jagged lines that twist across it and are re-rolled every step;
// branches leave the column sideways and droop; the foot is a flare lying on the floor with rays on the floor's plane.
// The vortex is a tilted disc of spiral arcs turning about its centre.
//
// Per-instance values go through a MaterialPropertyBlock:
//   _Base      xy = the floor point the column stands on, z = its height, w = its radius, in units
//   _Reach     x = how much of the column is lit, 0..1, measured from its origin end; y = +1 the origin is the foot (the
//              pillar rises), -1 it is the top (the beam descends); z = body gain; w = foot flare gain
//   _Parts     x = strands drawn, 0..4; y = branch gain (0 = none); z = how far a branch reaches, units; w = how much of
//              the column's free end (the end away from its origin) fades out, as a share of its height (0 = a hard end)
//   _Vortex    x = the vortex centre's height above the foot, y = its radius, z = its gain (0 = none), w = its spin, radians
//   _Progress  fade, 0 fully lit, 1 gone (the column and flare; the vortex has its own gain)
//   _Intensity overall brightness, 0..2
//   _Squash    the floor's perspective squash, 0.24 by default
//   _Seed      any number that differs between Harleys
//   _FxTime    Time.time % 60; strands and branches are re-rolled per step of it, the bands and the vortex run on it with
//              rates that are whole numbers of cycles per 60 s, so the wrap shows no seam
//
// Premultiplied alpha, unlit. The 2D Renderer picks the Always pass, the other renderers UniversalForward.
Shader "Sandbox/Harley/Column"
{
    Properties
    {
        [HDR] _CoreColor ("Line colour", Color) = (0.88, 1.0, 1.0, 1.0)
        [HDR] _GlowColor ("Glow colour", Color) = (0.12, 0.5, 1.0, 1.0)
        [HDR] _VortexColor ("Vortex colour", Color) = (0.62, 0.4, 1.0, 1.0)
        _Intensity ("Intensity", Range(0, 2)) = 1
        _Progress ("Fade", Range(0, 1)) = 0
        _Base ("Floor point xy, height z, radius w", Vector) = (0, 0, 2, 0.4)
        _Reach ("Lit share, direction, body gain, flare gain", Vector) = (1, 1, 1, 1)
        _Parts ("Strands, branch gain, branch reach, free end fade", Vector) = (3, 0, 1, 0)
        _Vortex ("Height above foot, radius, gain, spin", Vector) = (0, 1, 0, 0)
        _Squash ("Floor squash", Range(0.05, 0.6)) = 0.24
        _Seed ("Seed", Float) = 0
        [HideInInspector] _FxTime ("Wrapped clock, seconds (0..60)", Float) = 0
    }

    SubShader
    {
        Tags { "Queue" = "Transparent" "RenderType" = "Transparent"  }

        Blend One OneMinusSrcAlpha
        Cull Off
        ZWrite Off

        HLSLINCLUDE
        #include "UnityCG.cginc"
        #include "Assets/_N99_/Art/Shaders/Harley/HarleyNoise.hlsl"

        CBUFFER_START(UnityPerMaterial)
            half4 _CoreColor;
            half4 _GlowColor;
            half4 _VortexColor;
            float _Intensity;
            float _Progress;
            float4 _Base;
            float4 _Reach;
            float4 _Parts;
            float4 _Vortex;
            float _Squash;
            float _Seed;
            float _FxTime;
        CBUFFER_END

        struct Attributes
        {
            float3 positionOS : POSITION;
        };

        struct Varyings
        {
            float4 positionCS : SV_POSITION;
            float2 positionWS : TEXCOORD0;
        };

        // Steps a second the strands and the branches are re-rolled.
        static const float TickRate = 24.0;
        static const int MaxStrands = 4;
        static const int BranchCount = 6;
        // The column's body: how wide its soft glow is as a share of the radius, how bright its lit edge, the bands.
        static const float BodyWidth = 0.85;
        static const float BodyGain = 0.55;
        static const float EdgeShare = 0.9;
        static const float EdgeGain = 0.3;
        static const float HazeWidth = 1.9;
        static const float HazeGain = 0.28;
        static const float CentreBandGain = 0.3;
        static const float BandsPerUnit = 3.5;
        static const float BandSpeed = 5.0;
        static const float BandGain = 0.22;
        // Strands: how far they wander as a share of the radius, their half widths, how they twist.
        static const float StrandSwing = 0.5;
        static const float StrandWavesPerUnit = 1.4;
        static const float StrandCoreBase = 0.018;
        static const float StrandCoreRadiusShare = 0.03;
        static const float StrandGlowWidths = 7.0;
        static const float SwayShare = 0.12;
        // Branches: half widths, how steeply they droop.
        static const float BranchCoreHalf = 0.026;
        static const float BranchGlowHalf = 0.12;
        // The foot's flare: how far it reaches as a share of the radius, and its rays.
        static const float FlareReach = 2.4;
        static const float FlareRays = 5.0;
        // The vortex: how flat its disc lies, how many arms, how tightly they wind, the colours' mix.
        static const float VortexSquash = 0.3;
        static const float VortexArms = 3.0;
        static const float VortexWind = 2.6;
        static const float VortexVerticalReach = 0.5;

        Varyings ColumnVertex(Attributes input)
        {
            Varyings output;
            output.positionCS = UnityObjectToClipPos(input.positionOS);
            output.positionWS = mul(unity_ObjectToWorld,float4(input.positionOS,1)).xy;
            return output;
        }

        // How lit the column is at <share> of its height from the foot: the lit part, with a bright leading tip.
        // Returns the lit weight in x and the tip's extra weight in y.
        float2 ReachAt(float share)
        {
            float fromOrigin = (_Reach.y > 0.0) ? share : (1.0 - share);
            float behindTip = _Reach.x - fromOrigin;
            float endFade = (_Parts.w > 0.0) ? smoothstep(1.0, 1.0 - _Parts.w, fromOrigin) : 1.0;
            float lit = smoothstep(-0.02, 0.03, behindTip) * step(0.0, fromOrigin) * step(fromOrigin, 1.0) * endFade;
            float tip = exp(-abs(behindTip) * 28.0) * step(0.001, _Reach.x) * step(_Reach.x, 0.999);
            return float2(lit, tip);
        }

        // A branch leaves the column sideways, droops and thins out. x = core, y = glow.
        float2 Branch(float2 rel, float index, float tick, float sway)
        {
            float startShare = 0.12 + (0.76 * Hash11((tick * 1.31) + (index * 7.7) + _Seed));
            float side = (Hash11((tick * 0.7) + (index * 3.1) + _Seed) > 0.5) ? 1.0 : -1.0;
            float startY = startShare * _Base.z;
            float reach = _Parts.z * (0.45 + (0.55 * Hash11((index * 5.3) + tick)));
            float slope = 0.12 + (0.5 * Hash11((index * 2.9) + (tick * 1.7)));
            float along = (rel.x - sway) * side;
            float jag = (Kink1((along * 5.0) + (index * 13.0) + (tick * 3.7)) - 0.5) * 0.35;
            float targetY = startY - (along * slope) + jag;
            // A branch is only there once the strike has come down (or up) as far as its root.
            float inside = step(0.0, along) * step(along, reach) * ReachAt(startShare).x;
            float taper = pow(saturate(1.0 - (along / reach)), 0.8);
            float distanceToBranch = abs(rel.y - targetY);
            float2 result;
            result.x = Line(distanceToBranch, BranchCoreHalf) * inside * taper;
            result.y = pow(saturate(1.0 - (distanceToBranch / BranchGlowHalf)), 2.0) * inside * taper;
            return result;
        }

        half4 ColumnFragment(Varyings input) : SV_Target
        {
            float2 rel = input.positionWS - _Base.xy;
            float radius = max(_Base.w, 0.05);
            float height = max(_Base.z, 0.1);
            float tick = floor(_FxTime * TickRate);
            float share = rel.y / height;

            float glow = 0.0;
            float core = 0.0;

            // ---- The column ----------------------------------------------------------------------------------------
            float2 reach = ReachAt(share);
            float sway = (Kink1((rel.y * 1.3) + (tick * 0.7) + _Seed) - 0.5) * 2.0 * radius * SwayShare;
            float dx = rel.x - sway;
            if ((reach.x + reach.y) > 0.001)
            {
                float bodyX = dx / (radius * BodyWidth);
                float profile = exp(-bodyX * bodyX * 2.2);
                float edge = Line(abs(abs(dx) - (radius * EdgeShare)), radius * 0.25) * EdgeGain;
                // Bands rise along the column and bow like the floor's ellipses: a front arc across the cylinder.
                float bow = _Squash * sqrt(max((radius * radius) - (dx * dx), 0.0));
                float bandPhase = ((rel.y + bow) * BandsPerUnit) - (_FxTime * BandSpeed);
                float band = pow(0.5 + (0.5 * sin(bandPhase * Tau)), 3.0) * BandGain;
                float body = (profile * (BodyGain + band) + (edge * profile)) * _Reach.z;
                // A wide, faint haze around the body and a white band down its middle make the column read as a shaft
                // of light, not just the strands in it.
                float hazeX = dx / (radius * HazeWidth);
                float haze = exp(-hazeX * hazeX * 1.5) * HazeGain * _Reach.z;
                glow += (body + haze) * reach.x;
                core += profile * profile * profile * CentreBandGain * _Reach.z * reach.x;
                glow += profile * reach.y * 0.9;
                core += profile * profile * reach.y * 0.5;

                // Strands: jagged lines twisting across the column.
                int strandCount = (int)round(_Parts.x);
                float strandHalf = StrandCoreBase + (radius * StrandCoreRadiusShare);
                [loop]
                for (int strand = 0; strand < MaxStrands; strand++)
                {
                    if (strand >= strandCount) break;

                    float lane = (strand - ((strandCount - 1) * 0.5)) * (radius * 0.5);
                    float phase = (Hash11((strand * 5.7) + _Seed) * 40.0) + (Hash11((tick * 0.71) + strand) * 17.0);
                    float wander = ((Kink1((rel.y * StrandWavesPerUnit) + phase) - 0.5) * 2.0) +
                                   ((Kink1((rel.y * StrandWavesPerUnit * 3.1) + phase + 9.0) - 0.5) * 0.7);
                    float strandX = sway + lane + (wander * radius * StrandSwing);
                    float strandDistance = abs(rel.x - strandX);
                    float strandBright = lerp(1.0, 0.7, Hash11(strand * 3.3));
                    core += Line(strandDistance, strandHalf) * strandBright * reach.x;
                    glow += pow(saturate(1.0 - (strandDistance / (strandHalf * StrandGlowWidths))), 2.0) * 0.5 * reach.x;
                }

                // Branches leave the column sideways.
                if (_Parts.y > 0.001)
                {
                    [loop]
                    for (int branch = 0; branch < BranchCount; branch++)
                    {
                        float2 arm = Branch(rel, branch, tick, sway);
                        core += arm.x * _Parts.y;
                        glow += arm.y * 0.6 * _Parts.y;
                    }
                }
            }

            // ---- The foot: a flare lying on the floor with rays on its plane ---------------------------------------
            if (_Reach.w > 0.001)
            {
                float2 plane = float2(rel.x, rel.y / _Squash);
                float footRadius = length(plane) / (radius * FlareReach);
                float rayAngle = atan2(plane.y, plane.x) * FlareRays;
                float rays = pow(saturate(cos(rayAngle + (Hash11(tick + _Seed) * Tau))), 30.0) * exp(-footRadius * 2.6);
                glow += exp(-footRadius * footRadius * 3.0) * 0.8 * _Reach.w;
                core += ((exp(-footRadius * footRadius * 40.0) * 1.3) + (rays * 0.5)) * _Reach.w;
            }

            float fade = pow(1.0 - saturate(_Progress), 1.5);
            glow *= fade;
            core *= fade;
            half3 colour = (_GlowColor.rgb * glow) + (_CoreColor.rgb * core);
            float alpha = saturate(max(glow * 0.55, core * 0.9));

            // ---- The storm vortex above the column ----------------------------------------------------------------
            if ((_Vortex.z > 0.001) && (abs(rel.y - _Vortex.x) < (_Vortex.y * VortexVerticalReach)))
            {
                float2 vortexRel = float2(rel.x, rel.y - _Vortex.x);
                float2 disc = float2(vortexRel.x, vortexRel.y / VortexSquash) / _Vortex.y;
                float discRadius = length(disc);
                float spiral = atan2(disc.y, disc.x) + (VortexWind * discRadius) - _Vortex.w;
                float arm = pow(0.5 + (0.5 * cos(spiral * VortexArms)), 5.0);
                float breakUp = smoothstep(0.3, 0.7, KinkNoise(float2(spiral * 1.6, discRadius * 5.0) + (_Seed * 3.0)));
                float envelope = smoothstep(1.05, 0.88, discRadius) * smoothstep(0.06, 0.3, discRadius);
                float swirl = (arm * breakUp * envelope) + (Line(abs(discRadius - 1.0), 0.07) * 0.45) + (Line(abs(discRadius - 0.62), 0.05) * 0.25);
                float hub = exp(-discRadius * discRadius * 7.0) * 0.7;
                float vortex = (swirl + hub) * _Vortex.z;
                half3 vortexColour = lerp(_VortexColor.rgb, _CoreColor.rgb, saturate((hub * 0.55) + (arm * 0.05)));
                colour += vortexColour * vortex;
                alpha = max(alpha, saturate(vortex * 0.7));
            }

            return half4(colour * _Intensity, alpha * saturate(_Intensity));
        }
        ENDHLSL

        Pass
        {
            Tags { "LightMode" = "Always" }

            HLSLPROGRAM
            #pragma vertex ColumnVertex
            #pragma fragment ColumnFragment
            ENDHLSL
        }

        Pass
        {
            Tags { "LightMode" = "UniversalForward" }

            HLSLPROGRAM
            #pragma vertex ColumnVertex
            #pragma fragment ColumnFragment
            ENDHLSL
        }
    }
}
