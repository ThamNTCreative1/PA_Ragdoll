// Boxy Boo's spring limbs as the GD's art draws them (BoxBoo_Preview.png, 2026-12-10): a helical wire seen from the
// side and a little from above, so each turn shows as a loop; the front half of every turn is lit and drawn over the
// near-black back half; the wire is a dark maroon tube with a heavy black outline and a small pale glint on its lit
// (upper) side, as the GD's spring sheet draws it (BoxBoo_loxo.png, 2026-12-10).
//
// Drawn on a LineRenderer strip (texture mode Stretch): uv.x runs 0..1 along it, uv.y 0..1 across. BoxyBooSpringVisual
// sets _Aspect (strip length / width) and _Coils (turns along the strip) per line, so a stretch spreads the turns.
// Lengths below are in strip widths. The helix is X(t) = pitch * t / 2pi + tilt * cos t, Y(t) = radius * sin t; each
// fragment finds its nearest point on the front half (cos t >= 0) and the back half by solving Y for t, picking the
// turn by X and refining with a few Newton steps on the squared distance.
Shader "Sandbox/BoxyBoo/Coil"
{
    Properties
    {
        _Color ("Wire colour", Color) = (0.45, 0.14, 0.13, 1)
        _BackColor ("Back half colour", Color) = (0.13, 0.03, 0.03, 1)
        _HighlightColor ("Highlight colour", Color) = (1, 0.72, 0.66, 1)
        _OutlineColor ("Outline colour", Color) = (0.01, 0, 0, 1)
        _HighlightOffset ("Glint centre (wire half thicknesses)", Vector) = (0, 0.3, 0, 0)
        _HighlightSize ("Glint radius (wire half thicknesses)", Range(0.05, 1)) = 0.36
        _StretchColor ("Colour at the tear limit", Color) = (0.95, 0.35, 0.2, 1)
        _Stretch ("Stretch (0 rest .. 1 limit)", Range(0, 1)) = 0
        _Coils ("Turns along the strip", Float) = 12
        _Aspect ("Strip length / width", Float) = 8
        _Radius ("Turn radius (widths)", Range(0.1, 0.5)) = 0.39
        _Tilt ("Loop width (widths)", Range(0, 0.5)) = 0.17
        _Thickness ("Wire half thickness (widths)", Range(0.01, 0.2)) = 0.12
        _Outline ("Outline share of the wire", Range(0, 0.8)) = 0.45
    }

    SubShader
    {
        Tags { "Queue" = "Transparent" "RenderType" = "Transparent" "IgnoreProjector" = "True" }

        Pass
        {
            Blend SrcAlpha OneMinusSrcAlpha
            ZWrite Off
            Cull Off

            HLSLPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #pragma target 3.0
            #include "UnityCG.cginc"

            struct appdata
            {
                float4 vertex : POSITION;
                float2 uv : TEXCOORD0;
                float4 color : COLOR;
            };

            struct v2f
            {
                float4 position : SV_POSITION;
                float2 uv : TEXCOORD0;
                float4 color : COLOR;
            };

            float4 _Color;
            float4 _BackColor;
            float4 _HighlightColor;
            float4 _OutlineColor;
            float4 _HighlightOffset;
            float _HighlightSize;
            float4 _StretchColor;
            float _Stretch;
            float _Coils;
            float _Aspect;
            float _Radius;
            float _Tilt;
            float _Thickness;
            float _Outline;

            static const float TwoPi = 6.28318530718;

            v2f vert(appdata input)
            {
                v2f output;
                output.position = UnityObjectToClipPos(input.vertex);
                output.uv = input.uv;
                output.color = input.color;
                return output;
            }

            float2 Helix(float t, float pitch)
            {
                return float2(pitch * t / TwoPi + _Tilt * cos(t), _Radius * sin(t));
            }

            // Offset of p from the helix point nearest parameter t, refined by Newton steps on the squared distance.
            float2 Refine(float2 p, float t, float pitch)
            {
                [unroll]
                for (int i = 0; i < 3; i++)
                {
                    float2 d = Helix(t, pitch) - p;
                    float2 d1 = float2(pitch / TwoPi - _Tilt * sin(t), _Radius * cos(t));
                    float2 d2 = float2(-_Tilt * cos(t), -_Radius * sin(t));
                    float g = dot(d, d1);
                    float h = dot(d1, d1) + dot(d, d2);
                    t -= clamp(g / max(h, 1e-4), -0.4, 0.4);
                }
                return p - Helix(t, pitch);
            }

            // Offset from the nearest point of one half of the helix: base is the half's parameter for this row (front
            // or back).
            float2 HalfOffset(float2 p, float base, float pitch)
            {
                float x0 = Helix(base, pitch).x;
                float k = round((p.x - x0) / pitch);
                float2 best = float2(1e5, 1e5);
                [unroll]
                for (int j = -1; j <= 1; j++)
                {
                    float2 offset = Refine(p, base + TwoPi * (k + j), pitch);
                    best = (dot(offset, offset) < dot(best, best)) ? offset : best;
                }
                return best;
            }

            // The wire's cross-section at an offset from its centre line: body, a small glint toward the light, outline.
            float4 Wire(float2 offset, float4 body, float aa)
            {
                float2 across = offset / _Thickness;
                float edge = length(across);
                float coverage = 1.0 - smoothstep(1.0 - aa, 1.0 + aa, edge);
                float lit = saturate(1.0 - length(across - _HighlightOffset.xy) / _HighlightSize);
                float3 colour = lerp(body.rgb, _HighlightColor.rgb, smoothstep(0.0, 0.5, lit));
                colour = lerp(colour, _OutlineColor.rgb, smoothstep(1.0 - _Outline - aa, 1.0 - _Outline + aa, edge));
                return float4(colour, coverage);
            }

            float4 frag(v2f input) : SV_Target
            {
                float2 p = float2(input.uv.x * _Aspect, input.uv.y * 2.0 - 1.0) * float2(1.0, 0.5);
                float pitch = _Aspect / max(_Coils, 0.5);
                float a = asin(clamp(p.y / _Radius, -1.0, 1.0));
                float aa = max(fwidth(p.y) / _Thickness, 0.02);

                float4 front = Wire(HalfOffset(p, a, pitch), lerp(_Color, _StretchColor, _Stretch), aa);
                float4 back = Wire(HalfOffset(p, 3.14159265 - a, pitch), _BackColor, aa);
                float4 colour = lerp(back, front, front.a);
                colour.a = max(front.a, back.a);
                colour *= input.color;
                // The strip ends where the line does: no half turn beyond either end.
                colour.a *= step(0.0, p.x) * step(p.x, _Aspect);
                return colour;
            }
            ENDHLSL
        }
    }
}
