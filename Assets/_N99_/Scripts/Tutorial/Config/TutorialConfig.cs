using System.Collections.Generic;
using _Project.Scripts.Tutorial.Core;
using UnityEngine;

namespace _Project.Scripts.Tutorial.Config
{
    /// <summary>Authoring data for one tutorial. Concrete and not subclassed per tutorial - a new
    /// tutorial is a new asset, not a new type.</summary>
    [CreateAssetMenu(menuName = "Sandbox/Tutorial/Tutorial Config", fileName = "SO_Tutorial_New")]
    public sealed class TutorialConfig : ScriptableObject
    {
        [SerializeField] private string tutorialId;
        [SerializeField] private TutorialSavePolicy savePolicy;
        [SerializeField] private GameObject panelPrefab;
        [SerializeField] private int canvasSortingOrder = 100;
        [SerializeField] private bool shouldBlockInput = true;
        [SerializeField] private Color blockerColor = new Color(0f, 0f, 0f, 0f);
        [Tooltip("White circle on a transparent background, Read/Write enabled. Shapes circular dim cutouts.")]
        [SerializeField] private Sprite holeCircleSprite;
        [SerializeField] private Color dimColor = new Color(0f, 0f, 0f, 0.8f);
        [SerializeField] private List<TutorialStepConfig> steps = new List<TutorialStepConfig>();

        public string TutorialId => this.tutorialId;

        public TutorialSavePolicy SavePolicy => this.savePolicy;

        public GameObject PanelPrefab => this.panelPrefab;

        public int CanvasSortingOrder => this.canvasSortingOrder;

        public bool ShouldBlockInput => this.shouldBlockInput;

        public Color BlockerColor => this.blockerColor;

        public Sprite HoleCircleSprite => this.holeCircleSprite;

        public Color DimColor => this.dimColor;

        public IReadOnlyList<TutorialStepConfig> Steps => this.steps;
    }
}
