namespace _Project.Scripts.Palette
{
    /// <summary>
    /// What a palette cell places. One value per bottom tab, in the game's tab order; the placement controller
    /// routes a tap to the matching spawner by this kind.
    /// </summary>
    public enum PaletteItemKind
    {
        Character,
        Monster,
        Weapon,
        Bomb,
        Prop,
        Outfit,
        Tile,
    }
}
