Shader "SPS/UI/App Image"
{
    Properties
    {
        [PerRendererData] _MainTex ("App Image", 2D) = "white" {}
        _Radius ("Corner Radius", Range(0, 0.5)) = 0.2
        _Border ("White Border Width", Range(0, 0.1)) = 0.035
    }
    SubShader
    {
        Tags { "Queue"="Transparent" "RenderType"="Transparent" "IgnoreProjector"="True" }
        Cull Off
        ZWrite Off
        ZTest [unity_GUIZTestMode]
        Blend SrcAlpha OneMinusSrcAlpha
        Pass
        {
            CGPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #include "UnityCG.cginc"

            struct Vertex
            {
                float4 position : POSITION;
                float2 uv : TEXCOORD0;
                float4 color : COLOR;
            };

            struct Varyings
            {
                float4 position : SV_POSITION;
                float2 uv : TEXCOORD0;
                float4 color : COLOR;
            };

            sampler2D _MainTex;
            float _Radius;
            float _Border;

            Varyings vert(Vertex v)
            {
                Varyings o;
                o.position = UnityObjectToClipPos(v.position);
                o.uv = v.uv;
                o.color = v.color;
                return o;
            }

            float4 frag(Varyings i) : SV_Target
            {
                // Distance to the rounded edge of the square, in icon widths.
                float2 q = abs(i.uv - 0.5) - (0.5 - _Radius);
                float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - _Radius;
                float outer = 1.0 - smoothstep(-0.006, 0.0, d);
                float inner = 1.0 - smoothstep(-0.006, 0.0, d + _Border);
                float4 icon = tex2D(_MainTex, i.uv);
                float4 result = lerp(float4(1, 1, 1, 1), icon, inner);
                result.a *= outer;
                return result * i.color;
            }
            ENDCG
        }
    }
}
