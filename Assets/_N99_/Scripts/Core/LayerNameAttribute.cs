using UnityEngine;

namespace Game.Client.Core
{
    /// <summary>
    /// Marks a <c>string</c> field as a layer NAME: the Inspector shows a layer dropdown like Unity's own
    /// Layer field (see <c>LayerNameDrawer</c> in Assets/Editor), but the stored value is the name rather
    /// than the index, so reordering layers in TagManager does not make a prefab point at the wrong layer
    /// (the project once got a one-slot shift when Debris was inserted). Resolve it to an index at
    /// runtime with <c>LayerMask.NameToLayer</c>.
    /// </summary>
    public sealed class LayerNameAttribute : PropertyAttribute
    {
    }
}
