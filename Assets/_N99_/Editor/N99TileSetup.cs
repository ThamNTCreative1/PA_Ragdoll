using _Project.Scripts.World;
using UnityEditor;
using UnityEngine;

namespace N99.EditorTools
{
    /// <summary>
    /// Task 7 asset step, run by <see cref="N99SceneBuilder.Build"/> (idempotent): one prefab per Tile-tab tile,
    /// <c>Prefabs/Tiles/PlacedTile_&lt;sprite&gt;.prefab</c> = SpriteRenderer (Sprites-Default, order -80, above the
    /// level tiles at -90) + BoxCollider2D 0.64 + <see cref="PlacedTile"/> (IUnpickable), layer Tile (11).
    /// The three sprites (birch bark, blue ice bricks, dirt) are copied from the source's intact tileset and read
    /// clearly against the level's dark cobblestone/stone.
    /// </summary>
    public static class N99TileSetup
    {
        public const string TileRoot = "Assets/_N99_/Prefabs/Tiles/";
        const string SpriteRoot = "Assets/_N99_/Art/NewSprites/Breakable_Tileset/01_Intact_Tiles/";
        public static readonly string[] Names = { "tile_birch_bark", "tile_blue_ice_bricks", "tile_dirt" };
        const int TileLayer = 11;

        [MenuItem("Game/N99/Setup Tiles")]
        public static void Apply()
        {
            if (!AssetDatabase.IsValidFolder("Assets/_N99_/Prefabs/Tiles")) AssetDatabase.CreateFolder("Assets/_N99_/Prefabs", "Tiles");
            Material spriteMat = AssetDatabase.GetBuiltinExtraResource<Material>("Sprites-Default.mat");
            foreach (string n in Names)
            {
                Sprite sprite = AssetDatabase.LoadAssetAtPath<Sprite>(SpriteRoot + n + ".png");
                if (!sprite)
                {
                    Debug.LogWarning("[N99TileSetup] missing sprite " + n);
                    continue;
                }

                string path = TileRoot + "PlacedTile_" + n + ".prefab";
                GameObject existing = AssetDatabase.LoadAssetAtPath<GameObject>(path);
                if (existing && Matches(existing, sprite, spriteMat)) continue;

                var go = new GameObject("PlacedTile_" + n) { layer = TileLayer };
                try
                {
                    var sr = go.AddComponent<SpriteRenderer>();
                    sr.sprite = sprite;
                    sr.sharedMaterial = spriteMat;
                    sr.sortingOrder = -80;
                    var box = go.AddComponent<BoxCollider2D>();
                    box.size = new Vector2(0.64f, 0.64f);
                    go.AddComponent<PlacedTile>();
                    PrefabUtility.SaveAsPrefabAsset(go, path);
                }
                finally
                {
                    Object.DestroyImmediate(go);
                }
            }
            AssetDatabase.SaveAssets();
        }

        static bool Matches(GameObject p, Sprite sprite, Material mat)
        {
            var sr = p.GetComponent<SpriteRenderer>();
            var box = p.GetComponent<BoxCollider2D>();
            return p.layer == TileLayer && sr && sr.sprite == sprite && sr.sharedMaterial == mat && sr.sortingOrder == -80
                   && box && box.size == new Vector2(0.64f, 0.64f) && p.GetComponent<PlacedTile>();
        }
    }
}
