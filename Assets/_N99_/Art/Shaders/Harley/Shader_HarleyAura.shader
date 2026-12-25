// Doctor Harley's wind-up aura: a glow that hugs the robot's silhouette, drawn on ONE quad behind the body.
//
// The silhouette is a union of capsules, one per body or coat sprite, that HarleyAuraShape refreshes every frame from
// the live rig (so it follows a crouch, a lean, a swung arm and a flapping coat, and skips a limb that has been
// shot off). The fragment takes the distance to the nearest capsule and draws, from that distance:
//   - a halo that fades out from the silhouette,
//   - a thin bright rim on the silhouette with crawling electric flecks along it,
//   - a faint fill under the body, so the glow shows through the gaps of the coat.
// One draw, no sprite copies. Cost is the quad's area times the capsule count, and the quad is cut to the rig's
// bounds by HarleyAuraShape, so it is only paid while the aura is up.
//
// Per-instance values go through a MaterialPropertyBlock:
//   _Intensity   overall brightness, 0..2
//   _Progress    how far the wind-up has come, 0..1: the halo widens and the rim grows hotter as it rises
//   _Seed        any number that differs between Harleys
//   _FxTime      Time.time % 60, set by HarleyAuraShape; replaces _Time.y, whose precision runs out after about
//                half an hour. The noise repeats every 60 s, so the wrap shows no seam.
//   _SegAB       float4[32], world-space capsule ends: (ax, ay, bx, by)
//   _SegRadius   float[32], each capsule's radius in world units
//   _SegCount    how many of the 32 are valid
//
// Premultiplied alpha, unlit. The 2D Renderer picks the Always pass, the other renderers UniversalForward.
Shader "Sandbox/Harley/Aura"
{
    Properties
    {
        [HDR] _CoreColor ("Rim colour", Color) = (0.88, 1.0, 1.0, 1.0)
        [HDR] _GlowColor ("Halo colour", Color) = (0.12, 0.5, 1.0, 1.0)
        _Intensity ("Intensity", Range(0, 2)) = 1
        _Progress ("Wind-up progress", Range(0, 1)) = 1
        _Seed ("Seed", Float) = 0
        _HaloWidth ("Halo width, units", Range(0.02, 0.6)) = 0.16
        _RimWidth ("Rim width, units", Range(0.005, 0.1)) = 0.03
        _InnerFill ("Fill under the body", Range(0, 1)) = 0.15
        _PixelSize ("Pixel snap, units (0 = off)", Range(0, 0.1)) = 0.02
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

        #define MAX_SEGMENTS 32

        CBUFFER_START(UnityPerMaterial)
            half4 _CoreColor;
            half4 _GlowColor;
            float _Intensity;
            float _Progress;
            float _Seed;
            float _HaloWidth;
            float _RimWidth;
            float _InnerFill;
            float _PixelSize;
            float _FxTime;
            float _SegCount;
            float4 _SegAB[MAX_SEGMENTS];
            float _SegRadius[MAX_SEGMENTS];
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

        // The halo is this much narrower when the wind-up has only begun.
        static const float HaloStartShare = 0.45;
        // Size of the crawling flecks, in cells per unit, and how fast they move.
        static const float CrawlScale = 14.0;
        static const float CrawlSpeed = 7.0;
        static const float FleckScale = 26.0;
        static const float FleckSpeed = 20.0;
        static const float FleckThreshold = 0.92;
        // The halo's ragged edge: noise cells per unit, drift speed, and how far the edge swings (share of the width).
        static const float JagScale = 9.0;
        static const float JagSpeed = 5.0;
        static const float JagMin = 0.5;
        static const float JagMax = 1.5;
        // How bright the rim stays between the crawling bright arcs.
        static const float RimBase = 0.25;

        // Cells repeat every NoisePeriod, so the noise wraps seamlessly when the clock does. Every speed below is a whole
        // number, so over the 60 s clock each noise offset moves by a whole number of periods.
        static const float NoisePeriod = 60.0;

        float2 WrapCell(float2 cell)
        {
            return cell - (NoisePeriod * floor(cell / NoisePeriod));
        }

        float Hash21(float2 cell)
        {
            cell = frac(cell * float2(123.34, 456.21));
            cell += dot(cell, cell + 45.32);
            return frac(cell.x * cell.y);
        }

        float ValueNoise(float2 position)
        {
            float2 cell = floor(position);
            float2 local = frac(position);
            local = local * local * (3.0 - (2.0 * local));
            float bottom = lerp(Hash21(WrapCell(cell)), Hash21(WrapCell(cell + float2(1.0, 0.0))), local.x);
            float top = lerp(Hash21(WrapCell(cell + float2(0.0, 1.0))), Hash21(WrapCell(cell + float2(1.0, 1.0))), local.x);
            return lerp(bottom, top, local.y);
        }

        // Signed distance to the nearest capsule: negative inside the silhouette.
        float SilhouetteDistance(float2 position)
        {
            float nearest = 100.0;
            int count = min((int)_SegCount, MAX_SEGMENTS);
            [loop]
            for (int index = 0; index < count; index++)
            {
                float4 ends = _SegAB[index];
                float2 toPoint = position - ends.xy;
                float2 along = ends.zw - ends.xy;
                float share = saturate(dot(toPoint, along) / max(dot(along, along), 1e-5));
                float distanceToAxis = length(toPoint - (along * share));
                nearest = min(nearest, distanceToAxis - _SegRadius[index]);
            }
            return nearest;
        }

        Varyings AuraVertex(Attributes input)
        {
            Varyings output;
            output.positionCS = UnityObjectToClipPos(input.positionOS);
            output.positionWS = mul(unity_ObjectToWorld,float4(input.positionOS,1)).xy;
            return output;
        }

        half4 AuraFragment(Varyings input) : SV_Target
        {
            float2 position = input.positionWS;
            if (_PixelSize > 0.0001)
            {
                position = (floor(position / _PixelSize) + 0.5) * _PixelSize;
            }

            float signedDistance = SilhouetteDistance(position);
            float progress = saturate(_Progress);
            float haloWidth = _HaloWidth * lerp(HaloStartShare, 1.0, progress);
            float outside = max(signedDistance, 0.0);
            float time = _FxTime;

            // The halo's edge is ragged and shifts, so the glow reads as crackling rather than as a smooth outline.
            float jag = ValueNoise((position * JagScale) + float2(_Seed * 7.0, time * JagSpeed));
            float reach = haloWidth * lerp(JagMin, JagMax, jag);
            clip(reach - outside);

            float halo = saturate(1.0 - (outside / reach));
            halo *= halo;
            float inner = (signedDistance < 0.0) ? (_InnerFill * saturate(1.0 + (signedDistance / 0.12))) : 0.0;

            float crawl = ValueNoise((position * CrawlScale) + float2((time * CrawlSpeed) + (_Seed * 31.0), -time * 3.0));
            float arc = smoothstep(0.45, 0.8, crawl);
            float rim = saturate(1.0 - (abs(signedDistance) / _RimWidth));
            rim *= lerp(RimBase, 1.0, arc) * (0.6 + (0.4 * progress));

            float fleckNoise = ValueNoise((position * FleckScale) + float2(time * FleckSpeed, _Seed * 17.0));
            float fleck = step(FleckThreshold, fleckNoise) * halo * progress;

            half3 colour = (_GlowColor.rgb * ((halo * 0.9) + inner)) + (_CoreColor.rgb * ((rim * 1.6) + (fleck * 1.5)));
            float alpha = saturate((max(halo * 0.75, rim) + (inner * 0.8) + fleck) * _Intensity);
            return half4(colour * _Intensity, alpha);
        }
        ENDHLSL

        Pass
        {
            Tags { "LightMode" = "Always" }

            HLSLPROGRAM
            #pragma vertex AuraVertex
            #pragma fragment AuraFragment
            ENDHLSL
        }

        Pass
        {
            Tags { "LightMode" = "UniversalForward" }

            HLSLPROGRAM
            #pragma vertex AuraVertex
            #pragma fragment AuraFragment
            ENDHLSL
        }
    }
}
