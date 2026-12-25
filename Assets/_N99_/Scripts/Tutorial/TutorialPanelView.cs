using System.Collections;
using _Project.Scripts.Tutorial.Config;
using _Project.Scripts.Tutorial.Core;
using TMPro;
using UnityEngine;
using UnityEngine.UI;

namespace _Project.Scripts.Tutorial
{
    /// <summary>
    /// One tutorial panel: instruction text plus a hand pointer that tracks a target and plays a
    /// looping gesture. Tracking and animation never fight over the hand's position -
    /// SetHandScreenPoint is the only writer of anchoredPosition; the gesture coroutine only ever
    /// writes gestureOffset, scale and alpha, and SetHandScreenPoint reads the cached scale back in
    /// so the visible fingertip - not just the tracked point - stays on target at every scale the
    /// gesture uses. Needs no LateUpdate/per-frame tracking loop of its own:
    /// TutorialControllerBase.Tick() (driven off CinemachineCore.CameraUpdatedEvent by
    /// TutorialManager) calls SetHandScreenPoint through TutorialOverlayHost every tracked frame.
    /// </summary>
    public sealed class TutorialPanelView : MonoBehaviour
    {
        [Header("Wiring")]
        [Tooltip("The full-stretch Target rect. SetHandScreenPoint's local point is measured in this rect's local space.")]
        [SerializeField] private RectTransform target;

        [Tooltip("Instruction text.")]
        [SerializeField] private TMP_Text content;

        [Tooltip("The hand pointer's RectTransform. Must be anchored and pivoted at (0.5, 0.5); its anchoredPosition equals the target-local point plus handTipOffset scaled by the gesture's current scale plus the gesture loop's offset.")]
        [SerializeField] private RectTransform handPointer;

        [Header("Tuning")]
        [Tooltip("Fingertip correction, in 1920x1080 canvas reference units - not device pixels, measured at scale 1. One value for the whole system: shifts the hand so its fingertip, not its sprite centre, lands on the tracked point. Scaled by the gesture's current scale before use so the fingertip stays on target through the Tap pulse and the HoldDrag press/hold too, since the hand scales around its centre pivot while this offset does not.")]
        [SerializeField] private Vector2 handTipOffset = new Vector2(22f, -62f);

        [Header("Tap gesture (starting values, GD-tunable)")]
        [Min(0.01f)]
        [SerializeField] private float tapPulseSeconds = 0.6f;
        [SerializeField] private float tapPulseScale = 0.85f;

        [Header("Hold-drag gesture (starting values, GD-tunable)")]
        [Min(0.01f)]
        [SerializeField] private float holdDragFadeSeconds = 0.2f;
        [Min(0.01f)]
        [SerializeField] private float holdDragPressSeconds = 0.2f;
        [Min(0.01f)]
        [SerializeField] private float holdDragHoldSeconds = 0.4f;
        [Min(0.01f)]
        [SerializeField] private float holdDragMoveSeconds = 0.7f;
        [Min(0.01f)]
        [SerializeField] private float holdDragPauseSeconds = 0.3f;
        [SerializeField] private float holdDragPressScale = 0.85f;

        [Tooltip("Shared ease-in-out curve for every gesture transition.")]
        [SerializeField] private AnimationCurve easeCurve =
            new AnimationCurve(new Keyframe(0f, 0f, 0f, 0f), new Keyframe(1f, 1f, 0f, 0f));

        private Image _handImage;
        private Coroutine _activeGesture;
        private Vector2 _gestureOffset;
        private float _currentScale = 1f;
        private bool _isHandVisible;
        private TutorialStepConfig _currentStep;
        private TutorialStepConfig _overrideStep;
        private string _overrideText;

        public void OverrideInstruction(TutorialStepConfig step, string text)
        {
            this._overrideStep = step;
            this._overrideText = text;
        }


        // Read only at the top of each HoldDrag cycle (see PlayHoldDragLoop), never mid-cycle - this
        // is what lets the drag direction change only while the hand is faded out/hidden, never while
        // a gesture is already moving. SetHandDragOffset is this field's only writer.
        private Vector2 _pendingHandDragOffset;

        [Tooltip("Portrait only: how far (canvas units at 1080x1920) the instruction box moves down, so it clears the notch and sits under the top-right buttons (which N99Layout moves down too).")]
        [SerializeField] private float portraitNotchOffset = 270f;

        private RectTransform _instructionBox;
        private Vector2 _instructionBoxBase;
        private Canvas _canvas;

        private void Awake()
        {
            if (this.handPointer)
            {
                this._handImage = this.handPointer.GetComponent<Image>();
                this._isHandVisible = this.handPointer.gameObject.activeSelf;
            }

            this._instructionBox = FindRect(this.transform, "InstructionBox");
            if (this._instructionBox) this._instructionBoxBase = this._instructionBox.anchoredPosition;
            this._canvas = this.GetComponentInParent<Canvas>();
        }

        // Keeps the top-right instruction box clear of the notch: a fixed drop in portrait (Luna / the device
        // preview report no safe area), or the real safe-area inset when the platform reports a larger one.
        private void LateUpdate()
        {
            if (!this._instructionBox) return;

            float scale = this._canvas ? Mathf.Max(0.0001f, this._canvas.scaleFactor) : 1f;
            Rect safe = Screen.safeArea;
            float topInset = Mathf.Max(0f, Screen.height - safe.yMax) / scale;
            float rightInset = Mathf.Max(0f, Screen.width - safe.xMax) / scale;

            bool portrait = Screen.height > Screen.width;
            float down = Mathf.Max(portrait ? this.portraitNotchOffset : 0f, topInset);
            Vector2 wanted = this._instructionBoxBase + new Vector2(-rightInset, -down);
            if (this._instructionBox.anchoredPosition != wanted) this._instructionBox.anchoredPosition = wanted;
        }

        private static RectTransform FindRect(Transform root, string name)
        {
            if (root.name == name) return root as RectTransform;
            for (int i = 0; i < root.childCount; i++)
            {
                RectTransform found = FindRect(root.GetChild(i), name);
                if (found) return found;
            }
            return null;
        }

        private void OnEnable()
        {

            // A disable drops both subscriptions, so the text may be stale after a language change made meanwhile.
            this.RefreshInstruction();
        }

        private void OnDisable()
        {
            this.StopActiveGesture();
        }

        /// <summary>Sets the text and resets the hand's per-step state. Does not start the gesture
        /// loop yet -- the hand must snap into place at the target first (see SetHandScreenPoint),
        /// motionless, and the gesture only starts animating once that first snap has shown it. Leaves
        /// the hand hidden until the next SetHandScreenPoint.</summary>
        public void ShowStep(TutorialStepConfig step)
        {
            this._currentStep = step;
            this.RefreshInstruction();

            this.HideHand();
            this.StopActiveGesture();
            this._gestureOffset = Vector2.zero;
            this.SetHandScale(1f);
            // Seeds the authored default; a controller only overrides it through
            // SetHandDragOffset once it resolves a mirrored direction (TECHSPEC Revision 3).
            this._pendingHandDragOffset = step.handDragOffset;
        }

        /// <summary>Stores the travel for the NEXT HoldDrag cycle, in reference units. A field write
        /// only: never restarts the gesture loop and never touches hand visibility. The current cycle
        /// (if one is already mid-move) keeps using the value it read at its own cycle-top, so the
        /// direction can only change between cycles, while the hand is faded out/hidden - never
        /// mid-cycle. Ignored by the Tap loop, and a no-op once the view has been torn down.</summary>
        public void SetHandDragOffset(Vector2 referenceOffset)
        {
            this._pendingHandDragOffset = referenceOffset;
        }

        /// <summary>Places the hand's fingertip at screenPoint. On a failed conversion (canvasCamera
        /// null with a Screen Space - Camera canvas, or an invalid target rect) hides the hand
        /// instead of guessing a position. The hand's first appearance after ShowStep (or after being
        /// hidden again by ClearTarget) snaps straight to the target with no gesture offset/scale and
        /// starts the gesture loop only from that point on -- so the very first visible frame is a
        /// motionless snap onto the character, never a mid-cycle animation frame.</summary>
        public void SetHandScreenPoint(Vector2 screenPoint, Camera canvasCamera)
        {
            if (!this.target || !this.handPointer)
            {
                this.HideHand();
                return;
            }

            if (!RectTransformUtility.ScreenPointToLocalPointInRectangle(
                    this.target, screenPoint, canvasCamera, out Vector2 local))
            {
                this.HideHand();
                return;
            }

            if (!this._isHandVisible)
            {
                this._gestureOffset = Vector2.zero;
                this.SetHandScale(1f);
                this.SetHandAlpha(1f);
                this.handPointer.anchoredPosition = local + this.handTipOffset;
                this.ShowHand();
                this.StartPendingGesture();
                return;
            }

            // handTipOffset is scaled by _currentScale (cached from the last SetHandScale call)
            // because the hand scales around its centre pivot during the gesture - an unscaled
            // offset would leave the visible fingertip drifting off the tracked point at every
            // scale other than 1. _currentScale is read, never written, here: SetHandScreenPoint
            // stays the only writer of anchoredPosition.
            this.handPointer.anchoredPosition = local + (this.handTipOffset * this._currentScale) + this._gestureOffset;
        }

        private void RefreshInstruction()
        {
            if (this.content && (this._currentStep != null))
            {
                this.content.text = this._currentStep == this._overrideStep ? this._overrideText : this._currentStep.InstructionText;
            }
        }

        private void StartPendingGesture()
        {
            this.StopActiveGesture();
            TutorialStepConfig step = this._currentStep;
            this._activeGesture = this.StartCoroutine(step.handGesture == TutorialHandGesture.HoldDrag
                ? this.PlayHoldDragLoop()
                : this.PlayTapLoop());
        }

        /// <summary>Hides the hand and stops its gesture loop, so the next time it becomes visible
        /// (the next successful SetHandScreenPoint) it snaps cleanly onto the target and restarts the
        /// gesture from the beginning, instead of resuming mid-cycle.</summary>
        public void HideHand()
        {
            this.StopActiveGesture();

            if (!this._isHandVisible)
            {
                return;
            }

            this._isHandVisible = false;
            if (this.handPointer)
            {
                this.handPointer.gameObject.SetActive(false);
            }
        }

        private void ShowHand()
        {
            if (this._isHandVisible)
            {
                return;
            }

            this._isHandVisible = true;
            if (this.handPointer)
            {
                this.handPointer.gameObject.SetActive(true);
            }
        }

        private void StopActiveGesture()
        {
            if (this._activeGesture == null)
            {
                return;
            }

            this.StopCoroutine(this._activeGesture);
            this._activeGesture = null;
        }

        // Written as one flat loop (no nested "yield return SomeOtherCoroutine()" calls) on
        // purpose: a nested IEnumerator-returning method allocates a new state machine every time
        // it is called, which would repeat every stage change for as long as the tutorial runs -
        // violating the 0 B/frame steady-state budget (TECHSPEC §5.5) even though it is not a
        // literal per-frame call. Every yield point below only ever touches gestureOffset, scale
        // (via SetHandScale) or alpha (via SetHandAlpha) - never anchoredPosition.

        /// <summary>Press pulse at the target: scale 1 -> tapPulseScale -> 1, repeating.</summary>
        private IEnumerator PlayTapLoop()
        {
            this.SetHandAlpha(1f);
            float half = this.tapPulseSeconds * 0.5f;

            while (true)
            {
                for (float elapsed = 0f; elapsed < half; elapsed += Time.unscaledDeltaTime)
                {
                    this.SetHandScale(Mathf.LerpUnclamped(1f, this.tapPulseScale, this.EvaluateEase(elapsed, half)));
                    yield return null;
                }

                this.SetHandScale(this.tapPulseScale);

                for (float elapsed = 0f; elapsed < half; elapsed += Time.unscaledDeltaTime)
                {
                    this.SetHandScale(Mathf.LerpUnclamped(this.tapPulseScale, 1f, this.EvaluateEase(elapsed, half)));
                    yield return null;
                }

                this.SetHandScale(1f);

                // Unconditional yield: guarantees one frame per cycle even if a duration field is
                // misconfigured to <= 0 and both for-loops above exit immediately, so the loop never
                // spins the main thread without yielding.
                yield return null;
            }
        }

        /// <summary>First cycle: press -> hold -> move gestureOffset to dragOffset -> release -> fade
        /// out -> short pause. Every following cycle re-adds the fade-in at the front, since only the
        /// very first appearance must snap in already fully visible and motionless (SetHandScreenPoint
        /// already sets alpha 1 / scale 1 / zero offset before starting this coroutine) -- a leading
        /// fade-in there would itself read as an animation playing before the drag gesture starts.
        /// The drag direction is read from _pendingHandDragOffset once, at the top of each cycle (the
        /// same point gestureOffset resets to zero, before fade-in) and kept in a local for the rest
        /// of that one cycle's move phase - SetHandDragOffset can only affect the NEXT cycle, never one
        /// already under way, because the hand is faded out/hidden between cycles and never mid-move
        /// (TECHSPEC Revision 3).</summary>
        private IEnumerator PlayHoldDragLoop()
        {
            bool isFirstCycle = true;

            while (true)
            {
                Vector2 dragOffset = this._pendingHandDragOffset;
                this._gestureOffset = Vector2.zero;
                this.SetHandScale(1f);

                if (isFirstCycle)
                {
                    isFirstCycle = false;
                    this.SetHandAlpha(1f);
                }
                else
                {
                    this.SetHandAlpha(0f);

                    for (float elapsed = 0f; elapsed < this.holdDragFadeSeconds; elapsed += Time.unscaledDeltaTime)
                    {
                        this.SetHandAlpha(Mathf.LerpUnclamped(0f, 1f, this.EvaluateEase(elapsed, this.holdDragFadeSeconds)));
                        yield return null;
                    }

                    this.SetHandAlpha(1f);
                }

                for (float elapsed = 0f; elapsed < this.holdDragPressSeconds; elapsed += Time.unscaledDeltaTime)
                {
                    this.SetHandScale(Mathf.LerpUnclamped(1f, this.holdDragPressScale, this.EvaluateEase(elapsed, this.holdDragPressSeconds)));
                    yield return null;
                }

                this.SetHandScale(this.holdDragPressScale);

                for (float elapsed = 0f; elapsed < this.holdDragHoldSeconds; elapsed += Time.unscaledDeltaTime)
                {
                    yield return null;
                }

                for (float elapsed = 0f; elapsed < this.holdDragMoveSeconds; elapsed += Time.unscaledDeltaTime)
                {
                    this._gestureOffset = Vector2.LerpUnclamped(Vector2.zero, dragOffset, this.EvaluateEase(elapsed, this.holdDragMoveSeconds));
                    yield return null;
                }

                this._gestureOffset = dragOffset;

                for (float elapsed = 0f; elapsed < this.holdDragPressSeconds; elapsed += Time.unscaledDeltaTime)
                {
                    this.SetHandScale(Mathf.LerpUnclamped(this.holdDragPressScale, 1f, this.EvaluateEase(elapsed, this.holdDragPressSeconds)));
                    yield return null;
                }

                this.SetHandScale(1f);

                for (float elapsed = 0f; elapsed < this.holdDragFadeSeconds; elapsed += Time.unscaledDeltaTime)
                {
                    this.SetHandAlpha(Mathf.LerpUnclamped(1f, 0f, this.EvaluateEase(elapsed, this.holdDragFadeSeconds)));
                    yield return null;
                }

                this.SetHandAlpha(0f);

                for (float elapsed = 0f; elapsed < this.holdDragPauseSeconds; elapsed += Time.unscaledDeltaTime)
                {
                    yield return null;
                }

                // Unconditional yield: guarantees one frame per cycle even if every holdDrag*Seconds
                // field is misconfigured to <= 0 and all for-loops above exit immediately, so the
                // loop never spins the main thread without yielding.
                yield return null;
            }
        }

        private float EvaluateEase(float elapsed, float duration)
        {
            return this.easeCurve.Evaluate(Mathf.Clamp01(elapsed / duration));
        }

        private void SetHandScale(float scale)
        {
            this._currentScale = scale;

            if (this.handPointer)
            {
                this.handPointer.localScale = new Vector3(scale, scale, 1f);
            }
        }

        private void SetHandAlpha(float alpha)
        {
            if (!this._handImage)
            {
                return;
            }

            Color color = this._handImage.color;
            color.a = alpha;
            this._handImage.color = color;
        }
    }
}
