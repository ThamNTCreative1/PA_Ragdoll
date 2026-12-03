var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i434 = root || request.c( 'UnityEngine.JointSpring' )
  var i435 = data
  i434.spring = i435[0]
  i434.damper = i435[1]
  i434.targetPosition = i435[2]
  return i434
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i436 = root || request.c( 'UnityEngine.JointMotor' )
  var i437 = data
  i436.m_TargetVelocity = i437[0]
  i436.m_Force = i437[1]
  i436.m_FreeSpin = i437[2]
  return i436
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i438 = root || request.c( 'UnityEngine.JointLimits' )
  var i439 = data
  i438.m_Min = i439[0]
  i438.m_Max = i439[1]
  i438.m_Bounciness = i439[2]
  i438.m_BounceMinVelocity = i439[3]
  i438.m_ContactDistance = i439[4]
  i438.minBounce = i439[5]
  i438.maxBounce = i439[6]
  return i438
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i440 = root || request.c( 'UnityEngine.JointDrive' )
  var i441 = data
  i440.m_PositionSpring = i441[0]
  i440.m_PositionDamper = i441[1]
  i440.m_MaximumForce = i441[2]
  i440.m_UseAcceleration = i441[3]
  return i440
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i442 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i443 = data
  i442.m_Spring = i443[0]
  i442.m_Damper = i443[1]
  return i442
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i444 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i445 = data
  i444.m_Limit = i445[0]
  i444.m_Bounciness = i445[1]
  i444.m_ContactDistance = i445[2]
  return i444
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i446 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i447 = data
  i446.m_ExtremumSlip = i447[0]
  i446.m_ExtremumValue = i447[1]
  i446.m_AsymptoteSlip = i447[2]
  i446.m_AsymptoteValue = i447[3]
  i446.m_Stiffness = i447[4]
  return i446
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i448 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i449 = data
  i448.m_LowerAngle = i449[0]
  i448.m_UpperAngle = i449[1]
  return i448
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i450 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i451 = data
  i450.m_MotorSpeed = i451[0]
  i450.m_MaximumMotorTorque = i451[1]
  return i450
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i452 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i453 = data
  i452.m_DampingRatio = i453[0]
  i452.m_Frequency = i453[1]
  i452.m_Angle = i453[2]
  return i452
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i454 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i455 = data
  i454.m_LowerTranslation = i455[0]
  i454.m_UpperTranslation = i455[1]
  return i454
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i456 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i457 = data
  i456.name = i457[0]
  i456.width = i457[1]
  i456.height = i457[2]
  i456.mipmapCount = i457[3]
  i456.anisoLevel = i457[4]
  i456.filterMode = i457[5]
  i456.hdr = !!i457[6]
  i456.format = i457[7]
  i456.wrapMode = i457[8]
  i456.alphaIsTransparency = !!i457[9]
  i456.alphaSource = i457[10]
  i456.graphicsFormat = i457[11]
  i456.sRGBTexture = !!i457[12]
  i456.desiredColorSpace = i457[13]
  i456.wrapU = i457[14]
  i456.wrapV = i457[15]
  return i456
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i458 = root || new pc.UnityMaterial()
  var i459 = data
  i458.name = i459[0]
  request.r(i459[1], i459[2], 0, i458, 'shader')
  i458.renderQueue = i459[3]
  i458.enableInstancing = !!i459[4]
  var i461 = i459[5]
  var i460 = []
  for(var i = 0; i < i461.length; i += 1) {
    i460.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i461[i + 0]) );
  }
  i458.floatParameters = i460
  var i463 = i459[6]
  var i462 = []
  for(var i = 0; i < i463.length; i += 1) {
    i462.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i463[i + 0]) );
  }
  i458.colorParameters = i462
  var i465 = i459[7]
  var i464 = []
  for(var i = 0; i < i465.length; i += 1) {
    i464.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i465[i + 0]) );
  }
  i458.vectorParameters = i464
  var i467 = i459[8]
  var i466 = []
  for(var i = 0; i < i467.length; i += 1) {
    i466.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i467[i + 0]) );
  }
  i458.textureParameters = i466
  var i469 = i459[9]
  var i468 = []
  for(var i = 0; i < i469.length; i += 1) {
    i468.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i469[i + 0]) );
  }
  i458.materialFlags = i468
  return i458
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i472 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i473 = data
  i472.name = i473[0]
  i472.value = i473[1]
  return i472
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i476 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i477 = data
  i476.name = i477[0]
  i476.value = new pc.Color(i477[1], i477[2], i477[3], i477[4])
  return i476
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i480 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i481 = data
  i480.name = i481[0]
  i480.value = new pc.Vec4( i481[1], i481[2], i481[3], i481[4] )
  return i480
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i484 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i485 = data
  i484.name = i485[0]
  request.r(i485[1], i485[2], 0, i484, 'value')
  return i484
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i488 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i489 = data
  i488.name = i489[0]
  i488.enabled = !!i489[1]
  return i488
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i490 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i491 = data
  i490.name = i491[0]
  i490.index = i491[1]
  i490.startup = !!i491[2]
  return i490
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i492 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i493 = data
  i492.aspect = i493[0]
  i492.orthographic = !!i493[1]
  i492.orthographicSize = i493[2]
  i492.backgroundColor = new pc.Color(i493[3], i493[4], i493[5], i493[6])
  i492.nearClipPlane = i493[7]
  i492.farClipPlane = i493[8]
  i492.fieldOfView = i493[9]
  i492.depth = i493[10]
  i492.clearFlags = i493[11]
  i492.cullingMask = i493[12]
  i492.rect = i493[13]
  request.r(i493[14], i493[15], 0, i492, 'targetTexture')
  i492.usePhysicalProperties = !!i493[16]
  i492.focalLength = i493[17]
  i492.sensorSize = new pc.Vec2( i493[18], i493[19] )
  i492.lensShift = new pc.Vec2( i493[20], i493[21] )
  i492.gateFit = i493[22]
  i492.commandBufferCount = i493[23]
  i492.cameraType = i493[24]
  i492.enabled = !!i493[25]
  return i492
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i494 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i495 = data
  i494.name = i495[0]
  i494.tagId = i495[1]
  i494.enabled = !!i495[2]
  i494.isStatic = !!i495[3]
  i494.layer = i495[4]
  return i494
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i496 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i497 = data
  request.r(i497[0], i497[1], 0, i496, 'm_FirstSelected')
  i496.m_sendNavigationEvents = !!i497[2]
  i496.m_DragThreshold = i497[3]
  return i496
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i498 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i499 = data
  i498.m_HorizontalAxis = i499[0]
  i498.m_VerticalAxis = i499[1]
  i498.m_SubmitButton = i499[2]
  i498.m_CancelButton = i499[3]
  i498.m_InputActionsPerSecond = i499[4]
  i498.m_RepeatDelay = i499[5]
  i498.m_ForceModuleActive = !!i499[6]
  i498.m_SendPointerHoverToParent = !!i499[7]
  return i498
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i500 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i501 = data
  i500.pivot = new pc.Vec2( i501[0], i501[1] )
  i500.anchorMin = new pc.Vec2( i501[2], i501[3] )
  i500.anchorMax = new pc.Vec2( i501[4], i501[5] )
  i500.sizeDelta = new pc.Vec2( i501[6], i501[7] )
  i500.anchoredPosition3D = new pc.Vec3( i501[8], i501[9], i501[10] )
  i500.rotation = new pc.Quat(i501[11], i501[12], i501[13], i501[14])
  i500.scale = new pc.Vec3( i501[15], i501[16], i501[17] )
  return i500
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i502 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i503 = data
  i502.planeDistance = i503[0]
  i502.referencePixelsPerUnit = i503[1]
  i502.isFallbackOverlay = !!i503[2]
  i502.renderMode = i503[3]
  i502.renderOrder = i503[4]
  i502.sortingLayerName = i503[5]
  i502.sortingOrder = i503[6]
  i502.scaleFactor = i503[7]
  request.r(i503[8], i503[9], 0, i502, 'worldCamera')
  i502.overrideSorting = !!i503[10]
  i502.pixelPerfect = !!i503[11]
  i502.targetDisplay = i503[12]
  i502.overridePixelPerfect = !!i503[13]
  i502.enabled = !!i503[14]
  return i502
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i504 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i505 = data
  i504.m_UiScaleMode = i505[0]
  i504.m_ReferencePixelsPerUnit = i505[1]
  i504.m_ScaleFactor = i505[2]
  i504.m_ReferenceResolution = new pc.Vec2( i505[3], i505[4] )
  i504.m_ScreenMatchMode = i505[5]
  i504.m_MatchWidthOrHeight = i505[6]
  i504.m_PhysicalUnit = i505[7]
  i504.m_FallbackScreenDPI = i505[8]
  i504.m_DefaultSpriteDPI = i505[9]
  i504.m_DynamicPixelsPerUnit = i505[10]
  i504.m_PresetInfoIsWorld = !!i505[11]
  return i504
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i506 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i507 = data
  i506.m_IgnoreReversedGraphics = !!i507[0]
  i506.m_BlockingObjects = i507[1]
  i506.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i507[2] )
  return i506
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i508 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i509 = data
  i508.cullTransparentMesh = !!i509[0]
  return i508
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i510 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i511 = data
  request.r(i511[0], i511[1], 0, i510, 'm_Texture')
  i510.m_UVRect = UnityEngine.Rect.MinMaxRect(i511[2], i511[3], i511[4], i511[5])
  request.r(i511[6], i511[7], 0, i510, 'm_Material')
  i510.m_Maskable = !!i511[8]
  i510.m_Color = new pc.Color(i511[9], i511[10], i511[11], i511[12])
  i510.m_RaycastTarget = !!i511[13]
  i510.m_RaycastPadding = new pc.Vec4( i511[14], i511[15], i511[16], i511[17] )
  return i510
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i512 = root || request.c( 'UnityEngine.UI.Image' )
  var i513 = data
  request.r(i513[0], i513[1], 0, i512, 'm_Sprite')
  i512.m_Type = i513[2]
  i512.m_PreserveAspect = !!i513[3]
  i512.m_FillCenter = !!i513[4]
  i512.m_FillMethod = i513[5]
  i512.m_FillAmount = i513[6]
  i512.m_FillClockwise = !!i513[7]
  i512.m_FillOrigin = i513[8]
  i512.m_UseSpriteMesh = !!i513[9]
  i512.m_PixelsPerUnitMultiplier = i513[10]
  request.r(i513[11], i513[12], 0, i512, 'm_Material')
  i512.m_Maskable = !!i513[13]
  i512.m_Color = new pc.Color(i513[14], i513[15], i513[16], i513[17])
  i512.m_RaycastTarget = !!i513[18]
  i512.m_RaycastPadding = new pc.Vec4( i513[19], i513[20], i513[21], i513[22] )
  return i512
}

Deserializers["UnityEngine.UI.ScrollRect"] = function (request, data, root) {
  var i514 = root || request.c( 'UnityEngine.UI.ScrollRect' )
  var i515 = data
  request.r(i515[0], i515[1], 0, i514, 'm_Content')
  i514.m_Horizontal = !!i515[2]
  i514.m_Vertical = !!i515[3]
  i514.m_MovementType = i515[4]
  i514.m_Elasticity = i515[5]
  i514.m_Inertia = !!i515[6]
  i514.m_DecelerationRate = i515[7]
  i514.m_ScrollSensitivity = i515[8]
  request.r(i515[9], i515[10], 0, i514, 'm_Viewport')
  request.r(i515[11], i515[12], 0, i514, 'm_HorizontalScrollbar')
  request.r(i515[13], i515[14], 0, i514, 'm_VerticalScrollbar')
  i514.m_HorizontalScrollbarVisibility = i515[15]
  i514.m_VerticalScrollbarVisibility = i515[16]
  i514.m_HorizontalScrollbarSpacing = i515[17]
  i514.m_VerticalScrollbarSpacing = i515[18]
  i514.m_OnValueChanged = request.d('UnityEngine.UI.ScrollRect+ScrollRectEvent', i515[19], i514.m_OnValueChanged)
  return i514
}

Deserializers["UnityEngine.UI.ScrollRect+ScrollRectEvent"] = function (request, data, root) {
  var i516 = root || request.c( 'UnityEngine.UI.ScrollRect+ScrollRectEvent' )
  var i517 = data
  i516.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i517[0], i516.m_PersistentCalls)
  return i516
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i518 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i519 = data
  var i521 = i519[0]
  var i520 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i521.length; i += 1) {
    i520.add(request.d('UnityEngine.Events.PersistentCall', i521[i + 0]));
  }
  i518.m_Calls = i520
  return i518
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i524 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i525 = data
  request.r(i525[0], i525[1], 0, i524, 'm_Target')
  i524.m_TargetAssemblyTypeName = i525[2]
  i524.m_MethodName = i525[3]
  i524.m_Mode = i525[4]
  i524.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i525[5], i524.m_Arguments)
  i524.m_CallState = i525[6]
  return i524
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i526 = root || request.c( 'UnityEngine.UI.Button' )
  var i527 = data
  i526.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i527[0], i526.m_OnClick)
  i526.m_Navigation = request.d('UnityEngine.UI.Navigation', i527[1], i526.m_Navigation)
  i526.m_Transition = i527[2]
  i526.m_Colors = request.d('UnityEngine.UI.ColorBlock', i527[3], i526.m_Colors)
  i526.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i527[4], i526.m_SpriteState)
  i526.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i527[5], i526.m_AnimationTriggers)
  i526.m_Interactable = !!i527[6]
  request.r(i527[7], i527[8], 0, i526, 'm_TargetGraphic')
  return i526
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i528 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i529 = data
  i528.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i529[0], i528.m_PersistentCalls)
  return i528
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i530 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i531 = data
  i530.m_Mode = i531[0]
  i530.m_WrapAround = !!i531[1]
  request.r(i531[2], i531[3], 0, i530, 'm_SelectOnUp')
  request.r(i531[4], i531[5], 0, i530, 'm_SelectOnDown')
  request.r(i531[6], i531[7], 0, i530, 'm_SelectOnLeft')
  request.r(i531[8], i531[9], 0, i530, 'm_SelectOnRight')
  return i530
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i532 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i533 = data
  i532.m_NormalColor = new pc.Color(i533[0], i533[1], i533[2], i533[3])
  i532.m_HighlightedColor = new pc.Color(i533[4], i533[5], i533[6], i533[7])
  i532.m_PressedColor = new pc.Color(i533[8], i533[9], i533[10], i533[11])
  i532.m_SelectedColor = new pc.Color(i533[12], i533[13], i533[14], i533[15])
  i532.m_DisabledColor = new pc.Color(i533[16], i533[17], i533[18], i533[19])
  i532.m_ColorMultiplier = i533[20]
  i532.m_FadeDuration = i533[21]
  return i532
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i534 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i535 = data
  request.r(i535[0], i535[1], 0, i534, 'm_HighlightedSprite')
  request.r(i535[2], i535[3], 0, i534, 'm_PressedSprite')
  request.r(i535[4], i535[5], 0, i534, 'm_SelectedSprite')
  request.r(i535[6], i535[7], 0, i534, 'm_DisabledSprite')
  return i534
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i536 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i537 = data
  i536.m_NormalTrigger = i537[0]
  i536.m_HighlightedTrigger = i537[1]
  i536.m_PressedTrigger = i537[2]
  i536.m_SelectedTrigger = i537[3]
  i536.m_DisabledTrigger = i537[4]
  return i536
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i538 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i539 = data
  i538.m_hasFontAssetChanged = !!i539[0]
  request.r(i539[1], i539[2], 0, i538, 'm_baseMaterial')
  i538.m_maskOffset = new pc.Vec4( i539[3], i539[4], i539[5], i539[6] )
  i538.m_text = i539[7]
  i538.m_isRightToLeft = !!i539[8]
  request.r(i539[9], i539[10], 0, i538, 'm_fontAsset')
  request.r(i539[11], i539[12], 0, i538, 'm_sharedMaterial')
  var i541 = i539[13]
  var i540 = []
  for(var i = 0; i < i541.length; i += 2) {
  request.r(i541[i + 0], i541[i + 1], 2, i540, '')
  }
  i538.m_fontSharedMaterials = i540
  request.r(i539[14], i539[15], 0, i538, 'm_fontMaterial')
  var i543 = i539[16]
  var i542 = []
  for(var i = 0; i < i543.length; i += 2) {
  request.r(i543[i + 0], i543[i + 1], 2, i542, '')
  }
  i538.m_fontMaterials = i542
  i538.m_fontColor32 = UnityEngine.Color32.ConstructColor(i539[17], i539[18], i539[19], i539[20])
  i538.m_fontColor = new pc.Color(i539[21], i539[22], i539[23], i539[24])
  i538.m_enableVertexGradient = !!i539[25]
  i538.m_colorMode = i539[26]
  i538.m_fontColorGradient = request.d('TMPro.VertexGradient', i539[27], i538.m_fontColorGradient)
  request.r(i539[28], i539[29], 0, i538, 'm_fontColorGradientPreset')
  request.r(i539[30], i539[31], 0, i538, 'm_spriteAsset')
  i538.m_tintAllSprites = !!i539[32]
  request.r(i539[33], i539[34], 0, i538, 'm_StyleSheet')
  i538.m_TextStyleHashCode = i539[35]
  i538.m_overrideHtmlColors = !!i539[36]
  i538.m_faceColor = UnityEngine.Color32.ConstructColor(i539[37], i539[38], i539[39], i539[40])
  i538.m_fontSize = i539[41]
  i538.m_fontSizeBase = i539[42]
  i538.m_fontWeight = i539[43]
  i538.m_enableAutoSizing = !!i539[44]
  i538.m_fontSizeMin = i539[45]
  i538.m_fontSizeMax = i539[46]
  i538.m_fontStyle = i539[47]
  i538.m_HorizontalAlignment = i539[48]
  i538.m_VerticalAlignment = i539[49]
  i538.m_textAlignment = i539[50]
  i538.m_characterSpacing = i539[51]
  i538.m_wordSpacing = i539[52]
  i538.m_lineSpacing = i539[53]
  i538.m_lineSpacingMax = i539[54]
  i538.m_paragraphSpacing = i539[55]
  i538.m_charWidthMaxAdj = i539[56]
  i538.m_TextWrappingMode = i539[57]
  i538.m_wordWrappingRatios = i539[58]
  i538.m_overflowMode = i539[59]
  request.r(i539[60], i539[61], 0, i538, 'm_linkedTextComponent')
  request.r(i539[62], i539[63], 0, i538, 'parentLinkedComponent')
  i538.m_enableKerning = !!i539[64]
  var i545 = i539[65]
  var i544 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i545.length; i += 1) {
    i544.add(i545[i + 0]);
  }
  i538.m_ActiveFontFeatures = i544
  i538.m_enableExtraPadding = !!i539[66]
  i538.checkPaddingRequired = !!i539[67]
  i538.m_isRichText = !!i539[68]
  i538.m_parseCtrlCharacters = !!i539[69]
  i538.m_isOrthographic = !!i539[70]
  i538.m_isCullingEnabled = !!i539[71]
  i538.m_horizontalMapping = i539[72]
  i538.m_verticalMapping = i539[73]
  i538.m_uvLineOffset = i539[74]
  i538.m_geometrySortingOrder = i539[75]
  i538.m_IsTextObjectScaleStatic = !!i539[76]
  i538.m_VertexBufferAutoSizeReduction = !!i539[77]
  i538.m_useMaxVisibleDescender = !!i539[78]
  i538.m_pageToDisplay = i539[79]
  i538.m_margin = new pc.Vec4( i539[80], i539[81], i539[82], i539[83] )
  i538.m_isUsingLegacyAnimationComponent = !!i539[84]
  i538.m_isVolumetricText = !!i539[85]
  request.r(i539[86], i539[87], 0, i538, 'm_Material')
  i538.m_EmojiFallbackSupport = !!i539[88]
  i538.m_Maskable = !!i539[89]
  i538.m_Color = new pc.Color(i539[90], i539[91], i539[92], i539[93])
  i538.m_RaycastTarget = !!i539[94]
  i538.m_RaycastPadding = new pc.Vec4( i539[95], i539[96], i539[97], i539[98] )
  return i538
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i548 = root || request.c( 'TMPro.VertexGradient' )
  var i549 = data
  i548.topLeft = new pc.Color(i549[0], i549[1], i549[2], i549[3])
  i548.topRight = new pc.Color(i549[4], i549[5], i549[6], i549[7])
  i548.bottomLeft = new pc.Color(i549[8], i549[9], i549[10], i549[11])
  i548.bottomRight = new pc.Color(i549[12], i549[13], i549[14], i549[15])
  return i548
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i552 = root || request.c( 'UnityEngine.UI.Mask' )
  var i553 = data
  i552.m_ShowMaskGraphic = !!i553[0]
  return i552
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i554 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i555 = data
  request.r(i555[0], i555[1], 0, i554, 'clip')
  request.r(i555[2], i555[3], 0, i554, 'outputAudioMixerGroup')
  i554.playOnAwake = !!i555[4]
  i554.loop = !!i555[5]
  i554.time = i555[6]
  i554.volume = i555[7]
  i554.pitch = i555[8]
  i554.enabled = !!i555[9]
  return i554
}

Deserializers["MelonAd.WeaponInventoryPLA"] = function (request, data, root) {
  var i556 = root || request.c( 'MelonAd.WeaponInventoryPLA' )
  var i557 = data
  request.r(i557[0], i557[1], 0, i556, 'BGTexture')
  request.r(i557[2], i557[3], 0, i556, 'BGM')
  i556.EndTime = i557[4]
  request.r(i557[5], i557[6], 0, i556, 'scaler')
  request.r(i557[7], i557[8], 0, i556, 'background')
  request.r(i557[9], i557[10], 0, i556, 'inventoryPanel')
  request.r(i557[11], i557[12], 0, i556, 'header')
  request.r(i557[13], i557[14], 0, i556, 'scroll')
  request.r(i557[15], i557[16], 0, i556, 'viewport')
  request.r(i557[17], i557[18], 0, i556, 'content')
  var i559 = i557[19]
  var i558 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.RectTransform')))
  for(var i = 0; i < i559.length; i += 2) {
  request.r(i559[i + 0], i559[i + 1], 1, i558, '')
  }
  i556.slots = i558
  request.r(i557[20], i557[21], 0, i556, 'tabInventory')
  request.r(i557[22], i557[23], 0, i556, 'tabLab')
  request.r(i557[24], i557[25], 0, i556, 'tabInventoryBg')
  request.r(i557[26], i557[27], 0, i556, 'tabLabBg')
  request.r(i557[28], i557[29], 0, i556, 'tabInventoryLabel')
  request.r(i557[30], i557[31], 0, i556, 'tabLabLabel')
  request.r(i557[32], i557[33], 0, i556, 'tabOnSprite')
  request.r(i557[34], i557[35], 0, i556, 'tabOffSprite')
  i556.tabOnText = new pc.Color(i557[36], i557[37], i557[38], i557[39])
  i556.tabOffText = new pc.Color(i557[40], i557[41], i557[42], i557[43])
  i556.startOnLab = !!i557[44]
  request.r(i557[45], i557[46], 0, i556, 'selectFrame')
  i556.selectFrameOutset = i557[47]
  request.r(i557[48], i557[49], 0, i556, 'labContent')
  var i561 = i557[50]
  var i560 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.RectTransform')))
  for(var i = 0; i < i561.length; i += 2) {
  request.r(i561[i + 0], i561[i + 1], 1, i560, '')
  }
  i556.labItems = i560
  var i563 = i557[51]
  var i562 = new (System.Collections.Generic.List$1(Bridge.ns('System.Boolean')))
  for(var i = 0; i < i563.length; i += 1) {
    i562.add(!!i563[i + 0]);
  }
  i556.labIsHeader = i562
  i556.sectionHeaderHeight = i557[52]
  request.r(i557[53], i557[54], 0, i556, 'ctaArea')
  request.r(i557[55], i557[56], 0, i556, 'title')
  request.r(i557[57], i557[58], 0, i556, 'startButton')
  request.r(i557[59], i557[60], 0, i556, 'startLabel')
  request.r(i557[61], i557[62], 0, i556, 'bgmSource')
  request.r(i557[63], i557[64], 0, i556, 'safeRoot')
  i556.minTopPortrait = i557[65]
  i556.minBottomPortrait = i557[66]
  i556.minSideLandscape = i557[67]
  i556.minBottomLandscape = i557[68]
  i556.targetCell = i557[69]
  i556.targetCellLandscape = i557[70]
  i556.gap = i557[71]
  i556.pad = i557[72]
  i556.nameHeight = i557[73]
  i556.minColumns = i557[74]
  i556.maxColumns = i557[75]
  request.r(i557[76], i557[77], 0, i556, 'hand')
  request.r(i557[78], i557[79], 0, i556, 'handImage')
  i556.handSwipeUp = !!i557[80]
  i556.hintDelay = i557[81]
  i556.idleRepeat = i557[82]
  i556.loopPause = i557[83]
  i556.hintDistance = i557[84]
  var i565 = i557[85]
  var i564 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.AudioSource')))
  for(var i = 0; i < i565.length; i += 2) {
  request.r(i565[i + 0], i565[i + 1], 1, i564, '')
  }
  i556.sfxSources = i564
  request.r(i557[86], i557[87], 0, i556, 'clickSfx')
  request.r(i557[88], i557[89], 0, i556, 'selectSfx')
  i556.bgmVolume = i557[90]
  i556.sfxVolume = i557[91]
  return i556
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i572 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i573 = data
  i572.ambientIntensity = i573[0]
  i572.reflectionIntensity = i573[1]
  i572.ambientMode = i573[2]
  i572.ambientLight = new pc.Color(i573[3], i573[4], i573[5], i573[6])
  i572.ambientSkyColor = new pc.Color(i573[7], i573[8], i573[9], i573[10])
  i572.ambientGroundColor = new pc.Color(i573[11], i573[12], i573[13], i573[14])
  i572.ambientEquatorColor = new pc.Color(i573[15], i573[16], i573[17], i573[18])
  i572.fogColor = new pc.Color(i573[19], i573[20], i573[21], i573[22])
  i572.fogEndDistance = i573[23]
  i572.fogStartDistance = i573[24]
  i572.fogDensity = i573[25]
  i572.fog = !!i573[26]
  request.r(i573[27], i573[28], 0, i572, 'skybox')
  i572.fogMode = i573[29]
  var i575 = i573[30]
  var i574 = []
  for(var i = 0; i < i575.length; i += 1) {
    i574.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i575[i + 0]) );
  }
  i572.lightmaps = i574
  i572.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i573[31], i572.lightProbes)
  i572.lightmapsMode = i573[32]
  i572.mixedBakeMode = i573[33]
  i572.environmentLightingMode = i573[34]
  i572.ambientProbe = new pc.SphericalHarmonicsL2(i573[35])
  request.r(i573[36], i573[37], 0, i572, 'customReflection')
  request.r(i573[38], i573[39], 0, i572, 'defaultReflection')
  i572.defaultReflectionMode = i573[40]
  i572.defaultReflectionResolution = i573[41]
  i572.sunLightObjectId = i573[42]
  i572.pixelLightCount = i573[43]
  i572.defaultReflectionHDR = !!i573[44]
  i572.hasLightDataAsset = !!i573[45]
  i572.hasManualGenerate = !!i573[46]
  return i572
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i578 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i579 = data
  request.r(i579[0], i579[1], 0, i578, 'lightmapColor')
  request.r(i579[2], i579[3], 0, i578, 'lightmapDirection')
  request.r(i579[4], i579[5], 0, i578, 'shadowMask')
  return i578
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i580 = root || new UnityEngine.LightProbes()
  var i581 = data
  return i580
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i588 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i589 = data
  var i591 = i589[0]
  var i590 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i591.length; i += 1) {
    i590.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i591[i + 0]));
  }
  i588.ShaderCompilationErrors = i590
  i588.name = i589[1]
  i588.guid = i589[2]
  var i593 = i589[3]
  var i592 = []
  for(var i = 0; i < i593.length; i += 1) {
    i592.push( i593[i + 0] );
  }
  i588.shaderDefinedKeywords = i592
  var i595 = i589[4]
  var i594 = []
  for(var i = 0; i < i595.length; i += 1) {
    i594.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i595[i + 0]) );
  }
  i588.passes = i594
  var i597 = i589[5]
  var i596 = []
  for(var i = 0; i < i597.length; i += 1) {
    i596.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i597[i + 0]) );
  }
  i588.usePasses = i596
  var i599 = i589[6]
  var i598 = []
  for(var i = 0; i < i599.length; i += 1) {
    i598.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i599[i + 0]) );
  }
  i588.defaultParameterValues = i598
  request.r(i589[7], i589[8], 0, i588, 'unityFallbackShader')
  i588.readDepth = !!i589[9]
  i588.hasDepthOnlyPass = !!i589[10]
  i588.isCreatedByShaderGraph = !!i589[11]
  i588.disableBatching = !!i589[12]
  i588.compiled = !!i589[13]
  return i588
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i602 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i603 = data
  i602.shaderName = i603[0]
  i602.errorMessage = i603[1]
  return i602
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i608 = root || new pc.UnityShaderPass()
  var i609 = data
  i608.id = i609[0]
  i608.subShaderIndex = i609[1]
  i608.name = i609[2]
  i608.passType = i609[3]
  i608.grabPassTextureName = i609[4]
  i608.usePass = !!i609[5]
  i608.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i609[6], i608.zTest)
  i608.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i609[7], i608.zWrite)
  i608.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i609[8], i608.culling)
  i608.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i609[9], i608.blending)
  i608.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i609[10], i608.alphaBlending)
  i608.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i609[11], i608.colorWriteMask)
  i608.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i609[12], i608.offsetUnits)
  i608.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i609[13], i608.offsetFactor)
  i608.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i609[14], i608.stencilRef)
  i608.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i609[15], i608.stencilReadMask)
  i608.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i609[16], i608.stencilWriteMask)
  i608.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i609[17], i608.stencilOp)
  i608.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i609[18], i608.stencilOpFront)
  i608.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i609[19], i608.stencilOpBack)
  var i611 = i609[20]
  var i610 = []
  for(var i = 0; i < i611.length; i += 1) {
    i610.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i611[i + 0]) );
  }
  i608.tags = i610
  var i613 = i609[21]
  var i612 = []
  for(var i = 0; i < i613.length; i += 1) {
    i612.push( i613[i + 0] );
  }
  i608.passDefinedKeywords = i612
  var i615 = i609[22]
  var i614 = []
  for(var i = 0; i < i615.length; i += 1) {
    i614.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i615[i + 0]) );
  }
  i608.passDefinedKeywordGroups = i614
  var i617 = i609[23]
  var i616 = []
  for(var i = 0; i < i617.length; i += 1) {
    i616.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i617[i + 0]) );
  }
  i608.variants = i616
  var i619 = i609[24]
  var i618 = []
  for(var i = 0; i < i619.length; i += 1) {
    i618.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i619[i + 0]) );
  }
  i608.excludedVariants = i618
  i608.hasDepthReader = !!i609[25]
  return i608
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i620 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i621 = data
  i620.val = i621[0]
  i620.name = i621[1]
  return i620
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i622 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i623 = data
  i622.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i623[0], i622.src)
  i622.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i623[1], i622.dst)
  i622.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i623[2], i622.op)
  return i622
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i624 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i625 = data
  i624.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i625[0], i624.pass)
  i624.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i625[1], i624.fail)
  i624.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i625[2], i624.zFail)
  i624.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i625[3], i624.comp)
  return i624
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i628 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i629 = data
  i628.name = i629[0]
  i628.value = i629[1]
  return i628
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i632 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i633 = data
  var i635 = i633[0]
  var i634 = []
  for(var i = 0; i < i635.length; i += 1) {
    i634.push( i635[i + 0] );
  }
  i632.keywords = i634
  i632.hasDiscard = !!i633[1]
  return i632
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i638 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i639 = data
  i638.passId = i639[0]
  i638.subShaderIndex = i639[1]
  var i641 = i639[2]
  var i640 = []
  for(var i = 0; i < i641.length; i += 1) {
    i640.push( i641[i + 0] );
  }
  i638.keywords = i640
  i638.vertexProgram = i639[3]
  i638.fragmentProgram = i639[4]
  i638.exportedForWebGl2 = !!i639[5]
  i638.readDepth = !!i639[6]
  return i638
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i644 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i645 = data
  request.r(i645[0], i645[1], 0, i644, 'shader')
  i644.pass = i645[2]
  return i644
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i648 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i649 = data
  i648.name = i649[0]
  i648.type = i649[1]
  i648.value = new pc.Vec4( i649[2], i649[3], i649[4], i649[5] )
  i648.textureValue = i649[6]
  i648.shaderPropertyFlag = i649[7]
  return i648
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i650 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i651 = data
  i650.name = i651[0]
  request.r(i651[1], i651[2], 0, i650, 'texture')
  i650.aabb = i651[3]
  i650.vertices = i651[4]
  i650.triangles = i651[5]
  i650.textureRect = UnityEngine.Rect.MinMaxRect(i651[6], i651[7], i651[8], i651[9])
  i650.packedRect = UnityEngine.Rect.MinMaxRect(i651[10], i651[11], i651[12], i651[13])
  i650.border = new pc.Vec4( i651[14], i651[15], i651[16], i651[17] )
  i650.transparency = i651[18]
  i650.bounds = i651[19]
  i650.pixelsPerUnit = i651[20]
  i650.textureWidth = i651[21]
  i650.textureHeight = i651[22]
  i650.nativeSize = new pc.Vec2( i651[23], i651[24] )
  i650.pivot = new pc.Vec2( i651[25], i651[26] )
  i650.textureRectOffset = new pc.Vec2( i651[27], i651[28] )
  return i650
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i652 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i653 = data
  i652.name = i653[0]
  return i652
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i654 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i655 = data
  i654.name = i655[0]
  i654.ascent = i655[1]
  i654.originalLineHeight = i655[2]
  i654.fontSize = i655[3]
  var i657 = i655[4]
  var i656 = []
  for(var i = 0; i < i657.length; i += 1) {
    i656.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i657[i + 0]) );
  }
  i654.characterInfo = i656
  request.r(i655[5], i655[6], 0, i654, 'texture')
  i654.originalFontSize = i655[7]
  return i654
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i660 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i661 = data
  i660.index = i661[0]
  i660.advance = i661[1]
  i660.bearing = i661[2]
  i660.glyphWidth = i661[3]
  i660.glyphHeight = i661[4]
  i660.minX = i661[5]
  i660.maxX = i661[6]
  i660.minY = i661[7]
  i660.maxY = i661[8]
  i660.uvBottomLeftX = i661[9]
  i660.uvBottomLeftY = i661[10]
  i660.uvBottomRightX = i661[11]
  i660.uvBottomRightY = i661[12]
  i660.uvTopLeftX = i661[13]
  i660.uvTopLeftY = i661[14]
  i660.uvTopRightX = i661[15]
  i660.uvTopRightY = i661[16]
  return i660
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i662 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i663 = data
  i662.name = i663[0]
  i662.bytes64 = i663[1]
  i662.data = i663[2]
  return i662
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i664 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i665 = data
  i664.normalStyle = i665[0]
  i664.normalSpacingOffset = i665[1]
  i664.boldStyle = i665[2]
  i664.boldSpacing = i665[3]
  i664.italicStyle = i665[4]
  i664.tabSize = i665[5]
  request.r(i665[6], i665[7], 0, i664, 'atlas')
  i664.m_SourceFontFileGUID = i665[8]
  i664.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i665[9], i664.m_CreationSettings)
  request.r(i665[10], i665[11], 0, i664, 'm_SourceFontFile')
  i664.m_SourceFontFilePath = i665[12]
  i664.m_AtlasPopulationMode = i665[13]
  i664.InternalDynamicOS = !!i665[14]
  var i667 = i665[15]
  var i666 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i667.length; i += 1) {
    i666.add(request.d('UnityEngine.TextCore.Glyph', i667[i + 0]));
  }
  i664.m_GlyphTable = i666
  var i669 = i665[16]
  var i668 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i669.length; i += 1) {
    i668.add(request.d('TMPro.TMP_Character', i669[i + 0]));
  }
  i664.m_CharacterTable = i668
  var i671 = i665[17]
  var i670 = []
  for(var i = 0; i < i671.length; i += 2) {
  request.r(i671[i + 0], i671[i + 1], 2, i670, '')
  }
  i664.m_AtlasTextures = i670
  i664.m_AtlasTextureIndex = i665[18]
  i664.m_IsMultiAtlasTexturesEnabled = !!i665[19]
  i664.m_GetFontFeatures = !!i665[20]
  i664.m_ClearDynamicDataOnBuild = !!i665[21]
  i664.m_AtlasWidth = i665[22]
  i664.m_AtlasHeight = i665[23]
  i664.m_AtlasPadding = i665[24]
  i664.m_AtlasRenderMode = i665[25]
  var i673 = i665[26]
  var i672 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i673.length; i += 1) {
    i672.add(request.d('UnityEngine.TextCore.GlyphRect', i673[i + 0]));
  }
  i664.m_UsedGlyphRects = i672
  var i675 = i665[27]
  var i674 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i675.length; i += 1) {
    i674.add(request.d('UnityEngine.TextCore.GlyphRect', i675[i + 0]));
  }
  i664.m_FreeGlyphRects = i674
  i664.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i665[28], i664.m_FontFeatureTable)
  i664.m_ShouldReimportFontFeatures = !!i665[29]
  var i677 = i665[30]
  var i676 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i677.length; i += 2) {
  request.r(i677[i + 0], i677[i + 1], 1, i676, '')
  }
  i664.m_FallbackFontAssetTable = i676
  var i679 = i665[31]
  var i678 = []
  for(var i = 0; i < i679.length; i += 1) {
    i678.push( request.d('TMPro.TMP_FontWeightPair', i679[i + 0]) );
  }
  i664.m_FontWeightTable = i678
  var i681 = i665[32]
  var i680 = []
  for(var i = 0; i < i681.length; i += 1) {
    i680.push( request.d('TMPro.TMP_FontWeightPair', i681[i + 0]) );
  }
  i664.fontWeights = i680
  i664.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i665[33], i664.m_fontInfo)
  var i683 = i665[34]
  var i682 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i683.length; i += 1) {
    i682.add(request.d('TMPro.TMP_Glyph', i683[i + 0]));
  }
  i664.m_glyphInfoList = i682
  i664.m_KerningTable = request.d('TMPro.KerningTable', i665[35], i664.m_KerningTable)
  var i685 = i665[36]
  var i684 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i685.length; i += 2) {
  request.r(i685[i + 0], i685[i + 1], 1, i684, '')
  }
  i664.fallbackFontAssets = i684
  i664.m_Version = i665[37]
  i664.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i665[38], i664.m_FaceInfo)
  request.r(i665[39], i665[40], 0, i664, 'm_Material')
  return i664
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i686 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i687 = data
  i686.sourceFontFileName = i687[0]
  i686.sourceFontFileGUID = i687[1]
  i686.faceIndex = i687[2]
  i686.pointSizeSamplingMode = i687[3]
  i686.pointSize = i687[4]
  i686.padding = i687[5]
  i686.paddingMode = i687[6]
  i686.packingMode = i687[7]
  i686.atlasWidth = i687[8]
  i686.atlasHeight = i687[9]
  i686.characterSetSelectionMode = i687[10]
  i686.characterSequence = i687[11]
  i686.referencedFontAssetGUID = i687[12]
  i686.referencedTextAssetGUID = i687[13]
  i686.fontStyle = i687[14]
  i686.fontStyleModifier = i687[15]
  i686.renderMode = i687[16]
  i686.includeFontFeatures = !!i687[17]
  return i686
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i690 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i691 = data
  i690.m_Index = i691[0]
  i690.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i691[1], i690.m_Metrics)
  i690.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i691[2], i690.m_GlyphRect)
  i690.m_Scale = i691[3]
  i690.m_AtlasIndex = i691[4]
  i690.m_ClassDefinitionType = i691[5]
  return i690
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i692 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i693 = data
  i692.m_Width = i693[0]
  i692.m_Height = i693[1]
  i692.m_HorizontalBearingX = i693[2]
  i692.m_HorizontalBearingY = i693[3]
  i692.m_HorizontalAdvance = i693[4]
  return i692
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i694 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i695 = data
  i694.m_X = i695[0]
  i694.m_Y = i695[1]
  i694.m_Width = i695[2]
  i694.m_Height = i695[3]
  return i694
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i698 = root || request.c( 'TMPro.TMP_Character' )
  var i699 = data
  i698.m_ElementType = i699[0]
  i698.m_Unicode = i699[1]
  i698.m_GlyphIndex = i699[2]
  i698.m_Scale = i699[3]
  return i698
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i704 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i705 = data
  var i707 = i705[0]
  var i706 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i707.length; i += 1) {
    i706.add(request.d('TMPro.MultipleSubstitutionRecord', i707[i + 0]));
  }
  i704.m_MultipleSubstitutionRecords = i706
  var i709 = i705[1]
  var i708 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i709.length; i += 1) {
    i708.add(request.d('TMPro.LigatureSubstitutionRecord', i709[i + 0]));
  }
  i704.m_LigatureSubstitutionRecords = i708
  var i711 = i705[2]
  var i710 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i711.length; i += 1) {
    i710.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i711[i + 0]));
  }
  i704.m_GlyphPairAdjustmentRecords = i710
  var i713 = i705[3]
  var i712 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i713.length; i += 1) {
    i712.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i713[i + 0]));
  }
  i704.m_MarkToBaseAdjustmentRecords = i712
  var i715 = i705[4]
  var i714 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i715.length; i += 1) {
    i714.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i715[i + 0]));
  }
  i704.m_MarkToMarkAdjustmentRecords = i714
  return i704
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i718 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i719 = data
  i718.m_TargetGlyphID = i719[0]
  i718.m_SubstituteGlyphIDs = i719[1]
  return i718
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i722 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i723 = data
  i722.m_ComponentGlyphIDs = i723[0]
  i722.m_LigatureGlyphID = i723[1]
  return i722
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i726 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i727 = data
  i726.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i727[0], i726.m_FirstAdjustmentRecord)
  i726.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i727[1], i726.m_SecondAdjustmentRecord)
  i726.m_FeatureLookupFlags = i727[2]
  return i726
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i730 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i731 = data
  i730.m_BaseGlyphID = i731[0]
  i730.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i731[1], i730.m_BaseGlyphAnchorPoint)
  i730.m_MarkGlyphID = i731[2]
  i730.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i731[3], i730.m_MarkPositionAdjustment)
  return i730
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i734 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i735 = data
  i734.m_BaseMarkGlyphID = i735[0]
  i734.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i735[1], i734.m_BaseMarkGlyphAnchorPoint)
  i734.m_CombiningMarkGlyphID = i735[2]
  i734.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i735[3], i734.m_CombiningMarkPositionAdjustment)
  return i734
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i740 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i741 = data
  request.r(i741[0], i741[1], 0, i740, 'regularTypeface')
  request.r(i741[2], i741[3], 0, i740, 'italicTypeface')
  return i740
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i742 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i743 = data
  i742.Name = i743[0]
  i742.PointSize = i743[1]
  i742.Scale = i743[2]
  i742.CharacterCount = i743[3]
  i742.LineHeight = i743[4]
  i742.Baseline = i743[5]
  i742.Ascender = i743[6]
  i742.CapHeight = i743[7]
  i742.Descender = i743[8]
  i742.CenterLine = i743[9]
  i742.SuperscriptOffset = i743[10]
  i742.SubscriptOffset = i743[11]
  i742.SubSize = i743[12]
  i742.Underline = i743[13]
  i742.UnderlineThickness = i743[14]
  i742.strikethrough = i743[15]
  i742.strikethroughThickness = i743[16]
  i742.TabWidth = i743[17]
  i742.Padding = i743[18]
  i742.AtlasWidth = i743[19]
  i742.AtlasHeight = i743[20]
  return i742
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i746 = root || request.c( 'TMPro.TMP_Glyph' )
  var i747 = data
  i746.id = i747[0]
  i746.x = i747[1]
  i746.y = i747[2]
  i746.width = i747[3]
  i746.height = i747[4]
  i746.xOffset = i747[5]
  i746.yOffset = i747[6]
  i746.xAdvance = i747[7]
  i746.scale = i747[8]
  return i746
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i748 = root || request.c( 'TMPro.KerningTable' )
  var i749 = data
  var i751 = i749[0]
  var i750 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i751.length; i += 1) {
    i750.add(request.d('TMPro.KerningPair', i751[i + 0]));
  }
  i748.kerningPairs = i750
  return i748
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i754 = root || request.c( 'TMPro.KerningPair' )
  var i755 = data
  i754.xOffset = i755[0]
  i754.m_FirstGlyph = i755[1]
  i754.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i755[2], i754.m_FirstGlyphAdjustments)
  i754.m_SecondGlyph = i755[3]
  i754.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i755[4], i754.m_SecondGlyphAdjustments)
  i754.m_IgnoreSpacingAdjustments = !!i755[5]
  return i754
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i756 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i757 = data
  i756.m_FaceIndex = i757[0]
  i756.m_FamilyName = i757[1]
  i756.m_StyleName = i757[2]
  i756.m_PointSize = i757[3]
  i756.m_Scale = i757[4]
  i756.m_UnitsPerEM = i757[5]
  i756.m_LineHeight = i757[6]
  i756.m_AscentLine = i757[7]
  i756.m_CapLine = i757[8]
  i756.m_MeanLine = i757[9]
  i756.m_Baseline = i757[10]
  i756.m_DescentLine = i757[11]
  i756.m_SuperscriptOffset = i757[12]
  i756.m_SuperscriptSize = i757[13]
  i756.m_SubscriptOffset = i757[14]
  i756.m_SubscriptSize = i757[15]
  i756.m_UnderlineOffset = i757[16]
  i756.m_UnderlineThickness = i757[17]
  i756.m_StrikethroughOffset = i757[18]
  i756.m_StrikethroughThickness = i757[19]
  i756.m_TabWidth = i757[20]
  return i756
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i758 = root || request.c( 'TMPro.TMP_Settings' )
  var i759 = data
  i758.assetVersion = i759[0]
  i758.m_TextWrappingMode = i759[1]
  i758.m_enableKerning = !!i759[2]
  var i761 = i759[3]
  var i760 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i761.length; i += 1) {
    i760.add(i761[i + 0]);
  }
  i758.m_ActiveFontFeatures = i760
  i758.m_enableExtraPadding = !!i759[4]
  i758.m_enableTintAllSprites = !!i759[5]
  i758.m_enableParseEscapeCharacters = !!i759[6]
  i758.m_EnableRaycastTarget = !!i759[7]
  i758.m_GetFontFeaturesAtRuntime = !!i759[8]
  i758.m_missingGlyphCharacter = i759[9]
  i758.m_ClearDynamicDataOnBuild = !!i759[10]
  i758.m_warningsDisabled = !!i759[11]
  request.r(i759[12], i759[13], 0, i758, 'm_defaultFontAsset')
  i758.m_defaultFontAssetPath = i759[14]
  i758.m_defaultFontSize = i759[15]
  i758.m_defaultAutoSizeMinRatio = i759[16]
  i758.m_defaultAutoSizeMaxRatio = i759[17]
  i758.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i759[18], i759[19] )
  i758.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i759[20], i759[21] )
  i758.m_autoSizeTextContainer = !!i759[22]
  i758.m_IsTextObjectScaleStatic = !!i759[23]
  var i763 = i759[24]
  var i762 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i763.length; i += 2) {
  request.r(i763[i + 0], i763[i + 1], 1, i762, '')
  }
  i758.m_fallbackFontAssets = i762
  i758.m_matchMaterialPreset = !!i759[25]
  i758.m_HideSubTextObjects = !!i759[26]
  request.r(i759[27], i759[28], 0, i758, 'm_defaultSpriteAsset')
  i758.m_defaultSpriteAssetPath = i759[29]
  i758.m_enableEmojiSupport = !!i759[30]
  i758.m_MissingCharacterSpriteUnicode = i759[31]
  var i765 = i759[32]
  var i764 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i765.length; i += 2) {
  request.r(i765[i + 0], i765[i + 1], 1, i764, '')
  }
  i758.m_EmojiFallbackTextAssets = i764
  i758.m_defaultColorGradientPresetsPath = i759[33]
  request.r(i759[34], i759[35], 0, i758, 'm_defaultStyleSheet')
  i758.m_StyleSheetsResourcePath = i759[36]
  request.r(i759[37], i759[38], 0, i758, 'm_leadingCharacters')
  request.r(i759[39], i759[40], 0, i758, 'm_followingCharacters')
  i758.m_UseModernHangulLineBreakingRules = !!i759[41]
  return i758
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i768 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i769 = data
  i768.m_GlyphIndex = i769[0]
  i768.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i769[1], i768.m_GlyphValueRecord)
  return i768
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i770 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i771 = data
  i770.m_XPlacement = i771[0]
  i770.m_YPlacement = i771[1]
  i770.m_XAdvance = i771[2]
  i770.m_YAdvance = i771[3]
  return i770
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i772 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i773 = data
  request.r(i773[0], i773[1], 0, i772, 'spriteSheet')
  var i775 = i773[2]
  var i774 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i775.length; i += 1) {
    i774.add(request.d('TMPro.TMP_Sprite', i775[i + 0]));
  }
  i772.spriteInfoList = i774
  var i777 = i773[3]
  var i776 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i777.length; i += 2) {
  request.r(i777[i + 0], i777[i + 1], 1, i776, '')
  }
  i772.fallbackSpriteAssets = i776
  var i779 = i773[4]
  var i778 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i779.length; i += 1) {
    i778.add(request.d('TMPro.TMP_SpriteCharacter', i779[i + 0]));
  }
  i772.m_SpriteCharacterTable = i778
  var i781 = i773[5]
  var i780 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i781.length; i += 1) {
    i780.add(request.d('TMPro.TMP_SpriteGlyph', i781[i + 0]));
  }
  i772.m_GlyphTable = i780
  i772.m_Version = i773[6]
  i772.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i773[7], i772.m_FaceInfo)
  request.r(i773[8], i773[9], 0, i772, 'm_Material')
  return i772
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i784 = root || request.c( 'TMPro.TMP_Sprite' )
  var i785 = data
  i784.name = i785[0]
  i784.hashCode = i785[1]
  i784.unicode = i785[2]
  i784.pivot = new pc.Vec2( i785[3], i785[4] )
  request.r(i785[5], i785[6], 0, i784, 'sprite')
  i784.id = i785[7]
  i784.x = i785[8]
  i784.y = i785[9]
  i784.width = i785[10]
  i784.height = i785[11]
  i784.xOffset = i785[12]
  i784.yOffset = i785[13]
  i784.xAdvance = i785[14]
  i784.scale = i785[15]
  return i784
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i790 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i791 = data
  i790.m_Name = i791[0]
  i790.m_ElementType = i791[1]
  i790.m_Unicode = i791[2]
  i790.m_GlyphIndex = i791[3]
  i790.m_Scale = i791[4]
  return i790
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i794 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i795 = data
  request.r(i795[0], i795[1], 0, i794, 'sprite')
  i794.m_Index = i795[2]
  i794.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i795[3], i794.m_Metrics)
  i794.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i795[4], i794.m_GlyphRect)
  i794.m_Scale = i795[5]
  i794.m_AtlasIndex = i795[6]
  i794.m_ClassDefinitionType = i795[7]
  return i794
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i796 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i797 = data
  var i799 = i797[0]
  var i798 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i799.length; i += 1) {
    i798.add(request.d('TMPro.TMP_Style', i799[i + 0]));
  }
  i796.m_StyleList = i798
  return i796
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i802 = root || request.c( 'TMPro.TMP_Style' )
  var i803 = data
  i802.m_Name = i803[0]
  i802.m_HashCode = i803[1]
  i802.m_OpeningDefinition = i803[2]
  i802.m_ClosingDefinition = i803[3]
  i802.m_OpeningTagArray = i803[4]
  i802.m_ClosingTagArray = i803[5]
  return i802
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i804 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i805 = data
  var i807 = i805[0]
  var i806 = []
  for(var i = 0; i < i807.length; i += 1) {
    i806.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i807[i + 0]) );
  }
  i804.files = i806
  i804.componentToPrefabIds = i805[1]
  return i804
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i810 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i811 = data
  i810.path = i811[0]
  request.r(i811[1], i811[2], 0, i810, 'unityObject')
  return i810
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i812 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i813 = data
  var i815 = i813[0]
  var i814 = []
  for(var i = 0; i < i815.length; i += 1) {
    i814.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i815[i + 0]) );
  }
  i812.scriptsExecutionOrder = i814
  var i817 = i813[1]
  var i816 = []
  for(var i = 0; i < i817.length; i += 1) {
    i816.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i817[i + 0]) );
  }
  i812.sortingLayers = i816
  var i819 = i813[2]
  var i818 = []
  for(var i = 0; i < i819.length; i += 1) {
    i818.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i819[i + 0]) );
  }
  i812.cullingLayers = i818
  i812.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i813[3], i812.timeSettings)
  i812.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i813[4], i812.physicsSettings)
  i812.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i813[5], i812.physics2DSettings)
  i812.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i813[6], i812.qualitySettings)
  i812.enableRealtimeShadows = !!i813[7]
  i812.enableAutoInstancing = !!i813[8]
  i812.enableStaticBatching = !!i813[9]
  i812.enableDynamicBatching = !!i813[10]
  i812.usePreservativeDynamicBatching = !!i813[11]
  i812.lightmapEncodingQuality = i813[12]
  i812.desiredColorSpace = i813[13]
  var i821 = i813[14]
  var i820 = []
  for(var i = 0; i < i821.length; i += 1) {
    i820.push( i821[i + 0] );
  }
  i812.allTags = i820
  return i812
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i824 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i825 = data
  i824.name = i825[0]
  i824.value = i825[1]
  return i824
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i828 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i829 = data
  i828.id = i829[0]
  i828.name = i829[1]
  i828.value = i829[2]
  return i828
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i832 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i833 = data
  i832.id = i833[0]
  i832.name = i833[1]
  return i832
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i834 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i835 = data
  i834.fixedDeltaTime = i835[0]
  i834.maximumDeltaTime = i835[1]
  i834.timeScale = i835[2]
  i834.maximumParticleTimestep = i835[3]
  return i834
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i836 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i837 = data
  i836.gravity = new pc.Vec3( i837[0], i837[1], i837[2] )
  i836.defaultSolverIterations = i837[3]
  i836.bounceThreshold = i837[4]
  i836.autoSyncTransforms = !!i837[5]
  i836.autoSimulation = !!i837[6]
  var i839 = i837[7]
  var i838 = []
  for(var i = 0; i < i839.length; i += 1) {
    i838.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i839[i + 0]) );
  }
  i836.collisionMatrix = i838
  return i836
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i842 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i843 = data
  i842.enabled = !!i843[0]
  i842.layerId = i843[1]
  i842.otherLayerId = i843[2]
  return i842
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i844 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i845 = data
  request.r(i845[0], i845[1], 0, i844, 'material')
  i844.gravity = new pc.Vec2( i845[2], i845[3] )
  i844.positionIterations = i845[4]
  i844.velocityIterations = i845[5]
  i844.velocityThreshold = i845[6]
  i844.maxLinearCorrection = i845[7]
  i844.maxAngularCorrection = i845[8]
  i844.maxTranslationSpeed = i845[9]
  i844.maxRotationSpeed = i845[10]
  i844.baumgarteScale = i845[11]
  i844.baumgarteTOIScale = i845[12]
  i844.timeToSleep = i845[13]
  i844.linearSleepTolerance = i845[14]
  i844.angularSleepTolerance = i845[15]
  i844.defaultContactOffset = i845[16]
  i844.autoSimulation = !!i845[17]
  i844.queriesHitTriggers = !!i845[18]
  i844.queriesStartInColliders = !!i845[19]
  i844.callbacksOnDisable = !!i845[20]
  i844.reuseCollisionCallbacks = !!i845[21]
  i844.autoSyncTransforms = !!i845[22]
  var i847 = i845[23]
  var i846 = []
  for(var i = 0; i < i847.length; i += 1) {
    i846.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i847[i + 0]) );
  }
  i844.collisionMatrix = i846
  return i844
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i850 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i851 = data
  i850.enabled = !!i851[0]
  i850.layerId = i851[1]
  i850.otherLayerId = i851[2]
  return i850
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i852 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i853 = data
  var i855 = i853[0]
  var i854 = []
  for(var i = 0; i < i855.length; i += 1) {
    i854.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i855[i + 0]) );
  }
  i852.qualityLevels = i854
  var i857 = i853[1]
  var i856 = []
  for(var i = 0; i < i857.length; i += 1) {
    i856.push( i857[i + 0] );
  }
  i852.names = i856
  i852.shadows = i853[2]
  i852.anisotropicFiltering = i853[3]
  i852.antiAliasing = i853[4]
  i852.lodBias = i853[5]
  i852.shadowCascades = i853[6]
  i852.shadowDistance = i853[7]
  i852.shadowmaskMode = i853[8]
  i852.shadowProjection = i853[9]
  i852.shadowResolution = i853[10]
  i852.softParticles = !!i853[11]
  i852.softVegetation = !!i853[12]
  i852.activeColorSpace = i853[13]
  i852.desiredColorSpace = i853[14]
  i852.masterTextureLimit = i853[15]
  i852.maxQueuedFrames = i853[16]
  i852.particleRaycastBudget = i853[17]
  i852.pixelLightCount = i853[18]
  i852.realtimeReflectionProbes = !!i853[19]
  i852.shadowCascade2Split = i853[20]
  i852.shadowCascade4Split = new pc.Vec3( i853[21], i853[22], i853[23] )
  i852.streamingMipmapsActive = !!i853[24]
  i852.vSyncCount = i853[25]
  i852.asyncUploadBufferSize = i853[26]
  i852.asyncUploadTimeSlice = i853[27]
  i852.billboardsFaceCameraPosition = !!i853[28]
  i852.shadowNearPlaneOffset = i853[29]
  i852.streamingMipmapsMemoryBudget = i853[30]
  i852.maximumLODLevel = i853[31]
  i852.streamingMipmapsAddAllCameras = !!i853[32]
  i852.streamingMipmapsMaxLevelReduction = i853[33]
  i852.streamingMipmapsRenderersPerFrame = i853[34]
  i852.resolutionScalingFixedDPIFactor = i853[35]
  i852.streamingMipmapsMaxFileIORequests = i853[36]
  i852.currentQualityLevel = i853[37]
  return i852
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i860 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i861 = data
  request.r(i861[0], i861[1], 0, i860, 'm_ObjectArgument')
  i860.m_ObjectArgumentAssemblyTypeName = i861[2]
  i860.m_IntArgument = i861[3]
  i860.m_FloatArgument = i861[4]
  i860.m_StringArgument = i861[5]
  i860.m_BoolArgument = !!i861[6]
  return i860
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i862 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i863 = data
  i862.m_XCoordinate = i863[0]
  i862.m_YCoordinate = i863[1]
  return i862
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i864 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i865 = data
  i864.m_XPositionAdjustment = i865[0]
  i864.m_YPositionAdjustment = i865[1]
  return i864
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i866 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i867 = data
  i866.xPlacement = i867[0]
  i866.yPlacement = i867[1]
  i866.xAdvance = i867[2]
  i866.yAdvance = i867[3]
  return i866
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"30":[31],"32":[31],"33":[31],"34":[31],"35":[31],"36":[31],"37":[38],"39":[2],"40":[41],"42":[41],"43":[41],"44":[41],"45":[41],"46":[41],"47":[48],"49":[48],"50":[48],"51":[48],"52":[48],"53":[48],"54":[48],"55":[48],"56":[48],"57":[48],"58":[48],"59":[48],"60":[48],"61":[2],"62":[63],"64":[65],"66":[65],"8":[7],"67":[2],"68":[13],"69":[70],"71":[2],"72":[73],"74":[5],"75":[8],"76":[7],"77":[63,7],"17":[7,11],"78":[7],"79":[11,7],"80":[63],"81":[11,7],"82":[7],"83":[84],"85":[84],"86":[84],"87":[7],"88":[7],"10":[8],"13":[11,7],"89":[7],"9":[8],"90":[7],"91":[7],"92":[7],"93":[7],"94":[7],"95":[7],"96":[7],"20":[7],"97":[7],"12":[11,7],"98":[7],"99":[7],"15":[7],"100":[7],"101":[11,7],"102":[7],"103":[5],"104":[5],"6":[5],"105":[5],"106":[2],"107":[2]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.RawImage","UnityEngine.UI.Image","UnityEngine.Sprite","UnityEngine.UI.ScrollRect","UnityEngine.UI.Button","TMPro.TextMeshProUGUI","TMPro.TMP_FontAsset","UnityEngine.Material","UnityEngine.UI.Mask","UnityEngine.AudioSource","UnityEngine.AudioClip","UnityEngine.MonoBehaviour","MelonAd.WeaponInventoryPLA","TMPro.TMP_Settings","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.Font","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","MelonAd.CameraFit","MelonAd.CtaOverlay","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","UnityEngine.InputSystem.UI.InputSystemUIInputModule","UnityEngine.InputSystem.UI.TrackedDeviceRaycaster","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.Scrollbar","UnityEngine.UI.Slider","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.60f1";

Deserializers.productName = "SRP_V05";

Deserializers.lunaInitializationTime = "10/12/2026 09:00:17";

Deserializers.lunaDaysRunning = "51.9";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2611_HuyNQ_PSF_V08_YenTTH";

Deserializers.lunaAppID = "43647";

Deserializers.projectId = "83336d6262c2dbe44ad1c159a3170903";

Deserializers.packagesInfo = "com.unity.inputsystem: 1.19.0\ncom.unity.ugui: 2.0.0";

Deserializers.externalJsLibraries = "";

Deserializers.androidLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.androidLink?window.$environment.packageConfig.androidLink:'Empty';

Deserializers.iosLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.iosLink?window.$environment.packageConfig.iosLink:'Empty';

Deserializers.base64Enabled = "True";

Deserializers.minifyEnabled = "True";

Deserializers.isForceUncompressed = "False";

Deserializers.isAntiAliasingEnabled = "False";

Deserializers.isRuntimeAnalysisEnabledForCode = "False";

Deserializers.runtimeAnalysisExcludedClassesCount = "1685";

Deserializers.runtimeAnalysisExcludedMethodsCount = "3756";

Deserializers.runtimeAnalysisExcludedModules = "physics3d, particle-system, reflection, mecanim-wasm";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "False";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "StandaloneWindows64";

Deserializers.applicationIdentifier = "com.DefaultCompany.2D-Project";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 24;

Deserializers.linearColorSpace = false;

Deserializers.buildID = "426b58dc-04be-465b-968f-7d8c3491cd5a";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","InputSystem","InputSystem","RunInitialUpdate"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","InputSystem","Plugins","InputForUI","InputSystemProvider","Bootstrap"],["UnityEngine","InputSystem","UI","InputSystemUIInputModule","ResetDefaultActions"],["UnityEngine","InputSystem","InputSystem","RunInitializeInPlayer"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

