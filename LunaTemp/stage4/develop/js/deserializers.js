var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i412 = root || request.c( 'UnityEngine.JointSpring' )
  var i413 = data
  i412.spring = i413[0]
  i412.damper = i413[1]
  i412.targetPosition = i413[2]
  return i412
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i414 = root || request.c( 'UnityEngine.JointMotor' )
  var i415 = data
  i414.m_TargetVelocity = i415[0]
  i414.m_Force = i415[1]
  i414.m_FreeSpin = i415[2]
  return i414
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i416 = root || request.c( 'UnityEngine.JointLimits' )
  var i417 = data
  i416.m_Min = i417[0]
  i416.m_Max = i417[1]
  i416.m_Bounciness = i417[2]
  i416.m_BounceMinVelocity = i417[3]
  i416.m_ContactDistance = i417[4]
  i416.minBounce = i417[5]
  i416.maxBounce = i417[6]
  return i416
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i418 = root || request.c( 'UnityEngine.JointDrive' )
  var i419 = data
  i418.m_PositionSpring = i419[0]
  i418.m_PositionDamper = i419[1]
  i418.m_MaximumForce = i419[2]
  i418.m_UseAcceleration = i419[3]
  return i418
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i420 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i421 = data
  i420.m_Spring = i421[0]
  i420.m_Damper = i421[1]
  return i420
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i422 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i423 = data
  i422.m_Limit = i423[0]
  i422.m_Bounciness = i423[1]
  i422.m_ContactDistance = i423[2]
  return i422
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i424 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i425 = data
  i424.m_ExtremumSlip = i425[0]
  i424.m_ExtremumValue = i425[1]
  i424.m_AsymptoteSlip = i425[2]
  i424.m_AsymptoteValue = i425[3]
  i424.m_Stiffness = i425[4]
  return i424
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i426 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i427 = data
  i426.m_LowerAngle = i427[0]
  i426.m_UpperAngle = i427[1]
  return i426
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i428 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i429 = data
  i428.m_MotorSpeed = i429[0]
  i428.m_MaximumMotorTorque = i429[1]
  return i428
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i430 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i431 = data
  i430.m_DampingRatio = i431[0]
  i430.m_Frequency = i431[1]
  i430.m_Angle = i431[2]
  return i430
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i432 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i433 = data
  i432.m_LowerTranslation = i433[0]
  i432.m_UpperTranslation = i433[1]
  return i432
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i434 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i435 = data
  i434.name = i435[0]
  i434.width = i435[1]
  i434.height = i435[2]
  i434.mipmapCount = i435[3]
  i434.anisoLevel = i435[4]
  i434.filterMode = i435[5]
  i434.hdr = !!i435[6]
  i434.format = i435[7]
  i434.wrapMode = i435[8]
  i434.alphaIsTransparency = !!i435[9]
  i434.alphaSource = i435[10]
  i434.graphicsFormat = i435[11]
  i434.sRGBTexture = !!i435[12]
  i434.desiredColorSpace = i435[13]
  i434.wrapU = i435[14]
  i434.wrapV = i435[15]
  return i434
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i436 = root || new pc.UnityMaterial()
  var i437 = data
  i436.name = i437[0]
  request.r(i437[1], i437[2], 0, i436, 'shader')
  i436.renderQueue = i437[3]
  i436.enableInstancing = !!i437[4]
  var i439 = i437[5]
  var i438 = []
  for(var i = 0; i < i439.length; i += 1) {
    i438.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i439[i + 0]) );
  }
  i436.floatParameters = i438
  var i441 = i437[6]
  var i440 = []
  for(var i = 0; i < i441.length; i += 1) {
    i440.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i441[i + 0]) );
  }
  i436.colorParameters = i440
  var i443 = i437[7]
  var i442 = []
  for(var i = 0; i < i443.length; i += 1) {
    i442.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i443[i + 0]) );
  }
  i436.vectorParameters = i442
  var i445 = i437[8]
  var i444 = []
  for(var i = 0; i < i445.length; i += 1) {
    i444.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i445[i + 0]) );
  }
  i436.textureParameters = i444
  var i447 = i437[9]
  var i446 = []
  for(var i = 0; i < i447.length; i += 1) {
    i446.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i447[i + 0]) );
  }
  i436.materialFlags = i446
  return i436
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i450 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i451 = data
  i450.name = i451[0]
  i450.value = i451[1]
  return i450
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i454 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i455 = data
  i454.name = i455[0]
  i454.value = new pc.Color(i455[1], i455[2], i455[3], i455[4])
  return i454
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i458 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i459 = data
  i458.name = i459[0]
  i458.value = new pc.Vec4( i459[1], i459[2], i459[3], i459[4] )
  return i458
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i462 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i463 = data
  i462.name = i463[0]
  request.r(i463[1], i463[2], 0, i462, 'value')
  return i462
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i466 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i467 = data
  i466.name = i467[0]
  i466.enabled = !!i467[1]
  return i466
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i468 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i469 = data
  i468.name = i469[0]
  i468.index = i469[1]
  i468.startup = !!i469[2]
  return i468
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i470 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i471 = data
  i470.aspect = i471[0]
  i470.orthographic = !!i471[1]
  i470.orthographicSize = i471[2]
  i470.backgroundColor = new pc.Color(i471[3], i471[4], i471[5], i471[6])
  i470.nearClipPlane = i471[7]
  i470.farClipPlane = i471[8]
  i470.fieldOfView = i471[9]
  i470.depth = i471[10]
  i470.clearFlags = i471[11]
  i470.cullingMask = i471[12]
  i470.rect = i471[13]
  request.r(i471[14], i471[15], 0, i470, 'targetTexture')
  i470.usePhysicalProperties = !!i471[16]
  i470.focalLength = i471[17]
  i470.sensorSize = new pc.Vec2( i471[18], i471[19] )
  i470.lensShift = new pc.Vec2( i471[20], i471[21] )
  i470.gateFit = i471[22]
  i470.commandBufferCount = i471[23]
  i470.cameraType = i471[24]
  i470.enabled = !!i471[25]
  return i470
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i472 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i473 = data
  i472.name = i473[0]
  i472.tagId = i473[1]
  i472.enabled = !!i473[2]
  i472.isStatic = !!i473[3]
  i472.layer = i473[4]
  return i472
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i474 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i475 = data
  request.r(i475[0], i475[1], 0, i474, 'm_FirstSelected')
  i474.m_sendNavigationEvents = !!i475[2]
  i474.m_DragThreshold = i475[3]
  return i474
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i476 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i477 = data
  i476.m_HorizontalAxis = i477[0]
  i476.m_VerticalAxis = i477[1]
  i476.m_SubmitButton = i477[2]
  i476.m_CancelButton = i477[3]
  i476.m_InputActionsPerSecond = i477[4]
  i476.m_RepeatDelay = i477[5]
  i476.m_ForceModuleActive = !!i477[6]
  i476.m_SendPointerHoverToParent = !!i477[7]
  return i476
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i478 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i479 = data
  i478.pivot = new pc.Vec2( i479[0], i479[1] )
  i478.anchorMin = new pc.Vec2( i479[2], i479[3] )
  i478.anchorMax = new pc.Vec2( i479[4], i479[5] )
  i478.sizeDelta = new pc.Vec2( i479[6], i479[7] )
  i478.anchoredPosition3D = new pc.Vec3( i479[8], i479[9], i479[10] )
  i478.rotation = new pc.Quat(i479[11], i479[12], i479[13], i479[14])
  i478.scale = new pc.Vec3( i479[15], i479[16], i479[17] )
  return i478
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i480 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i481 = data
  i480.planeDistance = i481[0]
  i480.referencePixelsPerUnit = i481[1]
  i480.isFallbackOverlay = !!i481[2]
  i480.renderMode = i481[3]
  i480.renderOrder = i481[4]
  i480.sortingLayerName = i481[5]
  i480.sortingOrder = i481[6]
  i480.scaleFactor = i481[7]
  request.r(i481[8], i481[9], 0, i480, 'worldCamera')
  i480.overrideSorting = !!i481[10]
  i480.pixelPerfect = !!i481[11]
  i480.targetDisplay = i481[12]
  i480.overridePixelPerfect = !!i481[13]
  i480.enabled = !!i481[14]
  return i480
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i482 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i483 = data
  i482.m_IgnoreReversedGraphics = !!i483[0]
  i482.m_BlockingObjects = i483[1]
  i482.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i483[2] )
  return i482
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i484 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i485 = data
  i484.m_UiScaleMode = i485[0]
  i484.m_ReferencePixelsPerUnit = i485[1]
  i484.m_ScaleFactor = i485[2]
  i484.m_ReferenceResolution = new pc.Vec2( i485[3], i485[4] )
  i484.m_ScreenMatchMode = i485[5]
  i484.m_MatchWidthOrHeight = i485[6]
  i484.m_PhysicalUnit = i485[7]
  i484.m_FallbackScreenDPI = i485[8]
  i484.m_DefaultSpriteDPI = i485[9]
  i484.m_DynamicPixelsPerUnit = i485[10]
  i484.m_PresetInfoIsWorld = !!i485[11]
  return i484
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i486 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i487 = data
  i486.cullTransparentMesh = !!i487[0]
  return i486
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i488 = root || request.c( 'UnityEngine.UI.Image' )
  var i489 = data
  request.r(i489[0], i489[1], 0, i488, 'm_Sprite')
  i488.m_Type = i489[2]
  i488.m_PreserveAspect = !!i489[3]
  i488.m_FillCenter = !!i489[4]
  i488.m_FillMethod = i489[5]
  i488.m_FillAmount = i489[6]
  i488.m_FillClockwise = !!i489[7]
  i488.m_FillOrigin = i489[8]
  i488.m_UseSpriteMesh = !!i489[9]
  i488.m_PixelsPerUnitMultiplier = i489[10]
  request.r(i489[11], i489[12], 0, i488, 'm_Material')
  i488.m_Maskable = !!i489[13]
  i488.m_Color = new pc.Color(i489[14], i489[15], i489[16], i489[17])
  i488.m_RaycastTarget = !!i489[18]
  i488.m_RaycastPadding = new pc.Vec4( i489[19], i489[20], i489[21], i489[22] )
  return i488
}

Deserializers["ScreenPressListener"] = function (request, data, root) {
  var i490 = root || request.c( 'ScreenPressListener' )
  var i491 = data
  request.r(i491[0], i491[1], 0, i490, 'luna')
  return i490
}

Deserializers["ChristmasGameplayInput"] = function (request, data, root) {
  var i492 = root || request.c( 'ChristmasGameplayInput' )
  var i493 = data
  request.r(i493[0], i493[1], 0, i492, 'gameplay')
  return i492
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i494 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i495 = data
  request.r(i495[0], i495[1], 0, i494, 'animatorController')
  request.r(i495[2], i495[3], 0, i494, 'avatar')
  i494.updateMode = i495[4]
  i494.hasTransformHierarchy = !!i495[5]
  i494.applyRootMotion = !!i495[6]
  var i497 = i495[7]
  var i496 = []
  for(var i = 0; i < i497.length; i += 2) {
  request.r(i497[i + 0], i497[i + 1], 2, i496, '')
  }
  i494.humanBones = i496
  i494.enabled = !!i495[8]
  return i494
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i500 = root || request.c( 'UnityEngine.UI.Button' )
  var i501 = data
  i500.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i501[0], i500.m_OnClick)
  i500.m_Navigation = request.d('UnityEngine.UI.Navigation', i501[1], i500.m_Navigation)
  i500.m_Transition = i501[2]
  i500.m_Colors = request.d('UnityEngine.UI.ColorBlock', i501[3], i500.m_Colors)
  i500.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i501[4], i500.m_SpriteState)
  i500.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i501[5], i500.m_AnimationTriggers)
  i500.m_Interactable = !!i501[6]
  request.r(i501[7], i501[8], 0, i500, 'm_TargetGraphic')
  return i500
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i502 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i503 = data
  i502.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i503[0], i502.m_PersistentCalls)
  return i502
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i504 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i505 = data
  var i507 = i505[0]
  var i506 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i507.length; i += 1) {
    i506.add(request.d('UnityEngine.Events.PersistentCall', i507[i + 0]));
  }
  i504.m_Calls = i506
  return i504
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i510 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i511 = data
  request.r(i511[0], i511[1], 0, i510, 'm_Target')
  i510.m_TargetAssemblyTypeName = i511[2]
  i510.m_MethodName = i511[3]
  i510.m_Mode = i511[4]
  i510.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i511[5], i510.m_Arguments)
  i510.m_CallState = i511[6]
  return i510
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i512 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i513 = data
  i512.m_Mode = i513[0]
  i512.m_WrapAround = !!i513[1]
  request.r(i513[2], i513[3], 0, i512, 'm_SelectOnUp')
  request.r(i513[4], i513[5], 0, i512, 'm_SelectOnDown')
  request.r(i513[6], i513[7], 0, i512, 'm_SelectOnLeft')
  request.r(i513[8], i513[9], 0, i512, 'm_SelectOnRight')
  return i512
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i514 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i515 = data
  i514.m_NormalColor = new pc.Color(i515[0], i515[1], i515[2], i515[3])
  i514.m_HighlightedColor = new pc.Color(i515[4], i515[5], i515[6], i515[7])
  i514.m_PressedColor = new pc.Color(i515[8], i515[9], i515[10], i515[11])
  i514.m_SelectedColor = new pc.Color(i515[12], i515[13], i515[14], i515[15])
  i514.m_DisabledColor = new pc.Color(i515[16], i515[17], i515[18], i515[19])
  i514.m_ColorMultiplier = i515[20]
  i514.m_FadeDuration = i515[21]
  return i514
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i516 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i517 = data
  request.r(i517[0], i517[1], 0, i516, 'm_HighlightedSprite')
  request.r(i517[2], i517[3], 0, i516, 'm_PressedSprite')
  request.r(i517[4], i517[5], 0, i516, 'm_SelectedSprite')
  request.r(i517[6], i517[7], 0, i516, 'm_DisabledSprite')
  return i516
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i518 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i519 = data
  i518.m_NormalTrigger = i519[0]
  i518.m_HighlightedTrigger = i519[1]
  i518.m_PressedTrigger = i519[2]
  i518.m_SelectedTrigger = i519[3]
  i518.m_DisabledTrigger = i519[4]
  return i518
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i520 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i521 = data
  request.r(i521[0], i521[1], 0, i520, 'm_Texture')
  i520.m_UVRect = UnityEngine.Rect.MinMaxRect(i521[2], i521[3], i521[4], i521[5])
  request.r(i521[6], i521[7], 0, i520, 'm_Material')
  i520.m_Maskable = !!i521[8]
  i520.m_Color = new pc.Color(i521[9], i521[10], i521[11], i521[12])
  i520.m_RaycastTarget = !!i521[13]
  i520.m_RaycastPadding = new pc.Vec4( i521[14], i521[15], i521[16], i521[17] )
  return i520
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i522 = root || request.c( 'LayoutController' )
  var i523 = data
  request.r(i523[0], i523[1], 0, i522, 'cam')
  request.r(i523[2], i523[3], 0, i522, 'christmasFrame')
  request.r(i523[4], i523[5], 0, i522, 'hud')
  i522.volcanoLift = i523[6]
  i522.icicleOffset = new pc.Vec2( i523[7], i523[8] )
  return i522
}

Deserializers["LunaController"] = function (request, data, root) {
  var i524 = root || request.c( 'LunaController' )
  var i525 = data
  i524.attackerSkin = i525[0]
  i524.icicleSkin = i525[1]
  i524.lavaSkin = i525[2]
  i524.hammerSkin = i525[3]
  i524.cardOne = i525[4]
  i524.cardTwo = i525[5]
  i524.cardThree = i525[6]
  request.r(i525[7], i525[8], 0, i524, 'BGM')
  i524.UseTime = !!i525[9]
  i524.TimePlay = i525[10]
  i524.LimitClick = !!i525[11]
  i524.MaxClick = i525[12]
  request.r(i525[13], i525[14], 0, i524, 'musicSource')
  var i527 = i525[15]
  var i526 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i527.length; i += 2) {
  request.r(i527[i + 0], i527[i + 1], 1, i526, '')
  }
  i524.CTA = i526
  request.r(i525[16], i525[17], 0, i524, 'endCard')
  return i524
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i530 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i531 = data
  request.r(i531[0], i531[1], 0, i530, 'clip')
  request.r(i531[2], i531[3], 0, i530, 'outputAudioMixerGroup')
  i530.playOnAwake = !!i531[4]
  i530.loop = !!i531[5]
  i530.time = i531[6]
  i530.volume = i531[7]
  i530.pitch = i531[8]
  i530.enabled = !!i531[9]
  return i530
}

Deserializers["ChristmasGameplay"] = function (request, data, root) {
  var i532 = root || request.c( 'ChristmasGameplay' )
  var i533 = data
  var i535 = i533[0]
  var i534 = []
  for(var i = 0; i < i535.length; i += 1) {
    i534.push( request.d('SPSAppearance', i535[i + 0]) );
  }
  i532.characters = i534
  request.r(i533[1], i533[2], 0, i532, 'attacker')
  request.r(i533[3], i533[4], 0, i532, 'victim')
  request.r(i533[5], i533[6], 0, i532, 'snow')
  request.r(i533[7], i533[8], 0, i532, 'pit')
  request.r(i533[9], i533[10], 0, i532, 'stand')
  request.r(i533[11], i533[12], 0, i532, 'posts')
  request.r(i533[13], i533[14], 0, i532, 'choices')
  request.r(i533[15], i533[16], 0, i532, 'frame')
  request.r(i533[17], i533[18], 0, i532, 'weapon')
  request.r(i533[19], i533[20], 0, i532, 'guide')
  request.r(i533[21], i533[22], 0, i532, 'liquid')
  var i537 = i533[23]
  var i536 = []
  for(var i = 0; i < i537.length; i += 2) {
  request.r(i537[i + 0], i537[i + 1], 2, i536, '')
  }
  i532.flakes = i536
  request.r(i533[24], i533[25], 0, i532, 'tool')
  request.r(i533[26], i533[27], 0, i532, 'liquidFill')
  var i539 = i533[28]
  var i538 = []
  for(var i = 0; i < i539.length; i += 2) {
  request.r(i539[i + 0], i539[i + 1], 2, i538, '')
  }
  i532.poolFrames = i538
  var i541 = i533[29]
  var i540 = []
  for(var i = 0; i < i541.length; i += 2) {
  request.r(i541[i + 0], i541[i + 1], 2, i540, '')
  }
  i532.drops = i540
  request.r(i533[30], i533[31], 0, i532, 'icicle')
  request.r(i533[32], i533[33], 0, i532, 'hammer')
  var i543 = i533[34]
  var i542 = []
  for(var i = 0; i < i543.length; i += 2) {
  request.r(i543[i + 0], i543[i + 1], 2, i542, '')
  }
  i532.cards = i542
  var i545 = i533[35]
  var i544 = []
  for(var i = 0; i < i545.length; i += 2) {
  request.r(i545[i + 0], i545[i + 1], 2, i544, '')
  }
  i532.cardPictures = i544
  var i547 = i533[36]
  var i546 = []
  for(var i = 0; i < i547.length; i += 2) {
  request.r(i547[i + 0], i547[i + 1], 2, i546, '')
  }
  i532.cardFaces = i546
  var i549 = i533[37]
  var i548 = []
  for(var i = 0; i < i549.length; i += 2) {
  request.r(i549[i + 0], i549[i + 1], 2, i548, '')
  }
  i532.liquids = i548
  var i551 = i533[38]
  var i550 = []
  for(var i = 0; i < i551.length; i += 2) {
  request.r(i551[i + 0], i551[i + 1], 2, i550, '')
  }
  i532.syringes = i550
  request.r(i533[39], i533[40], 0, i532, 'cardBack')
  request.r(i533[41], i533[42], 0, i532, 'luna')
  request.r(i533[43], i533[44], 0, i532, 'sound')
  request.r(i533[45], i533[46], 0, i532, 'hit')
  request.r(i533[47], i533[48], 0, i532, 'burn')
  request.r(i533[49], i533[50], 0, i532, 'pick')
  request.r(i533[51], i533[52], 0, i532, 'splash')
  request.r(i533[53], i533[54], 0, i532, 'acid')
  request.r(i533[55], i533[56], 0, i532, 'worldCamera')
  request.r(i533[57], i533[58], 0, i532, 'handAnimation')
  request.r(i533[59], i533[60], 0, i532, 'choiceAnimation')
  request.r(i533[61], i533[62], 0, i532, 'hammerHit')
  return i532
}

Deserializers["SPSAppearance"] = function (request, data, root) {
  var i554 = root || request.c( 'SPSAppearance' )
  var i555 = data
  request.r(i555[0], i555[1], 0, i554, 'foreground')
  request.r(i555[2], i555[3], 0, i554, 'elfPortrait')
  request.r(i555[4], i555[5], 0, i554, 'santaPortrait')
  request.r(i555[6], i555[7], 0, i554, 'head')
  request.r(i555[8], i555[9], 0, i554, 'body')
  request.r(i555[10], i555[11], 0, i554, 'leftArm')
  request.r(i555[12], i555[13], 0, i554, 'rightArm')
  request.r(i555[14], i555[15], 0, i554, 'leftLeg')
  request.r(i555[16], i555[17], 0, i554, 'rightLeg')
  i554.headInset = i555[18]
  var i557 = i555[19]
  var i556 = []
  for(var i = 0; i < i557.length; i += 2) {
  request.r(i557[i + 0], i557[i + 1], 2, i556, '')
  }
  i554.santaClothing = i556
  var i559 = i555[20]
  var i558 = []
  for(var i = 0; i < i559.length; i += 2) {
  request.r(i559[i + 0], i559[i + 1], 2, i558, '')
  }
  i554.elfClothing = i558
  i554.beardAnchor = new pc.Vec2( i555[21], i555[22] )
  i554.beardSize = new pc.Vec2( i555[23], i555[24] )
  i554.brimAnchor = new pc.Vec2( i555[25], i555[26] )
  i554.elfBrimOffsetX = i555[27]
  i554.santaBrimDrop = i555[28]
  i554.earBounds = new pc.Vec4( i555[29], i555[30], i555[31], i555[32] )
  var i561 = i555[33]
  var i560 = []
  for(var i = 0; i < i561.length; i += 4) {
    i560.push( new pc.Vec4( i561[i + 0], i561[i + 1], i561[i + 2], i561[i + 3] ) );
  }
  i554.detailRegions = i560
  i554.raisedEyes = new pc.Vec4( i555[34], i555[35], i555[36], i555[37] )
  i554.hasRaisedEyes = !!i555[38]
  return i554
}

Deserializers["ChristmasWorldSprite"] = function (request, data, root) {
  var i574 = root || request.c( 'ChristmasWorldSprite' )
  var i575 = data
  request.r(i575[0], i575[1], 0, i574, 'visual')
  request.r(i575[2], i575[3], 0, i574, 'solid')
  i574.preserveAspect = !!i575[4]
  return i574
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i576 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i577 = data
  i576.color = new pc.Color(i577[0], i577[1], i577[2], i577[3])
  request.r(i577[4], i577[5], 0, i576, 'sprite')
  i576.flipX = !!i577[6]
  i576.flipY = !!i577[7]
  i576.drawMode = i577[8]
  i576.size = new pc.Vec2( i577[9], i577[10] )
  i576.tileMode = i577[11]
  i576.adaptiveModeThreshold = i577[12]
  i576.maskInteraction = i577[13]
  i576.spriteSortPoint = i577[14]
  i576.enabled = !!i577[15]
  request.r(i577[16], i577[17], 0, i576, 'sharedMaterial')
  var i579 = i577[18]
  var i578 = []
  for(var i = 0; i < i579.length; i += 2) {
  request.r(i579[i + 0], i579[i + 1], 2, i578, '')
  }
  i576.sharedMaterials = i578
  i576.receiveShadows = !!i577[19]
  i576.shadowCastingMode = i577[20]
  i576.sortingLayerID = i577[21]
  i576.sortingOrder = i577[22]
  i576.lightmapIndex = i577[23]
  i576.lightmapSceneIndex = i577[24]
  i576.lightmapScaleOffset = new pc.Vec4( i577[25], i577[26], i577[27], i577[28] )
  i576.lightProbeUsage = i577[29]
  i576.reflectionProbeUsage = i577[30]
  return i576
}

Deserializers["ChristmasActor"] = function (request, data, root) {
  var i582 = root || request.c( 'ChristmasActor' )
  var i583 = data
  request.r(i583[0], i583[1], 0, i582, 'head')
  request.r(i583[2], i583[3], 0, i582, 'torso')
  var i585 = i583[4]
  var i584 = []
  for(var i = 0; i < i585.length; i += 2) {
  request.r(i585[i + 0], i585[i + 1], 2, i584, '')
  }
  i582.arms = i584
  var i587 = i583[5]
  var i586 = []
  for(var i = 0; i < i587.length; i += 2) {
  request.r(i587[i + 0], i587[i + 1], 2, i586, '')
  }
  i582.legs = i586
  request.r(i583[6], i583[7], 0, i582, 'face')
  request.r(i583[8], i583[9], 0, i582, 'chest')
  var i589 = i583[10]
  var i588 = []
  for(var i = 0; i < i589.length; i += 2) {
  request.r(i589[i + 0], i589[i + 1], 2, i588, '')
  }
  i582.limb = i588
  request.r(i583[11], i583[12], 0, i582, 'santaHead')
  request.r(i583[13], i583[14], 0, i582, 'elfHead')
  request.r(i583[15], i583[16], 0, i582, 'beard')
  var i591 = i583[17]
  var i590 = []
  for(var i = 0; i < i591.length; i += 2) {
  request.r(i591[i + 0], i591[i + 1], 2, i590, '')
  }
  i582.skin = i590
  request.r(i583[18], i583[19], 0, i582, 'santaHat')
  request.r(i583[20], i583[21], 0, i582, 'elfHat')
  request.r(i583[22], i583[23], 0, i582, 'ears')
  request.r(i583[24], i583[25], 0, i582, 'rightWristRope')
  request.r(i583[26], i583[27], 0, i582, 'leftWristRope')
  return i582
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i592 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i593 = data
  i592.ambientIntensity = i593[0]
  i592.reflectionIntensity = i593[1]
  i592.ambientMode = i593[2]
  i592.ambientLight = new pc.Color(i593[3], i593[4], i593[5], i593[6])
  i592.ambientSkyColor = new pc.Color(i593[7], i593[8], i593[9], i593[10])
  i592.ambientGroundColor = new pc.Color(i593[11], i593[12], i593[13], i593[14])
  i592.ambientEquatorColor = new pc.Color(i593[15], i593[16], i593[17], i593[18])
  i592.fogColor = new pc.Color(i593[19], i593[20], i593[21], i593[22])
  i592.fogEndDistance = i593[23]
  i592.fogStartDistance = i593[24]
  i592.fogDensity = i593[25]
  i592.fog = !!i593[26]
  request.r(i593[27], i593[28], 0, i592, 'skybox')
  i592.fogMode = i593[29]
  var i595 = i593[30]
  var i594 = []
  for(var i = 0; i < i595.length; i += 1) {
    i594.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i595[i + 0]) );
  }
  i592.lightmaps = i594
  i592.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i593[31], i592.lightProbes)
  i592.lightmapsMode = i593[32]
  i592.mixedBakeMode = i593[33]
  i592.environmentLightingMode = i593[34]
  i592.ambientProbe = new pc.SphericalHarmonicsL2(i593[35])
  request.r(i593[36], i593[37], 0, i592, 'customReflection')
  request.r(i593[38], i593[39], 0, i592, 'defaultReflection')
  i592.defaultReflectionMode = i593[40]
  i592.defaultReflectionResolution = i593[41]
  i592.sunLightObjectId = i593[42]
  i592.pixelLightCount = i593[43]
  i592.defaultReflectionHDR = !!i593[44]
  i592.hasLightDataAsset = !!i593[45]
  i592.hasManualGenerate = !!i593[46]
  return i592
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i598 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i599 = data
  request.r(i599[0], i599[1], 0, i598, 'lightmapColor')
  request.r(i599[2], i599[3], 0, i598, 'lightmapDirection')
  request.r(i599[4], i599[5], 0, i598, 'shadowMask')
  return i598
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i600 = root || new UnityEngine.LightProbes()
  var i601 = data
  return i600
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i608 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i609 = data
  var i611 = i609[0]
  var i610 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i611.length; i += 1) {
    i610.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i611[i + 0]));
  }
  i608.ShaderCompilationErrors = i610
  i608.name = i609[1]
  i608.guid = i609[2]
  var i613 = i609[3]
  var i612 = []
  for(var i = 0; i < i613.length; i += 1) {
    i612.push( i613[i + 0] );
  }
  i608.shaderDefinedKeywords = i612
  var i615 = i609[4]
  var i614 = []
  for(var i = 0; i < i615.length; i += 1) {
    i614.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i615[i + 0]) );
  }
  i608.passes = i614
  var i617 = i609[5]
  var i616 = []
  for(var i = 0; i < i617.length; i += 1) {
    i616.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i617[i + 0]) );
  }
  i608.usePasses = i616
  var i619 = i609[6]
  var i618 = []
  for(var i = 0; i < i619.length; i += 1) {
    i618.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i619[i + 0]) );
  }
  i608.defaultParameterValues = i618
  request.r(i609[7], i609[8], 0, i608, 'unityFallbackShader')
  i608.readDepth = !!i609[9]
  i608.hasDepthOnlyPass = !!i609[10]
  i608.isCreatedByShaderGraph = !!i609[11]
  i608.disableBatching = !!i609[12]
  i608.compiled = !!i609[13]
  return i608
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i622 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i623 = data
  i622.shaderName = i623[0]
  i622.errorMessage = i623[1]
  return i622
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i628 = root || new pc.UnityShaderPass()
  var i629 = data
  i628.id = i629[0]
  i628.subShaderIndex = i629[1]
  i628.name = i629[2]
  i628.passType = i629[3]
  i628.grabPassTextureName = i629[4]
  i628.usePass = !!i629[5]
  i628.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i629[6], i628.zTest)
  i628.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i629[7], i628.zWrite)
  i628.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i629[8], i628.culling)
  i628.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i629[9], i628.blending)
  i628.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i629[10], i628.alphaBlending)
  i628.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i629[11], i628.colorWriteMask)
  i628.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i629[12], i628.offsetUnits)
  i628.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i629[13], i628.offsetFactor)
  i628.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i629[14], i628.stencilRef)
  i628.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i629[15], i628.stencilReadMask)
  i628.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i629[16], i628.stencilWriteMask)
  i628.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i629[17], i628.stencilOp)
  i628.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i629[18], i628.stencilOpFront)
  i628.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i629[19], i628.stencilOpBack)
  var i631 = i629[20]
  var i630 = []
  for(var i = 0; i < i631.length; i += 1) {
    i630.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i631[i + 0]) );
  }
  i628.tags = i630
  var i633 = i629[21]
  var i632 = []
  for(var i = 0; i < i633.length; i += 1) {
    i632.push( i633[i + 0] );
  }
  i628.passDefinedKeywords = i632
  var i635 = i629[22]
  var i634 = []
  for(var i = 0; i < i635.length; i += 1) {
    i634.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i635[i + 0]) );
  }
  i628.passDefinedKeywordGroups = i634
  var i637 = i629[23]
  var i636 = []
  for(var i = 0; i < i637.length; i += 1) {
    i636.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i637[i + 0]) );
  }
  i628.variants = i636
  var i639 = i629[24]
  var i638 = []
  for(var i = 0; i < i639.length; i += 1) {
    i638.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i639[i + 0]) );
  }
  i628.excludedVariants = i638
  i628.hasDepthReader = !!i629[25]
  return i628
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i640 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i641 = data
  i640.val = i641[0]
  i640.name = i641[1]
  return i640
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i642 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i643 = data
  i642.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i643[0], i642.src)
  i642.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i643[1], i642.dst)
  i642.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i643[2], i642.op)
  return i642
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i644 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i645 = data
  i644.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i645[0], i644.pass)
  i644.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i645[1], i644.fail)
  i644.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i645[2], i644.zFail)
  i644.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i645[3], i644.comp)
  return i644
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i648 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i649 = data
  i648.name = i649[0]
  i648.value = i649[1]
  return i648
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i652 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i653 = data
  var i655 = i653[0]
  var i654 = []
  for(var i = 0; i < i655.length; i += 1) {
    i654.push( i655[i + 0] );
  }
  i652.keywords = i654
  i652.hasDiscard = !!i653[1]
  return i652
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i658 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i659 = data
  i658.passId = i659[0]
  i658.subShaderIndex = i659[1]
  var i661 = i659[2]
  var i660 = []
  for(var i = 0; i < i661.length; i += 1) {
    i660.push( i661[i + 0] );
  }
  i658.keywords = i660
  i658.vertexProgram = i659[3]
  i658.fragmentProgram = i659[4]
  i658.exportedForWebGl2 = !!i659[5]
  i658.readDepth = !!i659[6]
  return i658
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i664 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i665 = data
  request.r(i665[0], i665[1], 0, i664, 'shader')
  i664.pass = i665[2]
  return i664
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i668 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i669 = data
  i668.name = i669[0]
  i668.type = i669[1]
  i668.value = new pc.Vec4( i669[2], i669[3], i669[4], i669[5] )
  i668.textureValue = i669[6]
  i668.shaderPropertyFlag = i669[7]
  return i668
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i670 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i671 = data
  i670.name = i671[0]
  request.r(i671[1], i671[2], 0, i670, 'texture')
  i670.aabb = i671[3]
  i670.vertices = i671[4]
  i670.triangles = i671[5]
  i670.textureRect = UnityEngine.Rect.MinMaxRect(i671[6], i671[7], i671[8], i671[9])
  i670.packedRect = UnityEngine.Rect.MinMaxRect(i671[10], i671[11], i671[12], i671[13])
  i670.border = new pc.Vec4( i671[14], i671[15], i671[16], i671[17] )
  i670.transparency = i671[18]
  i670.bounds = i671[19]
  i670.pixelsPerUnit = i671[20]
  i670.textureWidth = i671[21]
  i670.textureHeight = i671[22]
  i670.nativeSize = new pc.Vec2( i671[23], i671[24] )
  i670.pivot = new pc.Vec2( i671[25], i671[26] )
  i670.textureRectOffset = new pc.Vec2( i671[27], i671[28] )
  return i670
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i672 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i673 = data
  i672.name = i673[0]
  return i672
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i674 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i675 = data
  i674.name = i675[0]
  i674.wrapMode = i675[1]
  i674.isLooping = !!i675[2]
  i674.length = i675[3]
  var i677 = i675[4]
  var i676 = []
  for(var i = 0; i < i677.length; i += 1) {
    i676.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i677[i + 0]) );
  }
  i674.curves = i676
  var i679 = i675[5]
  var i678 = []
  for(var i = 0; i < i679.length; i += 1) {
    i678.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i679[i + 0]) );
  }
  i674.events = i678
  i674.halfPrecision = !!i675[6]
  i674._frameRate = i675[7]
  i674.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i675[8], i674.localBounds)
  i674.hasMuscleCurves = !!i675[9]
  var i681 = i675[10]
  var i680 = []
  for(var i = 0; i < i681.length; i += 1) {
    i680.push( i681[i + 0] );
  }
  i674.clipMuscleConstant = i680
  i674.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i675[11], i674.clipBindingConstant)
  return i674
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i684 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i685 = data
  i684.path = i685[0]
  i684.hash = i685[1]
  i684.componentType = i685[2]
  i684.property = i685[3]
  i684.keys = i685[4]
  var i687 = i685[5]
  var i686 = []
  for(var i = 0; i < i687.length; i += 1) {
    i686.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i687[i + 0]) );
  }
  i684.objectReferenceKeys = i686
  return i684
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i690 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i691 = data
  i690.time = i691[0]
  request.r(i691[1], i691[2], 0, i690, 'value')
  return i690
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i694 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i695 = data
  i694.functionName = i695[0]
  i694.floatParameter = i695[1]
  i694.intParameter = i695[2]
  i694.stringParameter = i695[3]
  request.r(i695[4], i695[5], 0, i694, 'objectReferenceParameter')
  i694.time = i695[6]
  return i694
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i696 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i697 = data
  i696.center = new pc.Vec3( i697[0], i697[1], i697[2] )
  i696.extends = new pc.Vec3( i697[3], i697[4], i697[5] )
  return i696
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i700 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i701 = data
  var i703 = i701[0]
  var i702 = []
  for(var i = 0; i < i703.length; i += 1) {
    i702.push( i703[i + 0] );
  }
  i700.genericBindings = i702
  var i705 = i701[1]
  var i704 = []
  for(var i = 0; i < i705.length; i += 1) {
    i704.push( i705[i + 0] );
  }
  i700.pptrCurveMapping = i704
  return i700
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i706 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i707 = data
  i706.name = i707[0]
  var i709 = i707[1]
  var i708 = []
  for(var i = 0; i < i709.length; i += 1) {
    i708.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i709[i + 0]) );
  }
  i706.layers = i708
  var i711 = i707[2]
  var i710 = []
  for(var i = 0; i < i711.length; i += 1) {
    i710.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i711[i + 0]) );
  }
  i706.parameters = i710
  i706.animationClips = i707[3]
  i706.avatarUnsupported = i707[4]
  return i706
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i714 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i715 = data
  i714.name = i715[0]
  i714.defaultWeight = i715[1]
  i714.blendingMode = i715[2]
  i714.avatarMask = i715[3]
  i714.syncedLayerIndex = i715[4]
  i714.syncedLayerAffectsTiming = !!i715[5]
  i714.syncedLayers = i715[6]
  i714.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i715[7], i714.stateMachine)
  return i714
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i716 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i717 = data
  i716.id = i717[0]
  i716.name = i717[1]
  i716.path = i717[2]
  var i719 = i717[3]
  var i718 = []
  for(var i = 0; i < i719.length; i += 1) {
    i718.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i719[i + 0]) );
  }
  i716.states = i718
  var i721 = i717[4]
  var i720 = []
  for(var i = 0; i < i721.length; i += 1) {
    i720.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i721[i + 0]) );
  }
  i716.machines = i720
  var i723 = i717[5]
  var i722 = []
  for(var i = 0; i < i723.length; i += 1) {
    i722.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i723[i + 0]) );
  }
  i716.entryStateTransitions = i722
  var i725 = i717[6]
  var i724 = []
  for(var i = 0; i < i725.length; i += 1) {
    i724.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i725[i + 0]) );
  }
  i716.exitStateTransitions = i724
  var i727 = i717[7]
  var i726 = []
  for(var i = 0; i < i727.length; i += 1) {
    i726.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i727[i + 0]) );
  }
  i716.anyStateTransitions = i726
  i716.defaultStateId = i717[8]
  return i716
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i730 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i731 = data
  i730.id = i731[0]
  i730.name = i731[1]
  i730.cycleOffset = i731[2]
  i730.cycleOffsetParameter = i731[3]
  i730.cycleOffsetParameterActive = !!i731[4]
  i730.mirror = !!i731[5]
  i730.mirrorParameter = i731[6]
  i730.mirrorParameterActive = !!i731[7]
  i730.motionId = i731[8]
  i730.nameHash = i731[9]
  i730.fullPathHash = i731[10]
  i730.speed = i731[11]
  i730.speedParameter = i731[12]
  i730.speedParameterActive = !!i731[13]
  i730.tag = i731[14]
  i730.tagHash = i731[15]
  i730.writeDefaultValues = !!i731[16]
  var i733 = i731[17]
  var i732 = []
  for(var i = 0; i < i733.length; i += 2) {
  request.r(i733[i + 0], i733[i + 1], 2, i732, '')
  }
  i730.behaviours = i732
  var i735 = i731[18]
  var i734 = []
  for(var i = 0; i < i735.length; i += 1) {
    i734.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i735[i + 0]) );
  }
  i730.transitions = i734
  return i730
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i740 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i741 = data
  i740.fullPath = i741[0]
  i740.canTransitionToSelf = !!i741[1]
  i740.duration = i741[2]
  i740.exitTime = i741[3]
  i740.hasExitTime = !!i741[4]
  i740.hasFixedDuration = !!i741[5]
  i740.interruptionSource = i741[6]
  i740.offset = i741[7]
  i740.orderedInterruption = !!i741[8]
  i740.destinationStateId = i741[9]
  i740.isExit = !!i741[10]
  i740.mute = !!i741[11]
  i740.solo = !!i741[12]
  var i743 = i741[13]
  var i742 = []
  for(var i = 0; i < i743.length; i += 1) {
    i742.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i743[i + 0]) );
  }
  i740.conditions = i742
  return i740
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i748 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i749 = data
  i748.destinationStateId = i749[0]
  i748.isExit = !!i749[1]
  i748.mute = !!i749[2]
  i748.solo = !!i749[3]
  var i751 = i749[4]
  var i750 = []
  for(var i = 0; i < i751.length; i += 1) {
    i750.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i751[i + 0]) );
  }
  i748.conditions = i750
  return i748
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i754 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i755 = data
  i754.defaultBool = !!i755[0]
  i754.defaultFloat = i755[1]
  i754.defaultInt = i755[2]
  i754.name = i755[3]
  i754.nameHash = i755[4]
  i754.type = i755[5]
  return i754
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i756 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i757 = data
  i756.useSafeMode = !!i757[0]
  i756.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i757[1], i756.safeModeOptions)
  i756.timeScale = i757[2]
  i756.unscaledTimeScale = i757[3]
  i756.useSmoothDeltaTime = !!i757[4]
  i756.maxSmoothUnscaledTime = i757[5]
  i756.rewindCallbackMode = i757[6]
  i756.showUnityEditorReport = !!i757[7]
  i756.logBehaviour = i757[8]
  i756.drawGizmos = !!i757[9]
  i756.defaultRecyclable = !!i757[10]
  i756.defaultAutoPlay = i757[11]
  i756.defaultUpdateType = i757[12]
  i756.defaultTimeScaleIndependent = !!i757[13]
  i756.defaultEaseType = i757[14]
  i756.defaultEaseOvershootOrAmplitude = i757[15]
  i756.defaultEasePeriod = i757[16]
  i756.defaultAutoKill = !!i757[17]
  i756.defaultLoopType = i757[18]
  i756.debugMode = !!i757[19]
  i756.debugStoreTargetId = !!i757[20]
  i756.showPreviewPanel = !!i757[21]
  i756.storeSettingsLocation = i757[22]
  i756.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i757[23], i756.modules)
  i756.createASMDEF = !!i757[24]
  i756.showPlayingTweens = !!i757[25]
  i756.showPausedTweens = !!i757[26]
  return i756
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i758 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i759 = data
  i758.logBehaviour = i759[0]
  i758.nestedTweenFailureBehaviour = i759[1]
  return i758
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i760 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i761 = data
  i760.showPanel = !!i761[0]
  i760.audioEnabled = !!i761[1]
  i760.physicsEnabled = !!i761[2]
  i760.physics2DEnabled = !!i761[3]
  i760.spriteEnabled = !!i761[4]
  i760.uiEnabled = !!i761[5]
  i760.textMeshProEnabled = !!i761[6]
  i760.tk2DEnabled = !!i761[7]
  i760.deAudioEnabled = !!i761[8]
  i760.deUnityExtendedEnabled = !!i761[9]
  i760.epoOutlineEnabled = !!i761[10]
  return i760
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i762 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i763 = data
  var i765 = i763[0]
  var i764 = []
  for(var i = 0; i < i765.length; i += 1) {
    i764.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i765[i + 0]) );
  }
  i762.files = i764
  i762.componentToPrefabIds = i763[1]
  return i762
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i768 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i769 = data
  i768.path = i769[0]
  request.r(i769[1], i769[2], 0, i768, 'unityObject')
  return i768
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i770 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i771 = data
  var i773 = i771[0]
  var i772 = []
  for(var i = 0; i < i773.length; i += 1) {
    i772.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i773[i + 0]) );
  }
  i770.scriptsExecutionOrder = i772
  var i775 = i771[1]
  var i774 = []
  for(var i = 0; i < i775.length; i += 1) {
    i774.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i775[i + 0]) );
  }
  i770.sortingLayers = i774
  var i777 = i771[2]
  var i776 = []
  for(var i = 0; i < i777.length; i += 1) {
    i776.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i777[i + 0]) );
  }
  i770.cullingLayers = i776
  i770.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i771[3], i770.timeSettings)
  i770.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i771[4], i770.physicsSettings)
  i770.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i771[5], i770.physics2DSettings)
  i770.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i771[6], i770.qualitySettings)
  i770.enableRealtimeShadows = !!i771[7]
  i770.enableAutoInstancing = !!i771[8]
  i770.enableStaticBatching = !!i771[9]
  i770.enableDynamicBatching = !!i771[10]
  i770.usePreservativeDynamicBatching = !!i771[11]
  i770.lightmapEncodingQuality = i771[12]
  i770.desiredColorSpace = i771[13]
  var i779 = i771[14]
  var i778 = []
  for(var i = 0; i < i779.length; i += 1) {
    i778.push( i779[i + 0] );
  }
  i770.allTags = i778
  return i770
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i782 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i783 = data
  i782.name = i783[0]
  i782.value = i783[1]
  return i782
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i786 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i787 = data
  i786.id = i787[0]
  i786.name = i787[1]
  i786.value = i787[2]
  return i786
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i790 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i791 = data
  i790.id = i791[0]
  i790.name = i791[1]
  return i790
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i792 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i793 = data
  i792.fixedDeltaTime = i793[0]
  i792.maximumDeltaTime = i793[1]
  i792.timeScale = i793[2]
  i792.maximumParticleTimestep = i793[3]
  return i792
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i794 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i795 = data
  i794.gravity = new pc.Vec3( i795[0], i795[1], i795[2] )
  i794.defaultSolverIterations = i795[3]
  i794.bounceThreshold = i795[4]
  i794.autoSyncTransforms = !!i795[5]
  i794.autoSimulation = !!i795[6]
  var i797 = i795[7]
  var i796 = []
  for(var i = 0; i < i797.length; i += 1) {
    i796.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i797[i + 0]) );
  }
  i794.collisionMatrix = i796
  return i794
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i800 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i801 = data
  i800.enabled = !!i801[0]
  i800.layerId = i801[1]
  i800.otherLayerId = i801[2]
  return i800
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i802 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i803 = data
  request.r(i803[0], i803[1], 0, i802, 'material')
  i802.gravity = new pc.Vec2( i803[2], i803[3] )
  i802.positionIterations = i803[4]
  i802.velocityIterations = i803[5]
  i802.velocityThreshold = i803[6]
  i802.maxLinearCorrection = i803[7]
  i802.maxAngularCorrection = i803[8]
  i802.maxTranslationSpeed = i803[9]
  i802.maxRotationSpeed = i803[10]
  i802.baumgarteScale = i803[11]
  i802.baumgarteTOIScale = i803[12]
  i802.timeToSleep = i803[13]
  i802.linearSleepTolerance = i803[14]
  i802.angularSleepTolerance = i803[15]
  i802.defaultContactOffset = i803[16]
  i802.autoSimulation = !!i803[17]
  i802.queriesHitTriggers = !!i803[18]
  i802.queriesStartInColliders = !!i803[19]
  i802.callbacksOnDisable = !!i803[20]
  i802.reuseCollisionCallbacks = !!i803[21]
  i802.autoSyncTransforms = !!i803[22]
  var i805 = i803[23]
  var i804 = []
  for(var i = 0; i < i805.length; i += 1) {
    i804.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i805[i + 0]) );
  }
  i802.collisionMatrix = i804
  return i802
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i808 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i809 = data
  i808.enabled = !!i809[0]
  i808.layerId = i809[1]
  i808.otherLayerId = i809[2]
  return i808
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i810 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i811 = data
  var i813 = i811[0]
  var i812 = []
  for(var i = 0; i < i813.length; i += 1) {
    i812.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i813[i + 0]) );
  }
  i810.qualityLevels = i812
  var i815 = i811[1]
  var i814 = []
  for(var i = 0; i < i815.length; i += 1) {
    i814.push( i815[i + 0] );
  }
  i810.names = i814
  i810.shadows = i811[2]
  i810.anisotropicFiltering = i811[3]
  i810.antiAliasing = i811[4]
  i810.lodBias = i811[5]
  i810.shadowCascades = i811[6]
  i810.shadowDistance = i811[7]
  i810.shadowmaskMode = i811[8]
  i810.shadowProjection = i811[9]
  i810.shadowResolution = i811[10]
  i810.softParticles = !!i811[11]
  i810.softVegetation = !!i811[12]
  i810.activeColorSpace = i811[13]
  i810.desiredColorSpace = i811[14]
  i810.masterTextureLimit = i811[15]
  i810.maxQueuedFrames = i811[16]
  i810.particleRaycastBudget = i811[17]
  i810.pixelLightCount = i811[18]
  i810.realtimeReflectionProbes = !!i811[19]
  i810.shadowCascade2Split = i811[20]
  i810.shadowCascade4Split = new pc.Vec3( i811[21], i811[22], i811[23] )
  i810.streamingMipmapsActive = !!i811[24]
  i810.vSyncCount = i811[25]
  i810.asyncUploadBufferSize = i811[26]
  i810.asyncUploadTimeSlice = i811[27]
  i810.billboardsFaceCameraPosition = !!i811[28]
  i810.shadowNearPlaneOffset = i811[29]
  i810.streamingMipmapsMemoryBudget = i811[30]
  i810.maximumLODLevel = i811[31]
  i810.streamingMipmapsAddAllCameras = !!i811[32]
  i810.streamingMipmapsMaxLevelReduction = i811[33]
  i810.streamingMipmapsRenderersPerFrame = i811[34]
  i810.resolutionScalingFixedDPIFactor = i811[35]
  i810.streamingMipmapsMaxFileIORequests = i811[36]
  i810.currentQualityLevel = i811[37]
  return i810
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i818 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i819 = data
  request.r(i819[0], i819[1], 0, i818, 'm_ObjectArgument')
  i818.m_ObjectArgumentAssemblyTypeName = i819[2]
  i818.m_IntArgument = i819[3]
  i818.m_FloatArgument = i819[4]
  i818.m_StringArgument = i819[5]
  i818.m_BoolArgument = !!i819[6]
  return i818
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i822 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i823 = data
  i822.mode = i823[0]
  i822.parameter = i823[1]
  i822.threshold = i823[2]
  return i822
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.Animator":{"animatorController":0,"avatar":2,"updateMode":4,"hasTransformHierarchy":5,"applyRootMotion":6,"humanBones":7,"enabled":8},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer":{"color":0,"sprite":4,"flipX":6,"flipY":7,"drawMode":8,"size":9,"tileMode":11,"adaptiveModeThreshold":12,"maskInteraction":13,"spriteSortPoint":14,"enabled":15,"sharedMaterial":16,"sharedMaterials":18,"receiveShadows":19,"shadowCastingMode":20,"sortingLayerID":21,"sortingOrder":22,"lightmapIndex":23,"lightmapSceneIndex":24,"lightmapScaleOffset":25,"lightProbeUsage":29,"reflectionProbeUsage":30},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip":{"name":0,"wrapMode":1,"isLooping":2,"length":3,"curves":4,"events":5,"halfPrecision":6,"_frameRate":7,"localBounds":8,"hasMuscleCurves":9,"clipMuscleConstant":10,"clipBindingConstant":11},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve":{"path":0,"hash":1,"componentType":2,"property":3,"keys":4,"objectReferenceKeys":5},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey":{"time":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent":{"functionName":0,"floatParameter":1,"intParameter":2,"stringParameter":3,"objectReferenceParameter":4,"time":6},"Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds":{"center":0,"extends":3},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant":{"genericBindings":0,"pptrCurveMapping":1},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController":{"name":0,"layers":1,"parameters":2,"animationClips":3,"avatarUnsupported":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer":{"name":0,"defaultWeight":1,"blendingMode":2,"avatarMask":3,"syncedLayerIndex":4,"syncedLayerAffectsTiming":5,"syncedLayers":6,"stateMachine":7},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine":{"id":0,"name":1,"path":2,"states":3,"machines":4,"entryStateTransitions":5,"exitStateTransitions":6,"anyStateTransitions":7,"defaultStateId":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState":{"id":0,"name":1,"cycleOffset":2,"cycleOffsetParameter":3,"cycleOffsetParameterActive":4,"mirror":5,"mirrorParameter":6,"mirrorParameterActive":7,"motionId":8,"nameHash":9,"fullPathHash":10,"speed":11,"speedParameter":12,"speedParameterActive":13,"tag":14,"tagHash":15,"writeDefaultValues":16,"behaviours":17,"transitions":18},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition":{"fullPath":0,"canTransitionToSelf":1,"duration":2,"exitTime":3,"hasExitTime":4,"hasFixedDuration":5,"interruptionSource":6,"offset":7,"orderedInterruption":8,"destinationStateId":9,"isExit":10,"mute":11,"solo":12,"conditions":13},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition":{"destinationStateId":0,"isExit":1,"mute":2,"solo":3,"conditions":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter":{"defaultBool":0,"defaultFloat":1,"defaultInt":2,"name":3,"nameHash":4,"type":5},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition":{"mode":0,"parameter":1,"threshold":2}}

Deserializers.requiredComponents = {"32":[33],"34":[33],"35":[33],"36":[33],"37":[33],"38":[33],"39":[40],"41":[1],"42":[43],"44":[43],"45":[43],"46":[43],"47":[43],"48":[43],"49":[50],"51":[50],"52":[50],"53":[50],"54":[50],"55":[50],"56":[50],"57":[50],"58":[50],"59":[50],"60":[50],"61":[50],"62":[50],"63":[1],"64":[65],"66":[67],"68":[67],"7":[6],"69":[6],"70":[29],"71":[1],"72":[73],"74":[6],"75":[10,6],"76":[65],"77":[10,6],"78":[6],"79":[6],"80":[65,6],"81":[6,10],"82":[83],"84":[83],"85":[83],"86":[6],"87":[6],"8":[7],"11":[10,6],"88":[6],"9":[7],"89":[6],"90":[6],"91":[6],"92":[6],"93":[6],"94":[6],"95":[6],"96":[6],"97":[6],"21":[10,6],"98":[6],"99":[6],"100":[6],"101":[6],"102":[10,6],"103":[6],"104":[4],"105":[4],"5":[4],"106":[4],"107":[1],"108":[1]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.UI.GraphicRaycaster","UnityEngine.UI.CanvasScaler","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.MonoBehaviour","ScreenPressListener","LunaController","ChristmasGameplayInput","ChristmasGameplay","UnityEngine.Animator","UnityEditor.Animations.AnimatorController","UnityEngine.Sprite","UnityEngine.UI.Button","UnityEngine.UI.RawImage","UnityEngine.Texture2D","LayoutController","UnityEngine.AudioClip","UnityEngine.AudioSource","UnityEngine.GameObject","ChristmasActor","ChristmasWorldSprite","UnityEngine.SpriteRenderer","UnityEngine.Material","DG.Tweening.Core.DOTweenSettings","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","ChristmasEars","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.Mask","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.ScrollRect","UnityEngine.UI.Scrollbar","UnityEngine.UI.Slider","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.78f1";

Deserializers.productName = "SSP_Luna-SSP_V03";

Deserializers.lunaInitializationTime = "12/16/2026 09:34:19";

Deserializers.lunaDaysRunning = "2.0";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_TamNTM_SPS_V12_TrangHTT";

Deserializers.lunaAppID = "42944";

Deserializers.projectId = "ff24b2211bd970c4d920bad068d2912a";

Deserializers.packagesInfo = "com.unity.ugui: 2.0.0";

Deserializers.externalJsLibraries = "";

Deserializers.androidLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.androidLink?window.$environment.packageConfig.androidLink:'Empty';

Deserializers.iosLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.iosLink?window.$environment.packageConfig.iosLink:'Empty';

Deserializers.base64Enabled = "True";

Deserializers.minifyEnabled = "True";

Deserializers.isForceUncompressed = "False";

Deserializers.isAntiAliasingEnabled = "False";

Deserializers.isRuntimeAnalysisEnabledForCode = "False";

Deserializers.runtimeAnalysisExcludedClassesCount = "1754";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4541";

Deserializers.runtimeAnalysisExcludedModules = "physics3d";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "False";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "Android";

Deserializers.applicationIdentifier = "com.DefaultCompany.SSP_LunaSSP_V03";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 24;

Deserializers.linearColorSpace = true;

Deserializers.buildID = "00a92830-be89-4079-a1c0-314fd9e89011";

Deserializers.runtimeInitializeOnLoadInfos = [[["Unity","PerformanceTesting","PerformanceTest","ResetStaticsOnLoad"],["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["Unity","PerformanceTesting","Data","RunSettings","ResetStaticsOnLoad"],["Unity","PerformanceTesting","PlayerCallbacks","ResetStaticsOnLoad"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

