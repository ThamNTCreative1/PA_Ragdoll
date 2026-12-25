// Doctor Harley's tether glows: the pulsing orb at his hand, the flare on the victim's torso and the star a snapped
// tether leaves. All of them are quads of ONE dynamic mesh (HarleyTetherBeam rewrites its vertices every frame), so the
// three cost a single draw.
//
// Each quad carries its kind and brightness in the second UV set: x = kind, y = brightness.
//   kind 0  orb    a soft round glow with a hot white core
//   kind 1  flare  a hot core with a four-point cross, for the victim end where the strands land
//   kind 2  star   a thin eight-ray starburst in the spark colour, for a snap
// The first UV set runs -1..1 across the quad, so the quad's size is just its geometry.
//
// Colours are material properties (the same for every Harley); brightness is per quad, so no MaterialPropertyBlock is
// needed. Additive and unlit. The 2D Renderer picks the Always pass, the other renderers UniversalForward.
Shader "Sandbox/Harley/Glow"
{
    Properties
    {
        [HDR] _CoreColor ("Core colour", Color) = (0.95, 1.0, 1.0, 1.0)
        [HDR] _GlowColor ("Glow colour", Color) = (0.12, 0.5, 1.0, 1.0)
        [HDR] _SparkColor ("Star colour", Color) = (1.0, 0.82, 0.5, 1.0)
    }

    SubShader
    {
        Tags { "Queue" = "Transparent" "RenderType" = "Transparent"  }

        Blend One One
        Cull Off
        ZWrite Off

        HLSLINCLUDE
        #include "UnityCG.cginc"

        CBUFFER_START(UnityPerMaterial)
            half4 _CoreColor;
            half4 _GlowColor;
            half4 _SparkColor;
        CBUFFER_END

        struct Attributes
        {
            float3 positionOS : POSITION;
            float2 uv : TEXCOORD0;
            float2 kind : TEXCOORD1;
        };

        struct Varyings
        {
            float4 positionCS : SV_POSITION;
            float2 uv : TEXCOORD0;
            float2 kind : TEXCOORD1;
        };

        static const float OrbCoreSharpness = 22.0;
        static const float OrbHaloSharpness = 4.5;
        static const float FlareCrossLength = 5.0;
        static const float FlareCrossThickness = 38.0;
        static const float StarRays = 4.0;
        static const float StarSharpness = 40.0;

        Varyings GlowVertex(Attributes input)
        {
            Varyings output;
            output.positionCS = UnityObjectToClipPos(input.positionOS);
            output.uv = input.uv;
            output.kind = input.kind;
            return output;
        }

        half4 GlowFragment(Varyings input) : SV_Target
        {
            float2 offset = input.uv;
            float distanceSq = dot(offset, offset);
            clip(1.0 - distanceSq);

            float fade = saturate(1.0 - distanceSq);
            float core = exp(-distanceSq * OrbCoreSharpness);
            float halo = exp(-distanceSq * OrbHaloSharpness) * fade;
            half3 colour = (_GlowColor.rgb * halo) + (_CoreColor.rgb * core);

            // Flare: a cross through the core, thin across and long along each arm, fading toward the quad's edge.
            float crossShape = (exp(-abs(offset.x) * FlareCrossThickness) * exp(-abs(offset.y) * FlareCrossLength)) +
                               (exp(-abs(offset.y) * FlareCrossThickness) * exp(-abs(offset.x) * FlareCrossLength));
            half3 flare = _CoreColor.rgb * crossShape * fade;

            // Star: eight thin rays that die out with the distance, in the warm spark colour.
            float angle = atan2(offset.y, offset.x);
            float rays = pow(saturate(abs(cos(angle * StarRays))), StarSharpness);
            half3 star = (_SparkColor.rgb * rays * saturate(1.0 - (sqrt(distanceSq) * 1.1)) * 1.6) + (_CoreColor.rgb * core * 0.8);

            float isFlare = step(0.5, input.kind.x) * step(input.kind.x, 1.5);
            float isStar = step(1.5, input.kind.x);
            half3 result = lerp(colour, colour + flare, isFlare);
            result = lerp(result, star, isStar);
            return half4(result * input.kind.y, 1.0);
        }
        ENDHLSL

        Pass
        {
            Tags { "LightMode" = "Always" }

            HLSLPROGRAM
            #pragma vertex GlowVertex
            #pragma fragment GlowFragment
            ENDHLSL
        }

        Pass
        {
            Tags { "LightMode" = "UniversalForward" }

            HLSLPROGRAM
            #pragma vertex GlowVertex
            #pragma fragment GlowFragment
            ENDHLSL
        }
    }
}
