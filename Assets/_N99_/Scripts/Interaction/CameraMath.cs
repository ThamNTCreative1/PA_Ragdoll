using UnityEngine;

namespace Sandbox.Interaction
{
    /// <summary>
    /// Screen <-> world for a camera that renders into a sub-rect of the screen (portrait: the world camera only
    /// draws above the palette). Luna's Camera.WorldToScreenPoint / ScreenToWorldPoint / pixelHeight ignore
    /// Camera.rect and map the camera onto the FULL screen, so the tutorial hand pointed at the wrong spot and a
    /// touch on a character landed somewhere else in the world. Orthographic cameras are solved here from
    /// Camera.rect and Screen size; anything else falls back to Unity's own methods.
    /// </summary>
    public static class CameraMath
    {
        /// <summary>The pixel rect the camera renders into.</summary>
        public static Rect PixelRect(Camera cam)
        {
            Rect r = cam.rect;
            float w = Screen.width, h = Screen.height;
            float xMin = Mathf.Clamp01(r.xMin) * w, yMin = Mathf.Clamp01(r.yMin) * h;
            float xMax = Mathf.Clamp01(r.xMax) * w, yMax = Mathf.Clamp01(r.yMax) * h;
            return new Rect(xMin, yMin, Mathf.Max(0f, xMax - xMin), Mathf.Max(0f, yMax - yMin));
        }

        public static Vector3 ScreenToWorld(Camera cam, Vector3 screen)
        {
            if (!cam.orthographic) return cam.ScreenToWorldPoint(screen);
            Rect pr = PixelRect(cam);
            float unitsPerPixel = pr.height > 0f ? (2f * cam.orthographicSize) / pr.height : 0f;
            float dx = (screen.x - pr.center.x) * unitsPerPixel;
            float dy = (screen.y - pr.center.y) * unitsPerPixel;
            Transform t = cam.transform;
            return t.position + t.right * dx + t.up * dy + t.forward * screen.z;
        }

        public static Vector3 ScreenToWorld(Camera cam, Vector2 screen)
        {
            return ScreenToWorld(cam, new Vector3(screen.x, screen.y, 0f));
        }

        public static Vector3 WorldToScreen(Camera cam, Vector3 world)
        {
            if (!cam.orthographic) return cam.WorldToScreenPoint(world);
            Rect pr = PixelRect(cam);
            float pixelsPerUnit = cam.orthographicSize > 0f ? pr.height / (2f * cam.orthographicSize) : 0f;
            Transform t = cam.transform;
            Vector3 d = world - t.position;
            float x = Vector3.Dot(d, t.right), y = Vector3.Dot(d, t.up), z = Vector3.Dot(d, t.forward);
            return new Vector3(pr.center.x + x * pixelsPerUnit, pr.center.y + y * pixelsPerUnit, z);
        }

        public static Vector3 WorldToScreen(Camera cam, Vector2 world)
        {
            return WorldToScreen(cam, new Vector3(world.x, world.y, 0f));
        }
    }
}
