using UnityEngine;

namespace MelonAd
{
    public class BombModel : ScriptableObject
    {
        [System.Serializable]
        public class Segment
        {
            public Vector3 center, size;
            public int sides;
            public float topRadius;
            public Color color;
        }
        public Segment[] segments;
    }
}
