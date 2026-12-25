// Doctor Harley's lightning line. Drawn on a LineRenderer (the chain's bolts, the static zap, the ambient battery
// arcs) and on the hand's TrailRenderer (the release smear). The line's UV is stretched: u runs along the whole line,
// v across it, so one pass draws a hot core, a blue glow around it and a head that runs out along the line.
//
// Per-instance values go through a MaterialPropertyBlock, never a material copy:
//   _Intensity  overall brightness, 0 hides the bolt (the driver fades a bolt by lowering it)
//   _Progress   how far along the line the bolt has been drawn, 0..1 (the head runs out to 1)
//   _Seed       any number that differs between bolts, so two bolts do not flicker in step
//   _FxTime     Time.time % 60, set by the driver; replaces _Time.y, whose precision runs out after about half an
//               hour. The flicker is a fresh random value every step, so the wrap shows no seam. Left unset, a bolt's
//               flicker holds still (the smear sets _FlickerDepth to 0 and never needs it).
//
// Additive and unlit. The 2D Renderer picks the Always pass, the other renderers the UniversalForward one.
Shader "Sandbox/Harley/Bolt"
{
    Properties
    {
        [HDR] _CoreColor ("Core colour", Color) = (0.88, 1.0, 1.0, 1.0)
        [HDR] _GlowColor ("Glow colour", Color) = (0.12, 0.5, 1.0, 1.0)
        _Intensity ("Intensity", Range(0, 4)) = 1
        _Progress ("Drawn share of the line", Range(0, 1)) = 1
        _Seed ("Flicker seed", Float) = 0
        _CoreWidth ("Core width, share of the line's width", Range(0.02, 0.6)) = 0.16
        _GlowPower ("Glow falloff", Range(0.5, 6)) = 2.2
        _FlickerDepth ("Flicker depth", Range(0, 1)) = 0.35
        [HideInInspector] _FxTime ("Wrapped clock, seconds (0..60)", Float) = 0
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
            float _Intensity;
            float _Progress;
            float _Seed;
            float _CoreWidth;
            float _GlowPower;
            float _FlickerDepth;
            float _FxTime;
        CBUFFER_END

        struct Attributes
        {
            float3 positionOS : POSITION;
            half4 color : COLOR;
            float2 uv : TEXCOORD0;
        };

        struct Varyings
        {
            float4 positionCS : SV_POSITION;
            half4 color : COLOR;
            float2 uv : TEXCOORD0;
        };

        // The share of the line the head has passed is drawn at once; the front edge is a short ramp.
        static const float HeadRamp = 30.0;
        // How far behind the head the flare reaches, and how much it adds.
        static const float FlareReach = 0.1;
        static const float FlareGain = 1.2;
        // Flicker steps along the line and per second.
        static const float FlickerCells = 16.0;
        static const float FlickerRate = 45.0;

        float Hash11(float value)
        {
            return frac(sin(value * 12.9898) * 43758.5453);
        }

        Varyings BoltVertex(Attributes input)
        {
            Varyings output;
            output.positionCS = UnityObjectToClipPos(input.positionOS);
            output.color = input.color;
            output.uv = input.uv;
            return output;
        }

        half4 BoltFragment(Varyings input) : SV_Target
        {
            float across = abs((input.uv.y * 2.0) - 1.0);
            float along = input.uv.x;

            float behindHead = _Progress - along;
            float reveal = saturate(behindHead * HeadRamp);
            float isRunning = step(_Progress, 0.999);
            float flare = 1.0 + (FlareGain * saturate(1.0 - (behindHead / FlareReach)) * reveal * isRunning);

            float cell = floor(along * FlickerCells);
            float tick = floor(_FxTime * FlickerRate);
            float flicker = 1.0 - (_FlickerDepth * Hash11((cell * 3.7) + (_Seed * 19.1) + tick));

            float core = smoothstep(_CoreWidth, 0.0, across);
            float glow = pow(saturate(1.0 - across), _GlowPower);

            half3 colour = (_GlowColor.rgb * glow) + (_CoreColor.rgb * core);
            colour *= _Intensity * flicker * reveal * flare;
            colour *= input.color.rgb * input.color.a;
            return half4(colour, 1.0);
        }
        ENDHLSL

        Pass
        {
            Tags { "LightMode" = "Always" }

            HLSLPROGRAM
            #pragma vertex BoltVertex
            #pragma fragment BoltFragment
            ENDHLSL
        }

        Pass
        {
            Tags { "LightMode" = "UniversalForward" }

            HLSLPROGRAM
            #pragma vertex BoltVertex
            #pragma fragment BoltFragment
            ENDHLSL
        }
    }
}
