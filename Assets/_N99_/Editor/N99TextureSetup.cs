using System.Collections.Generic;
using UnityEditor;
using UnityEngine;

namespace N99.EditorTools
{
    /// <summary>
    /// Task 15 asset step, run by <see cref="N99SceneBuilder.Build"/> (idempotent): every texture under
    /// Assets/_N99_/Art and Assets/_N99_/Prefabs (sprites + copied VFX textures) gets
    /// - maxTextureSize = the smallest power of two that holds the source's largest side, capped at <see cref="Cap"/>
    ///   (textures listed in <see cref="Exceptions"/> keep their own cap; a lower cap already set is kept);
    /// - compression on (Normal quality), mipmaps off.
    /// Filter mode, pixelsPerUnit, pivots, borders and sprite rects are not touched.
    /// </summary>
    public static class N99TextureSetup
    {
        public const int Cap = 512;
        static readonly string[] Folders = { "Assets/_N99_/Art", "Assets/_N99_/Prefabs" };

        /// <summary>Textures that really need more than <see cref="Cap"/> (path, max size). None so far: Luna's own
        /// texture rule (luna.json assets.rules.texture.default) also caps exports at 512.</summary>
        static readonly Dictionary<string, int> Exceptions = new Dictionary<string, int>();

        [MenuItem("Game/N99/Setup Textures")]
        public static void Apply()
        {
            int changed = 0;
            var paths = new List<string>();
            foreach (string guid in AssetDatabase.FindAssets("t:Texture2D", Folders))
            {
                string p = AssetDatabase.GUIDToAssetPath(guid);
                if (!paths.Contains(p)) paths.Add(p);
            }

            try
            {
                AssetDatabase.StartAssetEditing();
                foreach (string path in paths)
                {
                    var imp = AssetImporter.GetAtPath(path) as TextureImporter;
                    if (imp == null) continue; // font atlases and other sub-asset textures
                    if (Configure(imp, path))
                    {
                        imp.SaveAndReimport();
                        changed++;
                    }
                }
            }
            finally
            {
                AssetDatabase.StopAssetEditing();
            }
            if (changed > 0) Debug.Log("[N99TextureSetup] reimported " + changed + " textures");
        }

        /// <summary>The target max size for a source of <paramref name="width"/> x <paramref name="height"/>.</summary>
        public static int TargetSize(int width, int height, int cap)
        {
            int largest = Mathf.Max(width, height);
            int size = 32; // smallest max size Unity offers
            while (size < largest && size < cap) size *= 2;
            return size;
        }

        static bool Configure(TextureImporter imp, string path)
        {
            int w, h;
            imp.GetSourceTextureWidthAndHeight(out w, out h);
            int cap;
            if (!Exceptions.TryGetValue(path, out cap)) cap = Cap;
            int size = TargetSize(w, h, cap);
            // Never raise a cap: a lower one was set on purpose (N99BombSetup caps the glow/flare sheets at 128).
            if (imp.maxTextureSize < size) size = imp.maxTextureSize;

            bool dirty = false;
            if (imp.maxTextureSize != size) { imp.maxTextureSize = size; dirty = true; }
            if (imp.textureCompression != TextureImporterCompression.Compressed)
            {
                imp.textureCompression = TextureImporterCompression.Compressed;
                dirty = true;
            }
            if (imp.mipmapEnabled) { imp.mipmapEnabled = false; dirty = true; }

            // A WebGL override would win over the defaults above: keep it in line.
            TextureImporterPlatformSettings web = imp.GetPlatformTextureSettings("WebGL");
            if (web.overridden && web.maxTextureSize > size)
            {
                web.maxTextureSize = size;
                imp.SetPlatformTextureSettings(web);
                dirty = true;
            }
            return dirty;
        }
    }
}
