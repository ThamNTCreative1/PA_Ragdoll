var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i436 = root || request.c( 'UnityEngine.JointSpring' )
  var i437 = data
  i436.spring = i437[0]
  i436.damper = i437[1]
  i436.targetPosition = i437[2]
  return i436
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i438 = root || request.c( 'UnityEngine.JointMotor' )
  var i439 = data
  i438.m_TargetVelocity = i439[0]
  i438.m_Force = i439[1]
  i438.m_FreeSpin = i439[2]
  return i438
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i440 = root || request.c( 'UnityEngine.JointLimits' )
  var i441 = data
  i440.m_Min = i441[0]
  i440.m_Max = i441[1]
  i440.m_Bounciness = i441[2]
  i440.m_BounceMinVelocity = i441[3]
  i440.m_ContactDistance = i441[4]
  i440.minBounce = i441[5]
  i440.maxBounce = i441[6]
  return i440
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i442 = root || request.c( 'UnityEngine.JointDrive' )
  var i443 = data
  i442.m_PositionSpring = i443[0]
  i442.m_PositionDamper = i443[1]
  i442.m_MaximumForce = i443[2]
  i442.m_UseAcceleration = i443[3]
  return i442
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i444 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i445 = data
  i444.m_Spring = i445[0]
  i444.m_Damper = i445[1]
  return i444
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i446 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i447 = data
  i446.m_Limit = i447[0]
  i446.m_Bounciness = i447[1]
  i446.m_ContactDistance = i447[2]
  return i446
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i448 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i449 = data
  i448.m_ExtremumSlip = i449[0]
  i448.m_ExtremumValue = i449[1]
  i448.m_AsymptoteSlip = i449[2]
  i448.m_AsymptoteValue = i449[3]
  i448.m_Stiffness = i449[4]
  return i448
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i450 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i451 = data
  i450.m_LowerAngle = i451[0]
  i450.m_UpperAngle = i451[1]
  return i450
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i452 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i453 = data
  i452.m_MotorSpeed = i453[0]
  i452.m_MaximumMotorTorque = i453[1]
  return i452
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i454 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i455 = data
  i454.m_DampingRatio = i455[0]
  i454.m_Frequency = i455[1]
  i454.m_Angle = i455[2]
  return i454
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i456 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i457 = data
  i456.m_LowerTranslation = i457[0]
  i456.m_UpperTranslation = i457[1]
  return i456
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i458 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i459 = data
  i458.name = i459[0]
  i458.width = i459[1]
  i458.height = i459[2]
  i458.mipmapCount = i459[3]
  i458.anisoLevel = i459[4]
  i458.filterMode = i459[5]
  i458.hdr = !!i459[6]
  i458.format = i459[7]
  i458.wrapMode = i459[8]
  i458.alphaIsTransparency = !!i459[9]
  i458.alphaSource = i459[10]
  i458.graphicsFormat = i459[11]
  i458.sRGBTexture = !!i459[12]
  i458.desiredColorSpace = i459[13]
  i458.wrapU = i459[14]
  i458.wrapV = i459[15]
  return i458
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i460 = root || new pc.UnityMaterial()
  var i461 = data
  i460.name = i461[0]
  request.r(i461[1], i461[2], 0, i460, 'shader')
  i460.renderQueue = i461[3]
  i460.enableInstancing = !!i461[4]
  var i463 = i461[5]
  var i462 = []
  for(var i = 0; i < i463.length; i += 1) {
    i462.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i463[i + 0]) );
  }
  i460.floatParameters = i462
  var i465 = i461[6]
  var i464 = []
  for(var i = 0; i < i465.length; i += 1) {
    i464.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i465[i + 0]) );
  }
  i460.colorParameters = i464
  var i467 = i461[7]
  var i466 = []
  for(var i = 0; i < i467.length; i += 1) {
    i466.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i467[i + 0]) );
  }
  i460.vectorParameters = i466
  var i469 = i461[8]
  var i468 = []
  for(var i = 0; i < i469.length; i += 1) {
    i468.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i469[i + 0]) );
  }
  i460.textureParameters = i468
  var i471 = i461[9]
  var i470 = []
  for(var i = 0; i < i471.length; i += 1) {
    i470.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i471[i + 0]) );
  }
  i460.materialFlags = i470
  return i460
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i474 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i475 = data
  i474.name = i475[0]
  i474.value = i475[1]
  return i474
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i478 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i479 = data
  i478.name = i479[0]
  i478.value = new pc.Color(i479[1], i479[2], i479[3], i479[4])
  return i478
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i482 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i483 = data
  i482.name = i483[0]
  i482.value = new pc.Vec4( i483[1], i483[2], i483[3], i483[4] )
  return i482
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i486 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i487 = data
  i486.name = i487[0]
  request.r(i487[1], i487[2], 0, i486, 'value')
  return i486
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i490 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i491 = data
  i490.name = i491[0]
  i490.enabled = !!i491[1]
  return i490
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i492 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i493 = data
  i492.name = i493[0]
  i492.index = i493[1]
  i492.startup = !!i493[2]
  return i492
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i494 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i495 = data
  i494.aspect = i495[0]
  i494.orthographic = !!i495[1]
  i494.orthographicSize = i495[2]
  i494.backgroundColor = new pc.Color(i495[3], i495[4], i495[5], i495[6])
  i494.nearClipPlane = i495[7]
  i494.farClipPlane = i495[8]
  i494.fieldOfView = i495[9]
  i494.depth = i495[10]
  i494.clearFlags = i495[11]
  i494.cullingMask = i495[12]
  i494.rect = i495[13]
  request.r(i495[14], i495[15], 0, i494, 'targetTexture')
  i494.usePhysicalProperties = !!i495[16]
  i494.focalLength = i495[17]
  i494.sensorSize = new pc.Vec2( i495[18], i495[19] )
  i494.lensShift = new pc.Vec2( i495[20], i495[21] )
  i494.gateFit = i495[22]
  i494.commandBufferCount = i495[23]
  i494.cameraType = i495[24]
  i494.enabled = !!i495[25]
  return i494
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i496 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i497 = data
  i496.name = i497[0]
  i496.tagId = i497[1]
  i496.enabled = !!i497[2]
  i496.isStatic = !!i497[3]
  i496.layer = i497[4]
  return i496
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i498 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i499 = data
  request.r(i499[0], i499[1], 0, i498, 'm_FirstSelected')
  i498.m_sendNavigationEvents = !!i499[2]
  i498.m_DragThreshold = i499[3]
  return i498
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i500 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i501 = data
  i500.m_HorizontalAxis = i501[0]
  i500.m_VerticalAxis = i501[1]
  i500.m_SubmitButton = i501[2]
  i500.m_CancelButton = i501[3]
  i500.m_InputActionsPerSecond = i501[4]
  i500.m_RepeatDelay = i501[5]
  i500.m_ForceModuleActive = !!i501[6]
  i500.m_SendPointerHoverToParent = !!i501[7]
  return i500
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i502 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i503 = data
  i502.pivot = new pc.Vec2( i503[0], i503[1] )
  i502.anchorMin = new pc.Vec2( i503[2], i503[3] )
  i502.anchorMax = new pc.Vec2( i503[4], i503[5] )
  i502.sizeDelta = new pc.Vec2( i503[6], i503[7] )
  i502.anchoredPosition3D = new pc.Vec3( i503[8], i503[9], i503[10] )
  i502.rotation = new pc.Quat(i503[11], i503[12], i503[13], i503[14])
  i502.scale = new pc.Vec3( i503[15], i503[16], i503[17] )
  return i502
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i504 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i505 = data
  i504.planeDistance = i505[0]
  i504.referencePixelsPerUnit = i505[1]
  i504.isFallbackOverlay = !!i505[2]
  i504.renderMode = i505[3]
  i504.renderOrder = i505[4]
  i504.sortingLayerName = i505[5]
  i504.sortingOrder = i505[6]
  i504.scaleFactor = i505[7]
  request.r(i505[8], i505[9], 0, i504, 'worldCamera')
  i504.overrideSorting = !!i505[10]
  i504.pixelPerfect = !!i505[11]
  i504.targetDisplay = i505[12]
  i504.overridePixelPerfect = !!i505[13]
  i504.enabled = !!i505[14]
  return i504
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i506 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i507 = data
  i506.m_UiScaleMode = i507[0]
  i506.m_ReferencePixelsPerUnit = i507[1]
  i506.m_ScaleFactor = i507[2]
  i506.m_ReferenceResolution = new pc.Vec2( i507[3], i507[4] )
  i506.m_ScreenMatchMode = i507[5]
  i506.m_MatchWidthOrHeight = i507[6]
  i506.m_PhysicalUnit = i507[7]
  i506.m_FallbackScreenDPI = i507[8]
  i506.m_DefaultSpriteDPI = i507[9]
  i506.m_DynamicPixelsPerUnit = i507[10]
  i506.m_PresetInfoIsWorld = !!i507[11]
  return i506
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i508 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i509 = data
  i508.m_IgnoreReversedGraphics = !!i509[0]
  i508.m_BlockingObjects = i509[1]
  i508.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i509[2] )
  return i508
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i510 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i511 = data
  i510.cullTransparentMesh = !!i511[0]
  return i510
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i512 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i513 = data
  request.r(i513[0], i513[1], 0, i512, 'm_Texture')
  i512.m_UVRect = UnityEngine.Rect.MinMaxRect(i513[2], i513[3], i513[4], i513[5])
  request.r(i513[6], i513[7], 0, i512, 'm_Material')
  i512.m_Maskable = !!i513[8]
  i512.m_Color = new pc.Color(i513[9], i513[10], i513[11], i513[12])
  i512.m_RaycastTarget = !!i513[13]
  i512.m_RaycastPadding = new pc.Vec4( i513[14], i513[15], i513[16], i513[17] )
  return i512
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i514 = root || request.c( 'UnityEngine.UI.Image' )
  var i515 = data
  request.r(i515[0], i515[1], 0, i514, 'm_Sprite')
  i514.m_Type = i515[2]
  i514.m_PreserveAspect = !!i515[3]
  i514.m_FillCenter = !!i515[4]
  i514.m_FillMethod = i515[5]
  i514.m_FillAmount = i515[6]
  i514.m_FillClockwise = !!i515[7]
  i514.m_FillOrigin = i515[8]
  i514.m_UseSpriteMesh = !!i515[9]
  i514.m_PixelsPerUnitMultiplier = i515[10]
  request.r(i515[11], i515[12], 0, i514, 'm_Material')
  i514.m_Maskable = !!i515[13]
  i514.m_Color = new pc.Color(i515[14], i515[15], i515[16], i515[17])
  i514.m_RaycastTarget = !!i515[18]
  i514.m_RaycastPadding = new pc.Vec4( i515[19], i515[20], i515[21], i515[22] )
  return i514
}

Deserializers["UnityEngine.UI.ScrollRect"] = function (request, data, root) {
  var i516 = root || request.c( 'UnityEngine.UI.ScrollRect' )
  var i517 = data
  request.r(i517[0], i517[1], 0, i516, 'm_Content')
  i516.m_Horizontal = !!i517[2]
  i516.m_Vertical = !!i517[3]
  i516.m_MovementType = i517[4]
  i516.m_Elasticity = i517[5]
  i516.m_Inertia = !!i517[6]
  i516.m_DecelerationRate = i517[7]
  i516.m_ScrollSensitivity = i517[8]
  request.r(i517[9], i517[10], 0, i516, 'm_Viewport')
  request.r(i517[11], i517[12], 0, i516, 'm_HorizontalScrollbar')
  request.r(i517[13], i517[14], 0, i516, 'm_VerticalScrollbar')
  i516.m_HorizontalScrollbarVisibility = i517[15]
  i516.m_VerticalScrollbarVisibility = i517[16]
  i516.m_HorizontalScrollbarSpacing = i517[17]
  i516.m_VerticalScrollbarSpacing = i517[18]
  i516.m_OnValueChanged = request.d('UnityEngine.UI.ScrollRect+ScrollRectEvent', i517[19], i516.m_OnValueChanged)
  return i516
}

Deserializers["UnityEngine.UI.ScrollRect+ScrollRectEvent"] = function (request, data, root) {
  var i518 = root || request.c( 'UnityEngine.UI.ScrollRect+ScrollRectEvent' )
  var i519 = data
  i518.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i519[0], i518.m_PersistentCalls)
  return i518
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i520 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i521 = data
  var i523 = i521[0]
  var i522 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i523.length; i += 1) {
    i522.add(request.d('UnityEngine.Events.PersistentCall', i523[i + 0]));
  }
  i520.m_Calls = i522
  return i520
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i526 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i527 = data
  request.r(i527[0], i527[1], 0, i526, 'm_Target')
  i526.m_TargetAssemblyTypeName = i527[2]
  i526.m_MethodName = i527[3]
  i526.m_Mode = i527[4]
  i526.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i527[5], i526.m_Arguments)
  i526.m_CallState = i527[6]
  return i526
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i528 = root || request.c( 'UnityEngine.UI.Button' )
  var i529 = data
  i528.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i529[0], i528.m_OnClick)
  i528.m_Navigation = request.d('UnityEngine.UI.Navigation', i529[1], i528.m_Navigation)
  i528.m_Transition = i529[2]
  i528.m_Colors = request.d('UnityEngine.UI.ColorBlock', i529[3], i528.m_Colors)
  i528.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i529[4], i528.m_SpriteState)
  i528.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i529[5], i528.m_AnimationTriggers)
  i528.m_Interactable = !!i529[6]
  request.r(i529[7], i529[8], 0, i528, 'm_TargetGraphic')
  return i528
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i530 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i531 = data
  i530.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i531[0], i530.m_PersistentCalls)
  return i530
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i532 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i533 = data
  i532.m_Mode = i533[0]
  i532.m_WrapAround = !!i533[1]
  request.r(i533[2], i533[3], 0, i532, 'm_SelectOnUp')
  request.r(i533[4], i533[5], 0, i532, 'm_SelectOnDown')
  request.r(i533[6], i533[7], 0, i532, 'm_SelectOnLeft')
  request.r(i533[8], i533[9], 0, i532, 'm_SelectOnRight')
  return i532
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i534 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i535 = data
  i534.m_NormalColor = new pc.Color(i535[0], i535[1], i535[2], i535[3])
  i534.m_HighlightedColor = new pc.Color(i535[4], i535[5], i535[6], i535[7])
  i534.m_PressedColor = new pc.Color(i535[8], i535[9], i535[10], i535[11])
  i534.m_SelectedColor = new pc.Color(i535[12], i535[13], i535[14], i535[15])
  i534.m_DisabledColor = new pc.Color(i535[16], i535[17], i535[18], i535[19])
  i534.m_ColorMultiplier = i535[20]
  i534.m_FadeDuration = i535[21]
  return i534
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i536 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i537 = data
  request.r(i537[0], i537[1], 0, i536, 'm_HighlightedSprite')
  request.r(i537[2], i537[3], 0, i536, 'm_PressedSprite')
  request.r(i537[4], i537[5], 0, i536, 'm_SelectedSprite')
  request.r(i537[6], i537[7], 0, i536, 'm_DisabledSprite')
  return i536
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i538 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i539 = data
  i538.m_NormalTrigger = i539[0]
  i538.m_HighlightedTrigger = i539[1]
  i538.m_PressedTrigger = i539[2]
  i538.m_SelectedTrigger = i539[3]
  i538.m_DisabledTrigger = i539[4]
  return i538
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i540 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i541 = data
  i540.m_hasFontAssetChanged = !!i541[0]
  request.r(i541[1], i541[2], 0, i540, 'm_baseMaterial')
  i540.m_maskOffset = new pc.Vec4( i541[3], i541[4], i541[5], i541[6] )
  i540.m_text = i541[7]
  i540.m_isRightToLeft = !!i541[8]
  request.r(i541[9], i541[10], 0, i540, 'm_fontAsset')
  request.r(i541[11], i541[12], 0, i540, 'm_sharedMaterial')
  var i543 = i541[13]
  var i542 = []
  for(var i = 0; i < i543.length; i += 2) {
  request.r(i543[i + 0], i543[i + 1], 2, i542, '')
  }
  i540.m_fontSharedMaterials = i542
  request.r(i541[14], i541[15], 0, i540, 'm_fontMaterial')
  var i545 = i541[16]
  var i544 = []
  for(var i = 0; i < i545.length; i += 2) {
  request.r(i545[i + 0], i545[i + 1], 2, i544, '')
  }
  i540.m_fontMaterials = i544
  i540.m_fontColor32 = UnityEngine.Color32.ConstructColor(i541[17], i541[18], i541[19], i541[20])
  i540.m_fontColor = new pc.Color(i541[21], i541[22], i541[23], i541[24])
  i540.m_enableVertexGradient = !!i541[25]
  i540.m_colorMode = i541[26]
  i540.m_fontColorGradient = request.d('TMPro.VertexGradient', i541[27], i540.m_fontColorGradient)
  request.r(i541[28], i541[29], 0, i540, 'm_fontColorGradientPreset')
  request.r(i541[30], i541[31], 0, i540, 'm_spriteAsset')
  i540.m_tintAllSprites = !!i541[32]
  request.r(i541[33], i541[34], 0, i540, 'm_StyleSheet')
  i540.m_TextStyleHashCode = i541[35]
  i540.m_overrideHtmlColors = !!i541[36]
  i540.m_faceColor = UnityEngine.Color32.ConstructColor(i541[37], i541[38], i541[39], i541[40])
  i540.m_fontSize = i541[41]
  i540.m_fontSizeBase = i541[42]
  i540.m_fontWeight = i541[43]
  i540.m_enableAutoSizing = !!i541[44]
  i540.m_fontSizeMin = i541[45]
  i540.m_fontSizeMax = i541[46]
  i540.m_fontStyle = i541[47]
  i540.m_HorizontalAlignment = i541[48]
  i540.m_VerticalAlignment = i541[49]
  i540.m_textAlignment = i541[50]
  i540.m_characterSpacing = i541[51]
  i540.m_wordSpacing = i541[52]
  i540.m_lineSpacing = i541[53]
  i540.m_lineSpacingMax = i541[54]
  i540.m_paragraphSpacing = i541[55]
  i540.m_charWidthMaxAdj = i541[56]
  i540.m_TextWrappingMode = i541[57]
  i540.m_wordWrappingRatios = i541[58]
  i540.m_overflowMode = i541[59]
  request.r(i541[60], i541[61], 0, i540, 'm_linkedTextComponent')
  request.r(i541[62], i541[63], 0, i540, 'parentLinkedComponent')
  i540.m_enableKerning = !!i541[64]
  var i547 = i541[65]
  var i546 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i547.length; i += 1) {
    i546.add(i547[i + 0]);
  }
  i540.m_ActiveFontFeatures = i546
  i540.m_enableExtraPadding = !!i541[66]
  i540.checkPaddingRequired = !!i541[67]
  i540.m_isRichText = !!i541[68]
  i540.m_parseCtrlCharacters = !!i541[69]
  i540.m_isOrthographic = !!i541[70]
  i540.m_isCullingEnabled = !!i541[71]
  i540.m_horizontalMapping = i541[72]
  i540.m_verticalMapping = i541[73]
  i540.m_uvLineOffset = i541[74]
  i540.m_geometrySortingOrder = i541[75]
  i540.m_IsTextObjectScaleStatic = !!i541[76]
  i540.m_VertexBufferAutoSizeReduction = !!i541[77]
  i540.m_useMaxVisibleDescender = !!i541[78]
  i540.m_pageToDisplay = i541[79]
  i540.m_margin = new pc.Vec4( i541[80], i541[81], i541[82], i541[83] )
  i540.m_isUsingLegacyAnimationComponent = !!i541[84]
  i540.m_isVolumetricText = !!i541[85]
  request.r(i541[86], i541[87], 0, i540, 'm_Material')
  i540.m_EmojiFallbackSupport = !!i541[88]
  i540.m_Maskable = !!i541[89]
  i540.m_Color = new pc.Color(i541[90], i541[91], i541[92], i541[93])
  i540.m_RaycastTarget = !!i541[94]
  i540.m_RaycastPadding = new pc.Vec4( i541[95], i541[96], i541[97], i541[98] )
  return i540
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i550 = root || request.c( 'TMPro.VertexGradient' )
  var i551 = data
  i550.topLeft = new pc.Color(i551[0], i551[1], i551[2], i551[3])
  i550.topRight = new pc.Color(i551[4], i551[5], i551[6], i551[7])
  i550.bottomLeft = new pc.Color(i551[8], i551[9], i551[10], i551[11])
  i550.bottomRight = new pc.Color(i551[12], i551[13], i551[14], i551[15])
  return i550
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i554 = root || request.c( 'UnityEngine.UI.Mask' )
  var i555 = data
  i554.m_ShowMaskGraphic = !!i555[0]
  return i554
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i556 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i557 = data
  i556.m_Alpha = i557[0]
  i556.m_Interactable = !!i557[1]
  i556.m_BlocksRaycasts = !!i557[2]
  i556.m_IgnoreParentGroups = !!i557[3]
  i556.enabled = !!i557[4]
  return i556
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i558 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i559 = data
  request.r(i559[0], i559[1], 0, i558, 'clip')
  request.r(i559[2], i559[3], 0, i558, 'outputAudioMixerGroup')
  i558.playOnAwake = !!i559[4]
  i558.loop = !!i559[5]
  i558.time = i559[6]
  i558.volume = i559[7]
  i558.pitch = i559[8]
  i558.enabled = !!i559[9]
  return i558
}

Deserializers["MelonAd.WeaponInventoryPLA"] = function (request, data, root) {
  var i560 = root || request.c( 'MelonAd.WeaponInventoryPLA' )
  var i561 = data
  request.r(i561[0], i561[1], 0, i560, 'BGTexture')
  request.r(i561[2], i561[3], 0, i560, 'BGM')
  i560.EndTime = i561[4]
  request.r(i561[5], i561[6], 0, i560, 'scaler')
  request.r(i561[7], i561[8], 0, i560, 'background')
  request.r(i561[9], i561[10], 0, i560, 'inventoryPanel')
  request.r(i561[11], i561[12], 0, i560, 'header')
  request.r(i561[13], i561[14], 0, i560, 'scroll')
  request.r(i561[15], i561[16], 0, i560, 'viewport')
  request.r(i561[17], i561[18], 0, i560, 'content')
  var i563 = i561[19]
  var i562 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.RectTransform')))
  for(var i = 0; i < i563.length; i += 2) {
  request.r(i563[i + 0], i563[i + 1], 1, i562, '')
  }
  i560.slots = i562
  request.r(i561[20], i561[21], 0, i560, 'tabInventory')
  request.r(i561[22], i561[23], 0, i560, 'tabLab')
  request.r(i561[24], i561[25], 0, i560, 'tabInventoryBg')
  request.r(i561[26], i561[27], 0, i560, 'tabLabBg')
  request.r(i561[28], i561[29], 0, i560, 'tabInventoryLabel')
  request.r(i561[30], i561[31], 0, i560, 'tabLabLabel')
  request.r(i561[32], i561[33], 0, i560, 'tabOnSprite')
  request.r(i561[34], i561[35], 0, i560, 'tabOffSprite')
  i560.tabOnText = new pc.Color(i561[36], i561[37], i561[38], i561[39])
  i560.tabOffText = new pc.Color(i561[40], i561[41], i561[42], i561[43])
  i560.startOnLab = !!i561[44]
  request.r(i561[45], i561[46], 0, i560, 'selectFrame')
  i560.selectFrameOutset = i561[47]
  request.r(i561[48], i561[49], 0, i560, 'labContent')
  var i565 = i561[50]
  var i564 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.RectTransform')))
  for(var i = 0; i < i565.length; i += 2) {
  request.r(i565[i + 0], i565[i + 1], 1, i564, '')
  }
  i560.labItems = i564
  var i567 = i561[51]
  var i566 = new (System.Collections.Generic.List$1(Bridge.ns('System.Boolean')))
  for(var i = 0; i < i567.length; i += 1) {
    i566.add(!!i567[i + 0]);
  }
  i560.labIsHeader = i566
  i560.sectionHeaderHeight = i561[52]
  request.r(i561[53], i561[54], 0, i560, 'ctaArea')
  request.r(i561[55], i561[56], 0, i560, 'title')
  request.r(i561[57], i561[58], 0, i560, 'startButton')
  request.r(i561[59], i561[60], 0, i560, 'startLabel')
  request.r(i561[61], i561[62], 0, i560, 'bgmSource')
  request.r(i561[63], i561[64], 0, i560, 'endcard')
  request.r(i561[65], i561[66], 0, i560, 'endcardLogo')
  request.r(i561[67], i561[68], 0, i560, 'endcardTitle')
  request.r(i561[69], i561[70], 0, i560, 'endcardButton')
  request.r(i561[71], i561[72], 0, i560, 'endcardButtonLabel')
  request.r(i561[73], i561[74], 0, i560, 'endcardGroup')
  request.r(i561[75], i561[76], 0, i560, 'safeRoot')
  i560.minTopPortrait = i561[77]
  i560.minBottomPortrait = i561[78]
  i560.minSideLandscape = i561[79]
  i560.minBottomLandscape = i561[80]
  i560.targetCell = i561[81]
  i560.targetCellLandscape = i561[82]
  i560.gap = i561[83]
  i560.pad = i561[84]
  i560.nameHeight = i561[85]
  i560.minColumns = i561[86]
  i560.maxColumns = i561[87]
  request.r(i561[88], i561[89], 0, i560, 'hand')
  request.r(i561[90], i561[91], 0, i560, 'handImage')
  i560.handSwipeUp = !!i561[92]
  i560.hintDelay = i561[93]
  i560.idleRepeat = i561[94]
  i560.loopPause = i561[95]
  i560.hintDistance = i561[96]
  var i569 = i561[97]
  var i568 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.AudioSource')))
  for(var i = 0; i < i569.length; i += 2) {
  request.r(i569[i + 0], i569[i + 1], 1, i568, '')
  }
  i560.sfxSources = i568
  request.r(i561[98], i561[99], 0, i560, 'clickSfx')
  request.r(i561[100], i561[101], 0, i560, 'selectSfx')
  i560.bgmVolume = i561[102]
  i560.sfxVolume = i561[103]
  return i560
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i576 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i577 = data
  i576.ambientIntensity = i577[0]
  i576.reflectionIntensity = i577[1]
  i576.ambientMode = i577[2]
  i576.ambientLight = new pc.Color(i577[3], i577[4], i577[5], i577[6])
  i576.ambientSkyColor = new pc.Color(i577[7], i577[8], i577[9], i577[10])
  i576.ambientGroundColor = new pc.Color(i577[11], i577[12], i577[13], i577[14])
  i576.ambientEquatorColor = new pc.Color(i577[15], i577[16], i577[17], i577[18])
  i576.fogColor = new pc.Color(i577[19], i577[20], i577[21], i577[22])
  i576.fogEndDistance = i577[23]
  i576.fogStartDistance = i577[24]
  i576.fogDensity = i577[25]
  i576.fog = !!i577[26]
  request.r(i577[27], i577[28], 0, i576, 'skybox')
  i576.fogMode = i577[29]
  var i579 = i577[30]
  var i578 = []
  for(var i = 0; i < i579.length; i += 1) {
    i578.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i579[i + 0]) );
  }
  i576.lightmaps = i578
  i576.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i577[31], i576.lightProbes)
  i576.lightmapsMode = i577[32]
  i576.mixedBakeMode = i577[33]
  i576.environmentLightingMode = i577[34]
  i576.ambientProbe = new pc.SphericalHarmonicsL2(i577[35])
  request.r(i577[36], i577[37], 0, i576, 'customReflection')
  request.r(i577[38], i577[39], 0, i576, 'defaultReflection')
  i576.defaultReflectionMode = i577[40]
  i576.defaultReflectionResolution = i577[41]
  i576.sunLightObjectId = i577[42]
  i576.pixelLightCount = i577[43]
  i576.defaultReflectionHDR = !!i577[44]
  i576.hasLightDataAsset = !!i577[45]
  i576.hasManualGenerate = !!i577[46]
  return i576
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i582 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i583 = data
  request.r(i583[0], i583[1], 0, i582, 'lightmapColor')
  request.r(i583[2], i583[3], 0, i582, 'lightmapDirection')
  request.r(i583[4], i583[5], 0, i582, 'shadowMask')
  return i582
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i584 = root || new UnityEngine.LightProbes()
  var i585 = data
  return i584
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i592 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i593 = data
  var i595 = i593[0]
  var i594 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i595.length; i += 1) {
    i594.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i595[i + 0]));
  }
  i592.ShaderCompilationErrors = i594
  i592.name = i593[1]
  i592.guid = i593[2]
  var i597 = i593[3]
  var i596 = []
  for(var i = 0; i < i597.length; i += 1) {
    i596.push( i597[i + 0] );
  }
  i592.shaderDefinedKeywords = i596
  var i599 = i593[4]
  var i598 = []
  for(var i = 0; i < i599.length; i += 1) {
    i598.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i599[i + 0]) );
  }
  i592.passes = i598
  var i601 = i593[5]
  var i600 = []
  for(var i = 0; i < i601.length; i += 1) {
    i600.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i601[i + 0]) );
  }
  i592.usePasses = i600
  var i603 = i593[6]
  var i602 = []
  for(var i = 0; i < i603.length; i += 1) {
    i602.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i603[i + 0]) );
  }
  i592.defaultParameterValues = i602
  request.r(i593[7], i593[8], 0, i592, 'unityFallbackShader')
  i592.readDepth = !!i593[9]
  i592.hasDepthOnlyPass = !!i593[10]
  i592.isCreatedByShaderGraph = !!i593[11]
  i592.disableBatching = !!i593[12]
  i592.compiled = !!i593[13]
  return i592
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i606 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i607 = data
  i606.shaderName = i607[0]
  i606.errorMessage = i607[1]
  return i606
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i612 = root || new pc.UnityShaderPass()
  var i613 = data
  i612.id = i613[0]
  i612.subShaderIndex = i613[1]
  i612.name = i613[2]
  i612.passType = i613[3]
  i612.grabPassTextureName = i613[4]
  i612.usePass = !!i613[5]
  i612.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i613[6], i612.zTest)
  i612.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i613[7], i612.zWrite)
  i612.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i613[8], i612.culling)
  i612.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i613[9], i612.blending)
  i612.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i613[10], i612.alphaBlending)
  i612.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i613[11], i612.colorWriteMask)
  i612.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i613[12], i612.offsetUnits)
  i612.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i613[13], i612.offsetFactor)
  i612.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i613[14], i612.stencilRef)
  i612.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i613[15], i612.stencilReadMask)
  i612.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i613[16], i612.stencilWriteMask)
  i612.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i613[17], i612.stencilOp)
  i612.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i613[18], i612.stencilOpFront)
  i612.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i613[19], i612.stencilOpBack)
  var i615 = i613[20]
  var i614 = []
  for(var i = 0; i < i615.length; i += 1) {
    i614.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i615[i + 0]) );
  }
  i612.tags = i614
  var i617 = i613[21]
  var i616 = []
  for(var i = 0; i < i617.length; i += 1) {
    i616.push( i617[i + 0] );
  }
  i612.passDefinedKeywords = i616
  var i619 = i613[22]
  var i618 = []
  for(var i = 0; i < i619.length; i += 1) {
    i618.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i619[i + 0]) );
  }
  i612.passDefinedKeywordGroups = i618
  var i621 = i613[23]
  var i620 = []
  for(var i = 0; i < i621.length; i += 1) {
    i620.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i621[i + 0]) );
  }
  i612.variants = i620
  var i623 = i613[24]
  var i622 = []
  for(var i = 0; i < i623.length; i += 1) {
    i622.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i623[i + 0]) );
  }
  i612.excludedVariants = i622
  i612.hasDepthReader = !!i613[25]
  return i612
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i624 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i625 = data
  i624.val = i625[0]
  i624.name = i625[1]
  return i624
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i626 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i627 = data
  i626.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i627[0], i626.src)
  i626.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i627[1], i626.dst)
  i626.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i627[2], i626.op)
  return i626
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i628 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i629 = data
  i628.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i629[0], i628.pass)
  i628.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i629[1], i628.fail)
  i628.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i629[2], i628.zFail)
  i628.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i629[3], i628.comp)
  return i628
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i632 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i633 = data
  i632.name = i633[0]
  i632.value = i633[1]
  return i632
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i636 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i637 = data
  var i639 = i637[0]
  var i638 = []
  for(var i = 0; i < i639.length; i += 1) {
    i638.push( i639[i + 0] );
  }
  i636.keywords = i638
  i636.hasDiscard = !!i637[1]
  return i636
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i642 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i643 = data
  i642.passId = i643[0]
  i642.subShaderIndex = i643[1]
  var i645 = i643[2]
  var i644 = []
  for(var i = 0; i < i645.length; i += 1) {
    i644.push( i645[i + 0] );
  }
  i642.keywords = i644
  i642.vertexProgram = i643[3]
  i642.fragmentProgram = i643[4]
  i642.exportedForWebGl2 = !!i643[5]
  i642.readDepth = !!i643[6]
  return i642
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i648 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i649 = data
  request.r(i649[0], i649[1], 0, i648, 'shader')
  i648.pass = i649[2]
  return i648
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i652 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i653 = data
  i652.name = i653[0]
  i652.type = i653[1]
  i652.value = new pc.Vec4( i653[2], i653[3], i653[4], i653[5] )
  i652.textureValue = i653[6]
  i652.shaderPropertyFlag = i653[7]
  return i652
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i654 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i655 = data
  i654.name = i655[0]
  request.r(i655[1], i655[2], 0, i654, 'texture')
  i654.aabb = i655[3]
  i654.vertices = i655[4]
  i654.triangles = i655[5]
  i654.textureRect = UnityEngine.Rect.MinMaxRect(i655[6], i655[7], i655[8], i655[9])
  i654.packedRect = UnityEngine.Rect.MinMaxRect(i655[10], i655[11], i655[12], i655[13])
  i654.border = new pc.Vec4( i655[14], i655[15], i655[16], i655[17] )
  i654.transparency = i655[18]
  i654.bounds = i655[19]
  i654.pixelsPerUnit = i655[20]
  i654.textureWidth = i655[21]
  i654.textureHeight = i655[22]
  i654.nativeSize = new pc.Vec2( i655[23], i655[24] )
  i654.pivot = new pc.Vec2( i655[25], i655[26] )
  i654.textureRectOffset = new pc.Vec2( i655[27], i655[28] )
  return i654
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i656 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i657 = data
  i656.name = i657[0]
  return i656
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i658 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i659 = data
  i658.name = i659[0]
  i658.ascent = i659[1]
  i658.originalLineHeight = i659[2]
  i658.fontSize = i659[3]
  var i661 = i659[4]
  var i660 = []
  for(var i = 0; i < i661.length; i += 1) {
    i660.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i661[i + 0]) );
  }
  i658.characterInfo = i660
  request.r(i659[5], i659[6], 0, i658, 'texture')
  i658.originalFontSize = i659[7]
  return i658
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i664 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i665 = data
  i664.index = i665[0]
  i664.advance = i665[1]
  i664.bearing = i665[2]
  i664.glyphWidth = i665[3]
  i664.glyphHeight = i665[4]
  i664.minX = i665[5]
  i664.maxX = i665[6]
  i664.minY = i665[7]
  i664.maxY = i665[8]
  i664.uvBottomLeftX = i665[9]
  i664.uvBottomLeftY = i665[10]
  i664.uvBottomRightX = i665[11]
  i664.uvBottomRightY = i665[12]
  i664.uvTopLeftX = i665[13]
  i664.uvTopLeftY = i665[14]
  i664.uvTopRightX = i665[15]
  i664.uvTopRightY = i665[16]
  return i664
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i666 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i667 = data
  i666.name = i667[0]
  i666.bytes64 = i667[1]
  i666.data = i667[2]
  return i666
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i668 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i669 = data
  i668.normalStyle = i669[0]
  i668.normalSpacingOffset = i669[1]
  i668.boldStyle = i669[2]
  i668.boldSpacing = i669[3]
  i668.italicStyle = i669[4]
  i668.tabSize = i669[5]
  request.r(i669[6], i669[7], 0, i668, 'atlas')
  i668.m_SourceFontFileGUID = i669[8]
  i668.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i669[9], i668.m_CreationSettings)
  request.r(i669[10], i669[11], 0, i668, 'm_SourceFontFile')
  i668.m_SourceFontFilePath = i669[12]
  i668.m_AtlasPopulationMode = i669[13]
  i668.InternalDynamicOS = !!i669[14]
  var i671 = i669[15]
  var i670 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i671.length; i += 1) {
    i670.add(request.d('UnityEngine.TextCore.Glyph', i671[i + 0]));
  }
  i668.m_GlyphTable = i670
  var i673 = i669[16]
  var i672 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i673.length; i += 1) {
    i672.add(request.d('TMPro.TMP_Character', i673[i + 0]));
  }
  i668.m_CharacterTable = i672
  var i675 = i669[17]
  var i674 = []
  for(var i = 0; i < i675.length; i += 2) {
  request.r(i675[i + 0], i675[i + 1], 2, i674, '')
  }
  i668.m_AtlasTextures = i674
  i668.m_AtlasTextureIndex = i669[18]
  i668.m_IsMultiAtlasTexturesEnabled = !!i669[19]
  i668.m_GetFontFeatures = !!i669[20]
  i668.m_ClearDynamicDataOnBuild = !!i669[21]
  i668.m_AtlasWidth = i669[22]
  i668.m_AtlasHeight = i669[23]
  i668.m_AtlasPadding = i669[24]
  i668.m_AtlasRenderMode = i669[25]
  var i677 = i669[26]
  var i676 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i677.length; i += 1) {
    i676.add(request.d('UnityEngine.TextCore.GlyphRect', i677[i + 0]));
  }
  i668.m_UsedGlyphRects = i676
  var i679 = i669[27]
  var i678 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i679.length; i += 1) {
    i678.add(request.d('UnityEngine.TextCore.GlyphRect', i679[i + 0]));
  }
  i668.m_FreeGlyphRects = i678
  i668.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i669[28], i668.m_FontFeatureTable)
  i668.m_ShouldReimportFontFeatures = !!i669[29]
  var i681 = i669[30]
  var i680 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i681.length; i += 2) {
  request.r(i681[i + 0], i681[i + 1], 1, i680, '')
  }
  i668.m_FallbackFontAssetTable = i680
  var i683 = i669[31]
  var i682 = []
  for(var i = 0; i < i683.length; i += 1) {
    i682.push( request.d('TMPro.TMP_FontWeightPair', i683[i + 0]) );
  }
  i668.m_FontWeightTable = i682
  var i685 = i669[32]
  var i684 = []
  for(var i = 0; i < i685.length; i += 1) {
    i684.push( request.d('TMPro.TMP_FontWeightPair', i685[i + 0]) );
  }
  i668.fontWeights = i684
  i668.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i669[33], i668.m_fontInfo)
  var i687 = i669[34]
  var i686 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i687.length; i += 1) {
    i686.add(request.d('TMPro.TMP_Glyph', i687[i + 0]));
  }
  i668.m_glyphInfoList = i686
  i668.m_KerningTable = request.d('TMPro.KerningTable', i669[35], i668.m_KerningTable)
  var i689 = i669[36]
  var i688 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i689.length; i += 2) {
  request.r(i689[i + 0], i689[i + 1], 1, i688, '')
  }
  i668.fallbackFontAssets = i688
  i668.m_Version = i669[37]
  i668.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i669[38], i668.m_FaceInfo)
  request.r(i669[39], i669[40], 0, i668, 'm_Material')
  return i668
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i690 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i691 = data
  i690.sourceFontFileName = i691[0]
  i690.sourceFontFileGUID = i691[1]
  i690.faceIndex = i691[2]
  i690.pointSizeSamplingMode = i691[3]
  i690.pointSize = i691[4]
  i690.padding = i691[5]
  i690.paddingMode = i691[6]
  i690.packingMode = i691[7]
  i690.atlasWidth = i691[8]
  i690.atlasHeight = i691[9]
  i690.characterSetSelectionMode = i691[10]
  i690.characterSequence = i691[11]
  i690.referencedFontAssetGUID = i691[12]
  i690.referencedTextAssetGUID = i691[13]
  i690.fontStyle = i691[14]
  i690.fontStyleModifier = i691[15]
  i690.renderMode = i691[16]
  i690.includeFontFeatures = !!i691[17]
  return i690
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i694 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i695 = data
  i694.m_Index = i695[0]
  i694.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i695[1], i694.m_Metrics)
  i694.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i695[2], i694.m_GlyphRect)
  i694.m_Scale = i695[3]
  i694.m_AtlasIndex = i695[4]
  i694.m_ClassDefinitionType = i695[5]
  return i694
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i696 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i697 = data
  i696.m_Width = i697[0]
  i696.m_Height = i697[1]
  i696.m_HorizontalBearingX = i697[2]
  i696.m_HorizontalBearingY = i697[3]
  i696.m_HorizontalAdvance = i697[4]
  return i696
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i698 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i699 = data
  i698.m_X = i699[0]
  i698.m_Y = i699[1]
  i698.m_Width = i699[2]
  i698.m_Height = i699[3]
  return i698
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i702 = root || request.c( 'TMPro.TMP_Character' )
  var i703 = data
  i702.m_ElementType = i703[0]
  i702.m_Unicode = i703[1]
  i702.m_GlyphIndex = i703[2]
  i702.m_Scale = i703[3]
  return i702
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i708 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i709 = data
  var i711 = i709[0]
  var i710 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i711.length; i += 1) {
    i710.add(request.d('TMPro.MultipleSubstitutionRecord', i711[i + 0]));
  }
  i708.m_MultipleSubstitutionRecords = i710
  var i713 = i709[1]
  var i712 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i713.length; i += 1) {
    i712.add(request.d('TMPro.LigatureSubstitutionRecord', i713[i + 0]));
  }
  i708.m_LigatureSubstitutionRecords = i712
  var i715 = i709[2]
  var i714 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i715.length; i += 1) {
    i714.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i715[i + 0]));
  }
  i708.m_GlyphPairAdjustmentRecords = i714
  var i717 = i709[3]
  var i716 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i717.length; i += 1) {
    i716.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i717[i + 0]));
  }
  i708.m_MarkToBaseAdjustmentRecords = i716
  var i719 = i709[4]
  var i718 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i719.length; i += 1) {
    i718.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i719[i + 0]));
  }
  i708.m_MarkToMarkAdjustmentRecords = i718
  return i708
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i722 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i723 = data
  i722.m_TargetGlyphID = i723[0]
  i722.m_SubstituteGlyphIDs = i723[1]
  return i722
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i726 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i727 = data
  i726.m_ComponentGlyphIDs = i727[0]
  i726.m_LigatureGlyphID = i727[1]
  return i726
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i730 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i731 = data
  i730.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i731[0], i730.m_FirstAdjustmentRecord)
  i730.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i731[1], i730.m_SecondAdjustmentRecord)
  i730.m_FeatureLookupFlags = i731[2]
  return i730
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i734 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i735 = data
  i734.m_BaseGlyphID = i735[0]
  i734.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i735[1], i734.m_BaseGlyphAnchorPoint)
  i734.m_MarkGlyphID = i735[2]
  i734.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i735[3], i734.m_MarkPositionAdjustment)
  return i734
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i738 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i739 = data
  i738.m_BaseMarkGlyphID = i739[0]
  i738.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i739[1], i738.m_BaseMarkGlyphAnchorPoint)
  i738.m_CombiningMarkGlyphID = i739[2]
  i738.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i739[3], i738.m_CombiningMarkPositionAdjustment)
  return i738
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i744 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i745 = data
  request.r(i745[0], i745[1], 0, i744, 'regularTypeface')
  request.r(i745[2], i745[3], 0, i744, 'italicTypeface')
  return i744
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i746 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i747 = data
  i746.Name = i747[0]
  i746.PointSize = i747[1]
  i746.Scale = i747[2]
  i746.CharacterCount = i747[3]
  i746.LineHeight = i747[4]
  i746.Baseline = i747[5]
  i746.Ascender = i747[6]
  i746.CapHeight = i747[7]
  i746.Descender = i747[8]
  i746.CenterLine = i747[9]
  i746.SuperscriptOffset = i747[10]
  i746.SubscriptOffset = i747[11]
  i746.SubSize = i747[12]
  i746.Underline = i747[13]
  i746.UnderlineThickness = i747[14]
  i746.strikethrough = i747[15]
  i746.strikethroughThickness = i747[16]
  i746.TabWidth = i747[17]
  i746.Padding = i747[18]
  i746.AtlasWidth = i747[19]
  i746.AtlasHeight = i747[20]
  return i746
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i750 = root || request.c( 'TMPro.TMP_Glyph' )
  var i751 = data
  i750.id = i751[0]
  i750.x = i751[1]
  i750.y = i751[2]
  i750.width = i751[3]
  i750.height = i751[4]
  i750.xOffset = i751[5]
  i750.yOffset = i751[6]
  i750.xAdvance = i751[7]
  i750.scale = i751[8]
  return i750
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i752 = root || request.c( 'TMPro.KerningTable' )
  var i753 = data
  var i755 = i753[0]
  var i754 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i755.length; i += 1) {
    i754.add(request.d('TMPro.KerningPair', i755[i + 0]));
  }
  i752.kerningPairs = i754
  return i752
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i758 = root || request.c( 'TMPro.KerningPair' )
  var i759 = data
  i758.xOffset = i759[0]
  i758.m_FirstGlyph = i759[1]
  i758.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i759[2], i758.m_FirstGlyphAdjustments)
  i758.m_SecondGlyph = i759[3]
  i758.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i759[4], i758.m_SecondGlyphAdjustments)
  i758.m_IgnoreSpacingAdjustments = !!i759[5]
  return i758
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i760 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i761 = data
  i760.m_FaceIndex = i761[0]
  i760.m_FamilyName = i761[1]
  i760.m_StyleName = i761[2]
  i760.m_PointSize = i761[3]
  i760.m_Scale = i761[4]
  i760.m_UnitsPerEM = i761[5]
  i760.m_LineHeight = i761[6]
  i760.m_AscentLine = i761[7]
  i760.m_CapLine = i761[8]
  i760.m_MeanLine = i761[9]
  i760.m_Baseline = i761[10]
  i760.m_DescentLine = i761[11]
  i760.m_SuperscriptOffset = i761[12]
  i760.m_SuperscriptSize = i761[13]
  i760.m_SubscriptOffset = i761[14]
  i760.m_SubscriptSize = i761[15]
  i760.m_UnderlineOffset = i761[16]
  i760.m_UnderlineThickness = i761[17]
  i760.m_StrikethroughOffset = i761[18]
  i760.m_StrikethroughThickness = i761[19]
  i760.m_TabWidth = i761[20]
  return i760
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i762 = root || request.c( 'TMPro.TMP_Settings' )
  var i763 = data
  i762.assetVersion = i763[0]
  i762.m_TextWrappingMode = i763[1]
  i762.m_enableKerning = !!i763[2]
  var i765 = i763[3]
  var i764 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i765.length; i += 1) {
    i764.add(i765[i + 0]);
  }
  i762.m_ActiveFontFeatures = i764
  i762.m_enableExtraPadding = !!i763[4]
  i762.m_enableTintAllSprites = !!i763[5]
  i762.m_enableParseEscapeCharacters = !!i763[6]
  i762.m_EnableRaycastTarget = !!i763[7]
  i762.m_GetFontFeaturesAtRuntime = !!i763[8]
  i762.m_missingGlyphCharacter = i763[9]
  i762.m_ClearDynamicDataOnBuild = !!i763[10]
  i762.m_warningsDisabled = !!i763[11]
  request.r(i763[12], i763[13], 0, i762, 'm_defaultFontAsset')
  i762.m_defaultFontAssetPath = i763[14]
  i762.m_defaultFontSize = i763[15]
  i762.m_defaultAutoSizeMinRatio = i763[16]
  i762.m_defaultAutoSizeMaxRatio = i763[17]
  i762.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i763[18], i763[19] )
  i762.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i763[20], i763[21] )
  i762.m_autoSizeTextContainer = !!i763[22]
  i762.m_IsTextObjectScaleStatic = !!i763[23]
  var i767 = i763[24]
  var i766 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i767.length; i += 2) {
  request.r(i767[i + 0], i767[i + 1], 1, i766, '')
  }
  i762.m_fallbackFontAssets = i766
  i762.m_matchMaterialPreset = !!i763[25]
  i762.m_HideSubTextObjects = !!i763[26]
  request.r(i763[27], i763[28], 0, i762, 'm_defaultSpriteAsset')
  i762.m_defaultSpriteAssetPath = i763[29]
  i762.m_enableEmojiSupport = !!i763[30]
  i762.m_MissingCharacterSpriteUnicode = i763[31]
  var i769 = i763[32]
  var i768 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i769.length; i += 2) {
  request.r(i769[i + 0], i769[i + 1], 1, i768, '')
  }
  i762.m_EmojiFallbackTextAssets = i768
  i762.m_defaultColorGradientPresetsPath = i763[33]
  request.r(i763[34], i763[35], 0, i762, 'm_defaultStyleSheet')
  i762.m_StyleSheetsResourcePath = i763[36]
  request.r(i763[37], i763[38], 0, i762, 'm_leadingCharacters')
  request.r(i763[39], i763[40], 0, i762, 'm_followingCharacters')
  i762.m_UseModernHangulLineBreakingRules = !!i763[41]
  return i762
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i772 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i773 = data
  i772.m_GlyphIndex = i773[0]
  i772.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i773[1], i772.m_GlyphValueRecord)
  return i772
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i774 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i775 = data
  i774.m_XPlacement = i775[0]
  i774.m_YPlacement = i775[1]
  i774.m_XAdvance = i775[2]
  i774.m_YAdvance = i775[3]
  return i774
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i776 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i777 = data
  request.r(i777[0], i777[1], 0, i776, 'spriteSheet')
  var i779 = i777[2]
  var i778 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i779.length; i += 1) {
    i778.add(request.d('TMPro.TMP_Sprite', i779[i + 0]));
  }
  i776.spriteInfoList = i778
  var i781 = i777[3]
  var i780 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i781.length; i += 2) {
  request.r(i781[i + 0], i781[i + 1], 1, i780, '')
  }
  i776.fallbackSpriteAssets = i780
  var i783 = i777[4]
  var i782 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i783.length; i += 1) {
    i782.add(request.d('TMPro.TMP_SpriteCharacter', i783[i + 0]));
  }
  i776.m_SpriteCharacterTable = i782
  var i785 = i777[5]
  var i784 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i785.length; i += 1) {
    i784.add(request.d('TMPro.TMP_SpriteGlyph', i785[i + 0]));
  }
  i776.m_GlyphTable = i784
  i776.m_Version = i777[6]
  i776.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i777[7], i776.m_FaceInfo)
  request.r(i777[8], i777[9], 0, i776, 'm_Material')
  return i776
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i788 = root || request.c( 'TMPro.TMP_Sprite' )
  var i789 = data
  i788.name = i789[0]
  i788.hashCode = i789[1]
  i788.unicode = i789[2]
  i788.pivot = new pc.Vec2( i789[3], i789[4] )
  request.r(i789[5], i789[6], 0, i788, 'sprite')
  i788.id = i789[7]
  i788.x = i789[8]
  i788.y = i789[9]
  i788.width = i789[10]
  i788.height = i789[11]
  i788.xOffset = i789[12]
  i788.yOffset = i789[13]
  i788.xAdvance = i789[14]
  i788.scale = i789[15]
  return i788
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i794 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i795 = data
  i794.m_Name = i795[0]
  i794.m_ElementType = i795[1]
  i794.m_Unicode = i795[2]
  i794.m_GlyphIndex = i795[3]
  i794.m_Scale = i795[4]
  return i794
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i798 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i799 = data
  request.r(i799[0], i799[1], 0, i798, 'sprite')
  i798.m_Index = i799[2]
  i798.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i799[3], i798.m_Metrics)
  i798.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i799[4], i798.m_GlyphRect)
  i798.m_Scale = i799[5]
  i798.m_AtlasIndex = i799[6]
  i798.m_ClassDefinitionType = i799[7]
  return i798
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i800 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i801 = data
  var i803 = i801[0]
  var i802 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i803.length; i += 1) {
    i802.add(request.d('TMPro.TMP_Style', i803[i + 0]));
  }
  i800.m_StyleList = i802
  return i800
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i806 = root || request.c( 'TMPro.TMP_Style' )
  var i807 = data
  i806.m_Name = i807[0]
  i806.m_HashCode = i807[1]
  i806.m_OpeningDefinition = i807[2]
  i806.m_ClosingDefinition = i807[3]
  i806.m_OpeningTagArray = i807[4]
  i806.m_ClosingTagArray = i807[5]
  return i806
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i808 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i809 = data
  var i811 = i809[0]
  var i810 = []
  for(var i = 0; i < i811.length; i += 1) {
    i810.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i811[i + 0]) );
  }
  i808.files = i810
  i808.componentToPrefabIds = i809[1]
  return i808
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i814 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i815 = data
  i814.path = i815[0]
  request.r(i815[1], i815[2], 0, i814, 'unityObject')
  return i814
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i816 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i817 = data
  var i819 = i817[0]
  var i818 = []
  for(var i = 0; i < i819.length; i += 1) {
    i818.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i819[i + 0]) );
  }
  i816.scriptsExecutionOrder = i818
  var i821 = i817[1]
  var i820 = []
  for(var i = 0; i < i821.length; i += 1) {
    i820.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i821[i + 0]) );
  }
  i816.sortingLayers = i820
  var i823 = i817[2]
  var i822 = []
  for(var i = 0; i < i823.length; i += 1) {
    i822.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i823[i + 0]) );
  }
  i816.cullingLayers = i822
  i816.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i817[3], i816.timeSettings)
  i816.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i817[4], i816.physicsSettings)
  i816.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i817[5], i816.physics2DSettings)
  i816.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i817[6], i816.qualitySettings)
  i816.enableRealtimeShadows = !!i817[7]
  i816.enableAutoInstancing = !!i817[8]
  i816.enableStaticBatching = !!i817[9]
  i816.enableDynamicBatching = !!i817[10]
  i816.usePreservativeDynamicBatching = !!i817[11]
  i816.lightmapEncodingQuality = i817[12]
  i816.desiredColorSpace = i817[13]
  var i825 = i817[14]
  var i824 = []
  for(var i = 0; i < i825.length; i += 1) {
    i824.push( i825[i + 0] );
  }
  i816.allTags = i824
  return i816
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i828 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i829 = data
  i828.name = i829[0]
  i828.value = i829[1]
  return i828
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i832 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i833 = data
  i832.id = i833[0]
  i832.name = i833[1]
  i832.value = i833[2]
  return i832
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i836 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i837 = data
  i836.id = i837[0]
  i836.name = i837[1]
  return i836
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i838 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i839 = data
  i838.fixedDeltaTime = i839[0]
  i838.maximumDeltaTime = i839[1]
  i838.timeScale = i839[2]
  i838.maximumParticleTimestep = i839[3]
  return i838
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i840 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i841 = data
  i840.gravity = new pc.Vec3( i841[0], i841[1], i841[2] )
  i840.defaultSolverIterations = i841[3]
  i840.bounceThreshold = i841[4]
  i840.autoSyncTransforms = !!i841[5]
  i840.autoSimulation = !!i841[6]
  var i843 = i841[7]
  var i842 = []
  for(var i = 0; i < i843.length; i += 1) {
    i842.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i843[i + 0]) );
  }
  i840.collisionMatrix = i842
  return i840
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i846 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i847 = data
  i846.enabled = !!i847[0]
  i846.layerId = i847[1]
  i846.otherLayerId = i847[2]
  return i846
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i848 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i849 = data
  request.r(i849[0], i849[1], 0, i848, 'material')
  i848.gravity = new pc.Vec2( i849[2], i849[3] )
  i848.positionIterations = i849[4]
  i848.velocityIterations = i849[5]
  i848.velocityThreshold = i849[6]
  i848.maxLinearCorrection = i849[7]
  i848.maxAngularCorrection = i849[8]
  i848.maxTranslationSpeed = i849[9]
  i848.maxRotationSpeed = i849[10]
  i848.baumgarteScale = i849[11]
  i848.baumgarteTOIScale = i849[12]
  i848.timeToSleep = i849[13]
  i848.linearSleepTolerance = i849[14]
  i848.angularSleepTolerance = i849[15]
  i848.defaultContactOffset = i849[16]
  i848.autoSimulation = !!i849[17]
  i848.queriesHitTriggers = !!i849[18]
  i848.queriesStartInColliders = !!i849[19]
  i848.callbacksOnDisable = !!i849[20]
  i848.reuseCollisionCallbacks = !!i849[21]
  i848.autoSyncTransforms = !!i849[22]
  var i851 = i849[23]
  var i850 = []
  for(var i = 0; i < i851.length; i += 1) {
    i850.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i851[i + 0]) );
  }
  i848.collisionMatrix = i850
  return i848
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i854 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i855 = data
  i854.enabled = !!i855[0]
  i854.layerId = i855[1]
  i854.otherLayerId = i855[2]
  return i854
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i856 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i857 = data
  var i859 = i857[0]
  var i858 = []
  for(var i = 0; i < i859.length; i += 1) {
    i858.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i859[i + 0]) );
  }
  i856.qualityLevels = i858
  var i861 = i857[1]
  var i860 = []
  for(var i = 0; i < i861.length; i += 1) {
    i860.push( i861[i + 0] );
  }
  i856.names = i860
  i856.shadows = i857[2]
  i856.anisotropicFiltering = i857[3]
  i856.antiAliasing = i857[4]
  i856.lodBias = i857[5]
  i856.shadowCascades = i857[6]
  i856.shadowDistance = i857[7]
  i856.shadowmaskMode = i857[8]
  i856.shadowProjection = i857[9]
  i856.shadowResolution = i857[10]
  i856.softParticles = !!i857[11]
  i856.softVegetation = !!i857[12]
  i856.activeColorSpace = i857[13]
  i856.desiredColorSpace = i857[14]
  i856.masterTextureLimit = i857[15]
  i856.maxQueuedFrames = i857[16]
  i856.particleRaycastBudget = i857[17]
  i856.pixelLightCount = i857[18]
  i856.realtimeReflectionProbes = !!i857[19]
  i856.shadowCascade2Split = i857[20]
  i856.shadowCascade4Split = new pc.Vec3( i857[21], i857[22], i857[23] )
  i856.streamingMipmapsActive = !!i857[24]
  i856.vSyncCount = i857[25]
  i856.asyncUploadBufferSize = i857[26]
  i856.asyncUploadTimeSlice = i857[27]
  i856.billboardsFaceCameraPosition = !!i857[28]
  i856.shadowNearPlaneOffset = i857[29]
  i856.streamingMipmapsMemoryBudget = i857[30]
  i856.maximumLODLevel = i857[31]
  i856.streamingMipmapsAddAllCameras = !!i857[32]
  i856.streamingMipmapsMaxLevelReduction = i857[33]
  i856.streamingMipmapsRenderersPerFrame = i857[34]
  i856.resolutionScalingFixedDPIFactor = i857[35]
  i856.streamingMipmapsMaxFileIORequests = i857[36]
  i856.currentQualityLevel = i857[37]
  return i856
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i864 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i865 = data
  request.r(i865[0], i865[1], 0, i864, 'm_ObjectArgument')
  i864.m_ObjectArgumentAssemblyTypeName = i865[2]
  i864.m_IntArgument = i865[3]
  i864.m_FloatArgument = i865[4]
  i864.m_StringArgument = i865[5]
  i864.m_BoolArgument = !!i865[6]
  return i864
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i866 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i867 = data
  i866.m_XCoordinate = i867[0]
  i866.m_YCoordinate = i867[1]
  return i866
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i868 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i869 = data
  i868.m_XPositionAdjustment = i869[0]
  i868.m_YPositionAdjustment = i869[1]
  return i868
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i870 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i871 = data
  i870.xPlacement = i871[0]
  i870.yPlacement = i871[1]
  i870.xAdvance = i871[2]
  i870.yAdvance = i871[3]
  return i870
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.CanvasGroup":{"m_Alpha":0,"m_Interactable":1,"m_BlocksRaycasts":2,"m_IgnoreParentGroups":3,"enabled":4},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"31":[32],"33":[32],"34":[32],"35":[32],"36":[32],"37":[32],"38":[39],"40":[2],"41":[42],"43":[42],"44":[42],"45":[42],"46":[42],"47":[42],"48":[49],"50":[49],"51":[49],"52":[49],"53":[49],"54":[49],"55":[49],"56":[49],"57":[49],"58":[49],"59":[49],"60":[49],"61":[49],"62":[2],"63":[64],"65":[66],"67":[66],"8":[7],"68":[2],"69":[13],"70":[71],"72":[2],"73":[74],"75":[5],"76":[8],"77":[7],"78":[64,7],"17":[7,11],"79":[7],"80":[11,7],"81":[64],"82":[11,7],"83":[7],"84":[85],"86":[85],"87":[85],"88":[7],"89":[7],"10":[8],"13":[11,7],"90":[7],"9":[8],"91":[7],"92":[7],"93":[7],"94":[7],"95":[7],"96":[7],"97":[7],"20":[7],"98":[7],"12":[11,7],"99":[7],"100":[7],"15":[7],"101":[7],"102":[11,7],"103":[7],"104":[5],"105":[5],"6":[5],"106":[5],"107":[2],"108":[2]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.RawImage","UnityEngine.UI.Image","UnityEngine.Sprite","UnityEngine.UI.ScrollRect","UnityEngine.UI.Button","TMPro.TextMeshProUGUI","TMPro.TMP_FontAsset","UnityEngine.Material","UnityEngine.UI.Mask","UnityEngine.CanvasGroup","UnityEngine.AudioSource","UnityEngine.AudioClip","UnityEngine.MonoBehaviour","MelonAd.WeaponInventoryPLA","TMPro.TMP_Settings","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.Font","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","MelonAd.CameraFit","MelonAd.CtaOverlay","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","UnityEngine.InputSystem.UI.InputSystemUIInputModule","UnityEngine.InputSystem.UI.TrackedDeviceRaycaster","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.Scrollbar","UnityEngine.UI.Slider","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.60f1";

Deserializers.productName = "SRP_V05";

Deserializers.lunaInitializationTime = "10/12/2026 09:00:17";

Deserializers.lunaDaysRunning = "57.0";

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

Deserializers.buildID = "7ab8fb85-f413-445d-8f21-72832f89559c";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","InputSystem","InputSystem","RunInitialUpdate"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","InputSystem","Plugins","InputForUI","InputSystemProvider","Bootstrap"],["UnityEngine","InputSystem","UI","InputSystemUIInputModule","ResetDefaultActions"],["UnityEngine","InputSystem","InputSystem","RunInitializeInPlayer"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

