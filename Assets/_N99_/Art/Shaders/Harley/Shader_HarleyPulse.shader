// Doctor Harley's floor ring and charge shell, drawn on ONE quad per half. Used by the Pulse (ring plus shell) and, with
// the shell switched off, by every floor effect of the Ground Current and the Sky Strike (slam ring, pillar base, warning
// zone, ring wave, scorch).
//
// The look is 3D, seen from a slight height: a ring lying on the floor as a perspective ellipse (squashed by _Squash),
// and a sphere around the chest. Both are evaluated analytically per pixel, no meshes and no textures:
//   Floor ring   a rim (hot core plus glow), a short glowing cylinder wall rising from the rim and fading upward,
//                a soft decal glow inside the ring and cracks radiating on the floor.
//   Floor spot   a second, independent ellipse on the floor, centred on the same point: a lit fill (the warning zone,
//                the pillar's base) and/or a dark scorch with black cracks. An optional inner ring closes on the centre.
//   Charge shell the sphere's outline circle, the equator (tilted like the floor) and two meridians that turn about the
//                vertical axis, a faint rim-lit skin and crackling lightning on the surface.
//
// The two halves must sort apart, so the effect is two renderers with this one material and one value of _Half:
//   _Half = 0  the FAR half: everything behind the centre line, the floor decal, the spot and the cracks. It sorts behind
//              every character (so behind Harley and behind his victims). Dim.
//   _Half = 1  the NEAR half: everything in front of the centre line. It sorts in front of every character. Bright.
// Both renderers cover the same rectangle and are fed the same values, so the halves meet exactly at the diameter.
//
// Per-instance values go through a MaterialPropertyBlock, never a material copy:
//   _Centre      xy = the floor point (where the ring is centred), z = the chest's height above that point (where the
//                sphere is centred), w = the current radius of the ring and the sphere, in units
//   _Progress    life of the ring: it fades as it rises (the ring also fades while it expands)
//   _Half        0 far, 1 near
//   _Intensity   overall brightness, 0..2
//   _Squash      the floor's perspective squash (the ellipse's height over its width), 0.24 by default
//   _Spin        the meridians' azimuth, radians; any increase turns them about the vertical axis
//   _Seed        any number that differs between Harleys (crack layout)
//   _WallHeight  the ring's wall height, units
//   _ShellGain   0 hides the sphere (the floor effects), 1 shows it (the Pulse)
//   _DecalGain   scales the soft glow just inside the rim
//   _CrackGain   scales the bright cracks the ring leaves behind it as it spreads
//   _Spot        x = the spot's radius, y = its lit gain, z = its scorch gain, w = the inner ring's radius as a share of
//                the ring's radius (0 = no inner ring). The spot ignores _Progress: its gains are the fade.
//   _FxTime      Time.time % 60, replaces _Time.y whose precision runs out after about half an hour. Everything driven
//                by it is a fresh random value per step, so the wrap shows no seam.
//
// Premultiplied alpha, unlit. The scorch darkens by raising alpha without adding colour. The 2D Renderer picks the
// Always pass, the other renderers UniversalForward.
Shader "Sandbox/Harley/Pulse"
{
    Properties
    {
        [HDR] _CoreColor ("Line colour", Color) = (0.88, 1.0, 1.0, 1.0)
        [HDR] _GlowColor ("Glow colour", Color) = (0.12, 0.5, 1.0, 1.0)
        _Intensity ("Intensity", Range(0, 2)) = 1
        _Progress ("Life", Range(0, 1)) = 0
        _Half ("0 = far half, 1 = near half", Range(0, 1)) = 0
        _Centre ("Floor point xy, chest height z, radius w", Vector) = (0, 0, 1.3, 1)
        _Squash ("Floor squash", Range(0.05, 0.6)) = 0.24
        _Spin ("Meridian azimuth, radians", Float) = 0
        _Seed ("Seed", Float) = 0
        _WallHeight ("Wall height, units", Range(0, 2)) = 0.6
        _ShellGain ("Shell gain (0 = floor effect only)", Range(0, 1)) = 1
        _DecalGain ("Decal gain", Range(0, 3)) = 1
        _CrackGain ("Crack gain", Range(0, 2)) = 1
        _Spot ("Spot radius, lit gain, scorch gain, inner ring share", Vector) = (0, 0, 0, 0)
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
            float _Intensity;
            float _Progress;
            float _Half;
            float4 _Centre;
            float _Squash;
            float _Spin;
            float _Seed;
            float _WallHeight;
            float _ShellGain;
            float _DecalGain;
            float _CrackGain;
            float4 _Spot;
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

        // How bright the far half is next to the near half, and the inside of the shell next to its front.
        static const float FarDim = 0.3;
        static const float BackDim = 0.6;
        // The band, in units, over which the two halves hand over at the horizontal diameter.
        static const float SeamBand = 0.05;
        // Fade shapes: the ring and the wall fade slowly, the shell quickly, the cracks last longest.
        static const float RingFadePower = 1.3;
        static const float ShellFadePower = 2.0;
        // Rim: the bright core's width and the glow's reach, in units on screen.
        static const float RimCoreWidth = 0.045;
        static const float RimGlowWidth = 0.3;
        // The rim keeps at least this share of its width where the squash flattens it (front and back of the ring).
        static const float RimMinShare = 0.45;
        static const float WallGrowRadius = 1.2;
        static const float WallPower = 1.6;
        static const float WallGain = 0.7;
        // Floor decal: how far in from the rim it reaches, as a share of the radius, and how bright it is.
        static const float DecalReach = 0.5;
        static const float DecalGain = 0.32;
        // Cracks: spokes around the ring, how far from the centre they start, how wide they are, in units.
        static const float CrackSpokes = 14.0;
        static const float CrackStart = 0.3;
        static const float CrackWidth = 0.03;
        static const float CrackGain = 1.1;
        // Vertical streaks in the wall: columns per unit, and how many times a second they change.
        static const float StreakColumns = 9.0;
        static const float StreakRate = 20.0;
        // Spot: the scorch's cracks spread this far past its radius, its edge is ragged by this much, and it
        // darkens at most this opaque. The inner ring is drawn this much thinner than the rim.
        static const float ScorchReach = 1.5;
        static const float ScorchRagged = 0.35;
        static const float ScorchOpacity = 0.6;
        static const float ScorchCrackOpacity = 0.85;
        static const float InnerRingGain = 0.9;
        static const float SpotLitFill = 0.6;
        // Shell: the line's half width as a length on screen, the skin's brightness, the lightning.
        static const float ShellLineWidth = 0.03;
        static const float ShellLineGain = 1.5;
        static const float ShellSkinGain = 0.22;
        static const float ShellSkinPower = 2.5;
        static const float LightningScale = 3.2;
        static const float LightningRate = 14.0;
        static const float LightningSharpness = 30.0;
        static const float LightningGain = 1.2;

        Varyings PulseVertex(Attributes input)
        {
            Varyings output;
            output.positionCS = UnityObjectToClipPos(input.positionOS);
            output.positionWS = mul(unity_ObjectToWorld,float4(input.positionOS,1)).xy;
            return output;
        }

        // A rim of the given radius, measured on screen: the squash thins it at the front and back, but not below
        // RimMinShare. Returns the glow (x) and the hot core (y).
        float2 RimTerms(float2 plane, float planeRadius, float ringRadius)
        {
            float radialScale = length(float2(plane.x, plane.y * _Squash)) / max(planeRadius, 0.0001);
            float onScreen = abs(planeRadius - ringRadius) * max(radialScale, RimMinShare);
            float core = saturate(1.0 - (onScreen / RimCoreWidth));
            float glow = pow(saturate(1.0 - (onScreen / RimGlowWidth)), 2.0);
            return float2(glow, core);
        }

        // Cracks: spokes with a kink each, each its own length (up to <spread>). Their width is measured on the floor, so
        // the squash flattens them like everything else on it. 0..1, no fade applied.
        float CrackMask(float2 plane, float planeRadius, float spread)
        {
            // The spoke at +-pi is one spoke seen from both sides of the atan2 seam: its id wraps into 0..CrackSpokes-1
            // and the angle difference wraps into -pi..pi, so it is not cut in two.
            float angle = atan2(plane.y, plane.x);
            float spokeId = floor((angle / Tau * CrackSpokes) + 0.5);
            float spokeSlot = spokeId - (floor(spokeId / CrackSpokes) * CrackSpokes);
            float spokeAngle = ((spokeSlot / CrackSpokes) * Tau) + ((Hash11(spokeSlot + _Seed) - 0.5) * 0.35);
            float kink = (sin((planeRadius * 9.0) + (spokeSlot * 3.1)) * 0.06) + (sin((planeRadius * 23.0) + spokeSlot) * 0.03);
            float angleGap = angle - spokeAngle + kink;
            angleGap -= round(angleGap / Tau) * Tau;
            float lateral = abs(angleGap) * planeRadius;
            float spokeLength = spread * (0.55 + (0.45 * Hash11((spokeSlot * 1.7) + _Seed)));
            float width = CrackWidth * lerp(1.6, 0.6, saturate(planeRadius / max(spread, 0.0001)));
            return saturate(1.0 - (lateral / width)) * step(CrackStart, planeRadius) * step(planeRadius, spokeLength);
        }

        // The rim, the wall, the inner ring, and (far half only) the decal, the spot and the cracks, for the pixel at
        // <rel> from the floor point. Returns the glow (x), the hot core (y) and the scorch's darkness (z) it adds.
        float3 FloorRing(float2 rel, float radius, bool isNear, float life, float tick)
        {
            float squash = _Squash;
            float2 plane = float2(rel.x, rel.y / squash);
            float planeRadius = length(plane);
            float farShare = smoothstep(-SeamBand, SeamBand, rel.y);
            float sideWeight = isNear ? (1.0 - farShare) : (farShare * FarDim);
            float ringFade = pow(1.0 - life, RingFadePower);

            float2 rim = RimTerms(plane, planeRadius, radius);

            // Wall: a cylinder standing on the rim, so in a column it rises from the rim's height there.
            float columnShare = abs(rel.x) / radius;
            float rimHeight = (isNear ? -1.0 : 1.0) * squash * radius * sqrt(saturate(1.0 - (columnShare * columnShare)));
            float wallHeight = _WallHeight * smoothstep(0.0, WallGrowRadius, radius);
            float climb = (rel.y - rimHeight) / max(wallHeight, 0.0001);
            float wall = step(columnShare, 0.999) * step(0.0, climb) * pow(saturate(1.0 - climb), WallPower);
            float edgeOn = 0.6 + (0.8 * columnShare * columnShare);
            float streak = 0.55 + (0.45 * Hash11((floor(rel.x * StreakColumns) * 3.1) + (tick * 13.7) + (_Seed * 7.3)));
            wall *= edgeOn * streak * WallGain;

            float glow = (rim.x * 0.8 * sideWeight) + (wall * sideWeight);
            float core = rim.y * sideWeight;
            glow *= ringFade;
            core *= ringFade;

            // Inner ring: closes on the centre. It carries no fade of its own; its share is the countdown.
            if (_Spot.w > 0.001)
            {
                float2 inner = RimTerms(plane, planeRadius, radius * _Spot.w);
                glow += inner.x * 0.5 * sideWeight;
                core += inner.y * InnerRingGain * sideWeight;
            }

            float dark = 0.0;
            if (!isNear)
            {
                // Decal: a soft glow inside the ring, brightest just inside the rim, lying on the floor.
                float insideShare = saturate(1.0 - ((radius - planeRadius) / (radius * DecalReach)));
                float decal = step(planeRadius, radius) * insideShare * insideShare * DecalGain * _DecalGain;
                glow += decal * ringFade;

                core += CrackMask(plane, planeRadius, radius) * CrackGain * _CrackGain * (1.0 - (life * life));

                if (_Spot.x > 0.001)
                {
                    // Lit fill, brightest at the middle, with a soft edge.
                    float spotShare = planeRadius / _Spot.x;
                    float lit = (1.0 - smoothstep(0.8, 1.0, spotShare)) * (SpotLitFill + ((1.0 - SpotLitFill) * (1.0 - saturate(spotShare))));
                    glow += lit * _Spot.y;

                    // Scorch: a ragged dark ellipse with black cracks that reach past it.
                    float ragged = 1.0 - ScorchRagged + (ScorchRagged * 2.0 * KinkNoise((plane * 1.7) + (_Seed * 5.0)));
                    float scorch = 1.0 - smoothstep(0.5, 1.0, spotShare / ragged);
                    float scorchCracks = CrackMask(plane, planeRadius, _Spot.x * ScorchReach);
                    dark = max(scorch * ScorchOpacity, scorchCracks * ScorchCrackOpacity) * _Spot.z;
                }
            }

            return float3(glow, core, dark);
        }

        half4 PulseFragment(Varyings input) : SV_Target
        {
            float radius = max(_Centre.w, 0.02);
            float2 rel = input.positionWS - _Centre.xy;
            bool isNear = _Half > 0.5;
            float life = saturate(_Progress);
            float tick = floor(_FxTime * StreakRate);
            // The pixel's size in the shell's unit coordinates, taken before any branch so the derivative is defined.
            float2 shellXY = float2(rel.x, rel.y - _Centre.z) / radius;
            float pixel = length(fwidth(shellXY));

            float glow = 0.0;
            float core = 0.0;
            float dark = 0.0;

            // ---- Floor ring and spot --------------------------------------------------------------------------------
            float reach = max(radius, _Spot.x * ScorchReach);
            if ((abs(rel.x) < (reach + 0.5)) && (abs(rel.y) < ((_Squash * reach) + _WallHeight + 0.5)))
            {
                float3 ring = FloorRing(rel, radius, isNear, life, tick);
                glow += ring.x;
                core += ring.y;
                dark = ring.z;
            }

            // ---- Charge shell --------------------------------------------------------------------------------------
            float shellRadiusSq = dot(shellXY, shellXY);
            if ((_ShellGain > 0.001) && (shellRadiusSq < 1.1))
            {
                float shellFade = pow(1.0 - life, ShellFadePower) * _ShellGain;
                float squash = _Squash;
                float tilt = sqrt(1.0 - (squash * squash));
                float depth = sqrt(saturate(1.0 - shellRadiusSq));
                float lineHalf = min(ShellLineWidth / radius, 0.25);
                float sinSpin = sin(_Spin);
                float cosSpin = cos(_Spin);
                float3 meridianA = float3(-sinSpin, 0.0, cosSpin);
                float3 meridianB = float3(-cosSpin, 0.0, -sinSpin);
                float shellLine = 0.0;
                float shellSkin = 0.0;

                // The two surface points under this pixel: the one facing the camera (depth > 0) and the one behind it.
                // A point belongs to this draw when it is in front of (near) or behind (far) the equator's plane.
                [unroll]
                for (int side = 0; side < 2; side++)
                {
                    float towardCamera = (side == 0) ? depth : -depth;
                    float3 surface = float3(shellXY.x, (shellXY.y * tilt) + (towardCamera * squash), (-shellXY.y * squash) + (towardCamera * tilt));
                    bool isNearPoint = surface.z > 0.0;
                    if (isNearPoint == isNear)
                    {
                        float weight = (isNear ? 1.0 : FarDim) * ((side == 0) ? 1.0 : BackDim);
                        float nearest = min(abs(surface.y), min(abs(dot(surface, meridianA)), abs(dot(surface, meridianB))));
                        float width = max(lineHalf, pixel / max(depth, 0.2));
                        shellLine += Line(nearest, width) * weight;
                        shellSkin += pow(1.0 - depth, ShellSkinPower) * weight;
                    }
                }

                // The outline circle: its lower half is in front of the centre line, its upper half behind it.
                float outlineFarShare = smoothstep(-SeamBand, SeamBand, shellXY.y * radius);
                float outlineWeight = isNear ? (1.0 - outlineFarShare) : (outlineFarShare * FarDim);
                shellLine += Line(abs(sqrt(shellRadiusSq) - 1.0), max(lineHalf, pixel * 1.2)) * outlineWeight;

                // Lightning on the surface: iso-lines of a noise that is re-rolled every step.
                float step20 = floor(_FxTime * LightningRate);
                float2 jump = float2(Hash11(step20 + (_Seed * 3.1)), Hash11((step20 * 1.7) + 9.0)) * 41.0;
                float lightning = (KinkNoise((shellXY * LightningScale) + jump) * 0.75) +
                                  (KinkNoise((shellXY * LightningScale * 2.3) + jump.yx) * 0.25);
                float bolt = pow(saturate(1.0 - (abs(lightning - 0.5) * LightningSharpness)), 3.0);
                bolt *= smoothstep(1.0, 0.8, sqrt(shellRadiusSq)) * (isNear ? 1.0 : FarDim) * LightningGain;

                glow += shellSkin * ShellSkinGain * shellFade;
                core += ((shellLine * ShellLineGain) + bolt) * shellFade;
            }

            half3 colour = (_GlowColor.rgb * glow) + (_CoreColor.rgb * core);
            float alpha = saturate(max(max(glow * 0.6, core * 0.9), dark));
            return half4(colour * _Intensity, alpha * saturate(_Intensity));
        }
        ENDHLSL

        Pass
        {
            Tags { "LightMode" = "Always" }

            HLSLPROGRAM
            #pragma vertex PulseVertex
            #pragma fragment PulseFragment
            ENDHLSL
        }

        Pass
        {
            Tags { "LightMode" = "UniversalForward" }

            HLSLPROGRAM
            #pragma vertex PulseVertex
            #pragma fragment PulseFragment
            ENDHLSL
        }
    }
}
