var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i464 = root || request.c( 'UnityEngine.JointSpring' )
  var i465 = data
  i464.spring = i465[0]
  i464.damper = i465[1]
  i464.targetPosition = i465[2]
  return i464
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i466 = root || request.c( 'UnityEngine.JointMotor' )
  var i467 = data
  i466.m_TargetVelocity = i467[0]
  i466.m_Force = i467[1]
  i466.m_FreeSpin = i467[2]
  return i466
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i468 = root || request.c( 'UnityEngine.JointLimits' )
  var i469 = data
  i468.m_Min = i469[0]
  i468.m_Max = i469[1]
  i468.m_Bounciness = i469[2]
  i468.m_BounceMinVelocity = i469[3]
  i468.m_ContactDistance = i469[4]
  i468.minBounce = i469[5]
  i468.maxBounce = i469[6]
  return i468
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i470 = root || request.c( 'UnityEngine.JointDrive' )
  var i471 = data
  i470.m_PositionSpring = i471[0]
  i470.m_PositionDamper = i471[1]
  i470.m_MaximumForce = i471[2]
  i470.m_UseAcceleration = i471[3]
  return i470
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i472 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i473 = data
  i472.m_Spring = i473[0]
  i472.m_Damper = i473[1]
  return i472
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i474 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i475 = data
  i474.m_Limit = i475[0]
  i474.m_Bounciness = i475[1]
  i474.m_ContactDistance = i475[2]
  return i474
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i476 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i477 = data
  i476.m_ExtremumSlip = i477[0]
  i476.m_ExtremumValue = i477[1]
  i476.m_AsymptoteSlip = i477[2]
  i476.m_AsymptoteValue = i477[3]
  i476.m_Stiffness = i477[4]
  return i476
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i478 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i479 = data
  i478.m_LowerAngle = i479[0]
  i478.m_UpperAngle = i479[1]
  return i478
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i480 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i481 = data
  i480.m_MotorSpeed = i481[0]
  i480.m_MaximumMotorTorque = i481[1]
  return i480
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i482 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i483 = data
  i482.m_DampingRatio = i483[0]
  i482.m_Frequency = i483[1]
  i482.m_Angle = i483[2]
  return i482
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i484 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i485 = data
  i484.m_LowerTranslation = i485[0]
  i484.m_UpperTranslation = i485[1]
  return i484
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i486 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i487 = data
  i486.name = i487[0]
  i486.width = i487[1]
  i486.height = i487[2]
  i486.mipmapCount = i487[3]
  i486.anisoLevel = i487[4]
  i486.filterMode = i487[5]
  i486.hdr = !!i487[6]
  i486.format = i487[7]
  i486.wrapMode = i487[8]
  i486.alphaIsTransparency = !!i487[9]
  i486.alphaSource = i487[10]
  i486.graphicsFormat = i487[11]
  i486.sRGBTexture = !!i487[12]
  i486.desiredColorSpace = i487[13]
  i486.wrapU = i487[14]
  i486.wrapV = i487[15]
  return i486
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i488 = root || new pc.UnityMaterial()
  var i489 = data
  i488.name = i489[0]
  request.r(i489[1], i489[2], 0, i488, 'shader')
  i488.renderQueue = i489[3]
  i488.enableInstancing = !!i489[4]
  var i491 = i489[5]
  var i490 = []
  for(var i = 0; i < i491.length; i += 1) {
    i490.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i491[i + 0]) );
  }
  i488.floatParameters = i490
  var i493 = i489[6]
  var i492 = []
  for(var i = 0; i < i493.length; i += 1) {
    i492.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i493[i + 0]) );
  }
  i488.colorParameters = i492
  var i495 = i489[7]
  var i494 = []
  for(var i = 0; i < i495.length; i += 1) {
    i494.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i495[i + 0]) );
  }
  i488.vectorParameters = i494
  var i497 = i489[8]
  var i496 = []
  for(var i = 0; i < i497.length; i += 1) {
    i496.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i497[i + 0]) );
  }
  i488.textureParameters = i496
  var i499 = i489[9]
  var i498 = []
  for(var i = 0; i < i499.length; i += 1) {
    i498.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i499[i + 0]) );
  }
  i488.materialFlags = i498
  return i488
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i502 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i503 = data
  i502.name = i503[0]
  i502.value = i503[1]
  return i502
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i506 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i507 = data
  i506.name = i507[0]
  i506.value = new pc.Color(i507[1], i507[2], i507[3], i507[4])
  return i506
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i510 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i511 = data
  i510.name = i511[0]
  i510.value = new pc.Vec4( i511[1], i511[2], i511[3], i511[4] )
  return i510
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i514 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i515 = data
  i514.name = i515[0]
  request.r(i515[1], i515[2], 0, i514, 'value')
  return i514
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i518 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i519 = data
  i518.name = i519[0]
  i518.enabled = !!i519[1]
  return i518
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i520 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i521 = data
  i520.name = i521[0]
  i520.index = i521[1]
  i520.startup = !!i521[2]
  return i520
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i522 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i523 = data
  i522.aspect = i523[0]
  i522.orthographic = !!i523[1]
  i522.orthographicSize = i523[2]
  i522.backgroundColor = new pc.Color(i523[3], i523[4], i523[5], i523[6])
  i522.nearClipPlane = i523[7]
  i522.farClipPlane = i523[8]
  i522.fieldOfView = i523[9]
  i522.depth = i523[10]
  i522.clearFlags = i523[11]
  i522.cullingMask = i523[12]
  i522.rect = i523[13]
  request.r(i523[14], i523[15], 0, i522, 'targetTexture')
  i522.usePhysicalProperties = !!i523[16]
  i522.focalLength = i523[17]
  i522.sensorSize = new pc.Vec2( i523[18], i523[19] )
  i522.lensShift = new pc.Vec2( i523[20], i523[21] )
  i522.gateFit = i523[22]
  i522.commandBufferCount = i523[23]
  i522.cameraType = i523[24]
  i522.enabled = !!i523[25]
  return i522
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i524 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i525 = data
  i524.name = i525[0]
  i524.tagId = i525[1]
  i524.enabled = !!i525[2]
  i524.isStatic = !!i525[3]
  i524.layer = i525[4]
  return i524
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i526 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i527 = data
  request.r(i527[0], i527[1], 0, i526, 'm_FirstSelected')
  i526.m_sendNavigationEvents = !!i527[2]
  i526.m_DragThreshold = i527[3]
  return i526
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i528 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i529 = data
  i528.m_HorizontalAxis = i529[0]
  i528.m_VerticalAxis = i529[1]
  i528.m_SubmitButton = i529[2]
  i528.m_CancelButton = i529[3]
  i528.m_InputActionsPerSecond = i529[4]
  i528.m_RepeatDelay = i529[5]
  i528.m_ForceModuleActive = !!i529[6]
  i528.m_SendPointerHoverToParent = !!i529[7]
  return i528
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i530 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i531 = data
  i530.pivot = new pc.Vec2( i531[0], i531[1] )
  i530.anchorMin = new pc.Vec2( i531[2], i531[3] )
  i530.anchorMax = new pc.Vec2( i531[4], i531[5] )
  i530.sizeDelta = new pc.Vec2( i531[6], i531[7] )
  i530.anchoredPosition3D = new pc.Vec3( i531[8], i531[9], i531[10] )
  i530.rotation = new pc.Quat(i531[11], i531[12], i531[13], i531[14])
  i530.scale = new pc.Vec3( i531[15], i531[16], i531[17] )
  return i530
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i532 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i533 = data
  i532.planeDistance = i533[0]
  i532.referencePixelsPerUnit = i533[1]
  i532.isFallbackOverlay = !!i533[2]
  i532.renderMode = i533[3]
  i532.renderOrder = i533[4]
  i532.sortingLayerName = i533[5]
  i532.sortingOrder = i533[6]
  i532.scaleFactor = i533[7]
  request.r(i533[8], i533[9], 0, i532, 'worldCamera')
  i532.overrideSorting = !!i533[10]
  i532.pixelPerfect = !!i533[11]
  i532.targetDisplay = i533[12]
  i532.overridePixelPerfect = !!i533[13]
  i532.enabled = !!i533[14]
  return i532
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i534 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i535 = data
  i534.m_UiScaleMode = i535[0]
  i534.m_ReferencePixelsPerUnit = i535[1]
  i534.m_ScaleFactor = i535[2]
  i534.m_ReferenceResolution = new pc.Vec2( i535[3], i535[4] )
  i534.m_ScreenMatchMode = i535[5]
  i534.m_MatchWidthOrHeight = i535[6]
  i534.m_PhysicalUnit = i535[7]
  i534.m_FallbackScreenDPI = i535[8]
  i534.m_DefaultSpriteDPI = i535[9]
  i534.m_DynamicPixelsPerUnit = i535[10]
  i534.m_PresetInfoIsWorld = !!i535[11]
  return i534
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i536 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i537 = data
  i536.m_IgnoreReversedGraphics = !!i537[0]
  i536.m_BlockingObjects = i537[1]
  i536.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i537[2] )
  return i536
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i538 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i539 = data
  i538.cullTransparentMesh = !!i539[0]
  return i538
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i540 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i541 = data
  request.r(i541[0], i541[1], 0, i540, 'm_Texture')
  i540.m_UVRect = UnityEngine.Rect.MinMaxRect(i541[2], i541[3], i541[4], i541[5])
  request.r(i541[6], i541[7], 0, i540, 'm_Material')
  i540.m_Maskable = !!i541[8]
  i540.m_Color = new pc.Color(i541[9], i541[10], i541[11], i541[12])
  i540.m_RaycastTarget = !!i541[13]
  i540.m_RaycastPadding = new pc.Vec4( i541[14], i541[15], i541[16], i541[17] )
  return i540
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i542 = root || request.c( 'UnityEngine.UI.Image' )
  var i543 = data
  request.r(i543[0], i543[1], 0, i542, 'm_Sprite')
  i542.m_Type = i543[2]
  i542.m_PreserveAspect = !!i543[3]
  i542.m_FillCenter = !!i543[4]
  i542.m_FillMethod = i543[5]
  i542.m_FillAmount = i543[6]
  i542.m_FillClockwise = !!i543[7]
  i542.m_FillOrigin = i543[8]
  i542.m_UseSpriteMesh = !!i543[9]
  i542.m_PixelsPerUnitMultiplier = i543[10]
  request.r(i543[11], i543[12], 0, i542, 'm_Material')
  i542.m_Maskable = !!i543[13]
  i542.m_Color = new pc.Color(i543[14], i543[15], i543[16], i543[17])
  i542.m_RaycastTarget = !!i543[18]
  i542.m_RaycastPadding = new pc.Vec4( i543[19], i543[20], i543[21], i543[22] )
  return i542
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i544 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i545 = data
  i544.m_hasFontAssetChanged = !!i545[0]
  request.r(i545[1], i545[2], 0, i544, 'm_baseMaterial')
  i544.m_maskOffset = new pc.Vec4( i545[3], i545[4], i545[5], i545[6] )
  i544.m_text = i545[7]
  i544.m_isRightToLeft = !!i545[8]
  request.r(i545[9], i545[10], 0, i544, 'm_fontAsset')
  request.r(i545[11], i545[12], 0, i544, 'm_sharedMaterial')
  var i547 = i545[13]
  var i546 = []
  for(var i = 0; i < i547.length; i += 2) {
  request.r(i547[i + 0], i547[i + 1], 2, i546, '')
  }
  i544.m_fontSharedMaterials = i546
  request.r(i545[14], i545[15], 0, i544, 'm_fontMaterial')
  var i549 = i545[16]
  var i548 = []
  for(var i = 0; i < i549.length; i += 2) {
  request.r(i549[i + 0], i549[i + 1], 2, i548, '')
  }
  i544.m_fontMaterials = i548
  i544.m_fontColor32 = UnityEngine.Color32.ConstructColor(i545[17], i545[18], i545[19], i545[20])
  i544.m_fontColor = new pc.Color(i545[21], i545[22], i545[23], i545[24])
  i544.m_enableVertexGradient = !!i545[25]
  i544.m_colorMode = i545[26]
  i544.m_fontColorGradient = request.d('TMPro.VertexGradient', i545[27], i544.m_fontColorGradient)
  request.r(i545[28], i545[29], 0, i544, 'm_fontColorGradientPreset')
  request.r(i545[30], i545[31], 0, i544, 'm_spriteAsset')
  i544.m_tintAllSprites = !!i545[32]
  request.r(i545[33], i545[34], 0, i544, 'm_StyleSheet')
  i544.m_TextStyleHashCode = i545[35]
  i544.m_overrideHtmlColors = !!i545[36]
  i544.m_faceColor = UnityEngine.Color32.ConstructColor(i545[37], i545[38], i545[39], i545[40])
  i544.m_fontSize = i545[41]
  i544.m_fontSizeBase = i545[42]
  i544.m_fontWeight = i545[43]
  i544.m_enableAutoSizing = !!i545[44]
  i544.m_fontSizeMin = i545[45]
  i544.m_fontSizeMax = i545[46]
  i544.m_fontStyle = i545[47]
  i544.m_HorizontalAlignment = i545[48]
  i544.m_VerticalAlignment = i545[49]
  i544.m_textAlignment = i545[50]
  i544.m_characterSpacing = i545[51]
  i544.m_wordSpacing = i545[52]
  i544.m_lineSpacing = i545[53]
  i544.m_lineSpacingMax = i545[54]
  i544.m_paragraphSpacing = i545[55]
  i544.m_charWidthMaxAdj = i545[56]
  i544.m_TextWrappingMode = i545[57]
  i544.m_wordWrappingRatios = i545[58]
  i544.m_overflowMode = i545[59]
  request.r(i545[60], i545[61], 0, i544, 'm_linkedTextComponent')
  request.r(i545[62], i545[63], 0, i544, 'parentLinkedComponent')
  i544.m_enableKerning = !!i545[64]
  var i551 = i545[65]
  var i550 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i551.length; i += 1) {
    i550.add(i551[i + 0]);
  }
  i544.m_ActiveFontFeatures = i550
  i544.m_enableExtraPadding = !!i545[66]
  i544.checkPaddingRequired = !!i545[67]
  i544.m_isRichText = !!i545[68]
  i544.m_parseCtrlCharacters = !!i545[69]
  i544.m_isOrthographic = !!i545[70]
  i544.m_isCullingEnabled = !!i545[71]
  i544.m_horizontalMapping = i545[72]
  i544.m_verticalMapping = i545[73]
  i544.m_uvLineOffset = i545[74]
  i544.m_geometrySortingOrder = i545[75]
  i544.m_IsTextObjectScaleStatic = !!i545[76]
  i544.m_VertexBufferAutoSizeReduction = !!i545[77]
  i544.m_useMaxVisibleDescender = !!i545[78]
  i544.m_pageToDisplay = i545[79]
  i544.m_margin = new pc.Vec4( i545[80], i545[81], i545[82], i545[83] )
  i544.m_isUsingLegacyAnimationComponent = !!i545[84]
  i544.m_isVolumetricText = !!i545[85]
  request.r(i545[86], i545[87], 0, i544, 'm_Material')
  i544.m_EmojiFallbackSupport = !!i545[88]
  i544.m_Maskable = !!i545[89]
  i544.m_Color = new pc.Color(i545[90], i545[91], i545[92], i545[93])
  i544.m_RaycastTarget = !!i545[94]
  i544.m_RaycastPadding = new pc.Vec4( i545[95], i545[96], i545[97], i545[98] )
  return i544
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i554 = root || request.c( 'TMPro.VertexGradient' )
  var i555 = data
  i554.topLeft = new pc.Color(i555[0], i555[1], i555[2], i555[3])
  i554.topRight = new pc.Color(i555[4], i555[5], i555[6], i555[7])
  i554.bottomLeft = new pc.Color(i555[8], i555[9], i555[10], i555[11])
  i554.bottomRight = new pc.Color(i555[12], i555[13], i555[14], i555[15])
  return i554
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i558 = root || request.c( 'UnityEngine.UI.Button' )
  var i559 = data
  i558.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i559[0], i558.m_OnClick)
  i558.m_Navigation = request.d('UnityEngine.UI.Navigation', i559[1], i558.m_Navigation)
  i558.m_Transition = i559[2]
  i558.m_Colors = request.d('UnityEngine.UI.ColorBlock', i559[3], i558.m_Colors)
  i558.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i559[4], i558.m_SpriteState)
  i558.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i559[5], i558.m_AnimationTriggers)
  i558.m_Interactable = !!i559[6]
  request.r(i559[7], i559[8], 0, i558, 'm_TargetGraphic')
  return i558
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i560 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i561 = data
  i560.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i561[0], i560.m_PersistentCalls)
  return i560
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i562 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i563 = data
  var i565 = i563[0]
  var i564 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i565.length; i += 1) {
    i564.add(request.d('UnityEngine.Events.PersistentCall', i565[i + 0]));
  }
  i562.m_Calls = i564
  return i562
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i568 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i569 = data
  request.r(i569[0], i569[1], 0, i568, 'm_Target')
  i568.m_TargetAssemblyTypeName = i569[2]
  i568.m_MethodName = i569[3]
  i568.m_Mode = i569[4]
  i568.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i569[5], i568.m_Arguments)
  i568.m_CallState = i569[6]
  return i568
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i570 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i571 = data
  i570.m_Mode = i571[0]
  i570.m_WrapAround = !!i571[1]
  request.r(i571[2], i571[3], 0, i570, 'm_SelectOnUp')
  request.r(i571[4], i571[5], 0, i570, 'm_SelectOnDown')
  request.r(i571[6], i571[7], 0, i570, 'm_SelectOnLeft')
  request.r(i571[8], i571[9], 0, i570, 'm_SelectOnRight')
  return i570
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i572 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i573 = data
  i572.m_NormalColor = new pc.Color(i573[0], i573[1], i573[2], i573[3])
  i572.m_HighlightedColor = new pc.Color(i573[4], i573[5], i573[6], i573[7])
  i572.m_PressedColor = new pc.Color(i573[8], i573[9], i573[10], i573[11])
  i572.m_SelectedColor = new pc.Color(i573[12], i573[13], i573[14], i573[15])
  i572.m_DisabledColor = new pc.Color(i573[16], i573[17], i573[18], i573[19])
  i572.m_ColorMultiplier = i573[20]
  i572.m_FadeDuration = i573[21]
  return i572
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i574 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i575 = data
  request.r(i575[0], i575[1], 0, i574, 'm_HighlightedSprite')
  request.r(i575[2], i575[3], 0, i574, 'm_PressedSprite')
  request.r(i575[4], i575[5], 0, i574, 'm_SelectedSprite')
  request.r(i575[6], i575[7], 0, i574, 'm_DisabledSprite')
  return i574
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i576 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i577 = data
  i576.m_NormalTrigger = i577[0]
  i576.m_HighlightedTrigger = i577[1]
  i576.m_PressedTrigger = i577[2]
  i576.m_SelectedTrigger = i577[3]
  i576.m_DisabledTrigger = i577[4]
  return i576
}

Deserializers["EndcardLayout"] = function (request, data, root) {
  var i578 = root || request.c( 'EndcardLayout' )
  var i579 = data
  request.r(i579[0], i579[1], 0, i578, 'logo')
  request.r(i579[2], i579[3], 0, i578, 'title')
  request.r(i579[4], i579[5], 0, i578, 'play')
  return i578
}

Deserializers["MelonAd.PulseScale"] = function (request, data, root) {
  var i580 = root || request.c( 'MelonAd.PulseScale' )
  var i581 = data
  i580.amount = i581[0]
  i580.speed = i581[1]
  return i580
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i582 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i583 = data
  request.r(i583[0], i583[1], 0, i582, 'clip')
  request.r(i583[2], i583[3], 0, i582, 'outputAudioMixerGroup')
  i582.playOnAwake = !!i583[4]
  i582.loop = !!i583[5]
  i582.time = i583[6]
  i582.volume = i583[7]
  i582.pitch = i583[8]
  i582.enabled = !!i583[9]
  return i582
}

Deserializers["MelonAd.ExplosiveTapPLA"] = function (request, data, root) {
  var i584 = root || request.c( 'MelonAd.ExplosiveTapPLA' )
  var i585 = data
  request.r(i585[0], i585[1], 0, i584, 'BGTexture')
  request.r(i585[2], i585[3], 0, i584, 'BGM')
  i584.EndTime = i585[4]
  i584.tapsWave1 = i585[5]
  i584.ctaDelay = i585[6]
  i584.Mode = i585[7]
  i584.hammerCaption = i585[8]
  i584.hammerSkin = i585[9]
  request.r(i585[10], i585[11], 0, i584, 'scaler')
  request.r(i585[12], i585[13], 0, i584, 'background')
  request.r(i585[14], i585[15], 0, i584, 'canvasRect')
  request.r(i585[16], i585[17], 0, i584, 'stage')
  request.r(i585[18], i585[19], 0, i584, 'floor')
  request.r(i585[20], i585[21], 0, i584, 'decalRoot')
  request.r(i585[22], i585[23], 0, i584, 'monsterRoot')
  request.r(i585[24], i585[25], 0, i584, 'fxRoot')
  request.r(i585[26], i585[27], 0, i584, 'safeRoot')
  request.r(i585[28], i585[29], 0, i584, 'panel')
  var i587 = i585[30]
  var i586 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.RectTransform')))
  for(var i = 0; i < i587.length; i += 2) {
  request.r(i587[i + 0], i587[i + 1], 1, i586, '')
  }
  i584.slots = i586
  var i589 = i585[31]
  var i588 = new (System.Collections.Generic.List$1(Bridge.ns('MelonAd.BombModel')))
  for(var i = 0; i < i589.length; i += 2) {
  request.r(i589[i + 0], i589[i + 1], 1, i588, '')
  }
  i584.bombModels = i588
  var i591 = i585[32]
  var i590 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Image')))
  for(var i = 0; i < i591.length; i += 2) {
  request.r(i591[i + 0], i591[i + 1], 1, i590, '')
  }
  i584.slotIcons = i590
  request.r(i585[33], i585[34], 0, i584, 'selectFrame')
  request.r(i585[35], i585[36], 0, i584, 'hintPill')
  request.r(i585[37], i585[38], 0, i584, 'hintLabel')
  request.r(i585[39], i585[40], 0, i584, 'hand')
  request.r(i585[41], i585[42], 0, i584, 'handImage')
  request.r(i585[43], i585[44], 0, i584, 'flash')
  request.r(i585[45], i585[46], 0, i584, 'waveText')
  request.r(i585[47], i585[48], 0, i584, 'endcard')
  request.r(i585[49], i585[50], 0, i584, 'playButton')
  request.r(i585[51], i585[52], 0, i584, 'endcardButton')
  request.r(i585[53], i585[54], 0, i584, 'bgmSource')
  var i593 = i585[55]
  var i592 = new (System.Collections.Generic.List$1(Bridge.ns('MelonAd.ExplosiveTapPLA+RigPart')))
  for(var i = 0; i < i593.length; i += 1) {
    i592.add(request.d('MelonAd.ExplosiveTapPLA+RigPart', i593[i + 0]));
  }
  i584.rigParts = i592
  var i595 = i585[56]
  var i594 = new (System.Collections.Generic.List$1(Bridge.ns('MelonAd.ExplosiveTapPLA+RigSkin')))
  for(var i = 0; i < i595.length; i += 1) {
    i594.add(request.d('MelonAd.ExplosiveTapPLA+RigSkin', i595[i + 0]));
  }
  i584.rigSkins = i594
  var i597 = i585[57]
  var i596 = new (System.Collections.Generic.List$1(Bridge.ns('System.Int32')))
  for(var i = 0; i < i597.length; i += 1) {
    i596.add(i597[i + 0]);
  }
  i584.waveSkins = i596
  i584.monstersPerWave = i585[58]
  var i599 = i585[59]
  var i598 = new (System.Collections.Generic.List$1(Bridge.ns('System.Single')))
  for(var i = 0; i < i599.length; i += 1) {
    i598.add(i599[i + 0]);
  }
  i584.laneX = i598
  var i601 = i585[60]
  var i600 = new (System.Collections.Generic.List$1(Bridge.ns('System.Single')))
  for(var i = 0; i < i601.length; i += 1) {
    i600.add(i601[i + 0]);
  }
  i584.laneXLandscape = i600
  i584.heightPortrait = i585[61]
  i584.heightLandscape = i585[62]
  i584.idleWobble = i585[63]
  request.r(i585[64], i585[65], 0, i584, 'circle')
  request.r(i585[66], i585[67], 0, i584, 'square')
  var i603 = i585[68]
  var i602 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.AudioSource')))
  for(var i = 0; i < i603.length; i += 2) {
  request.r(i603[i + 0], i603[i + 1], 1, i602, '')
  }
  i584.sfxSources = i602
  request.r(i585[69], i585[70], 0, i584, 'selectSfx')
  request.r(i585[71], i585[72], 0, i584, 'clickSfx')
  request.r(i585[73], i585[74], 0, i584, 'boomSfx')
  request.r(i585[75], i585[76], 0, i584, 'hurtSfx')
  i584.bgmVolume = i585[77]
  i584.sfxVolume = i585[78]
  i584.hintDelay = i585[79]
  i584.idleRepeat = i585[80]
  i584.handStepTime = i585[81]
  i584.gravity = i585[82]
  i584.selectFrameOutset = i585[83]
  i584.nameHeight = i585[84]
  return i584
}

Deserializers["MelonAd.ExplosiveTapPLA+RigPart"] = function (request, data, root) {
  var i612 = root || request.c( 'MelonAd.ExplosiveTapPLA+RigPart' )
  var i613 = data
  i612.skin = i613[0]
  i612.group = i613[1]
  request.r(i613[2], i613[3], 0, i612, 'sprite')
  i612.pos = new pc.Vec2( i613[4], i613[5] )
  i612.size = new pc.Vec2( i613[6], i613[7] )
  i612.flip = !!i613[8]
  i612.order = i613[9]
  return i612
}

Deserializers["MelonAd.ExplosiveTapPLA+RigSkin"] = function (request, data, root) {
  var i616 = root || request.c( 'MelonAd.ExplosiveTapPLA+RigSkin' )
  var i617 = data
  i616.hipY = i617[0]
  i616.neckY = i617[1]
  i616.shoulderY = i617[2]
  i616.top = i617[3]
  i616.width = i617[4]
  return i616
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i624 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i625 = data
  i624.ambientIntensity = i625[0]
  i624.reflectionIntensity = i625[1]
  i624.ambientMode = i625[2]
  i624.ambientLight = new pc.Color(i625[3], i625[4], i625[5], i625[6])
  i624.ambientSkyColor = new pc.Color(i625[7], i625[8], i625[9], i625[10])
  i624.ambientGroundColor = new pc.Color(i625[11], i625[12], i625[13], i625[14])
  i624.ambientEquatorColor = new pc.Color(i625[15], i625[16], i625[17], i625[18])
  i624.fogColor = new pc.Color(i625[19], i625[20], i625[21], i625[22])
  i624.fogEndDistance = i625[23]
  i624.fogStartDistance = i625[24]
  i624.fogDensity = i625[25]
  i624.fog = !!i625[26]
  request.r(i625[27], i625[28], 0, i624, 'skybox')
  i624.fogMode = i625[29]
  var i627 = i625[30]
  var i626 = []
  for(var i = 0; i < i627.length; i += 1) {
    i626.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i627[i + 0]) );
  }
  i624.lightmaps = i626
  i624.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i625[31], i624.lightProbes)
  i624.lightmapsMode = i625[32]
  i624.mixedBakeMode = i625[33]
  i624.environmentLightingMode = i625[34]
  i624.ambientProbe = new pc.SphericalHarmonicsL2(i625[35])
  request.r(i625[36], i625[37], 0, i624, 'customReflection')
  request.r(i625[38], i625[39], 0, i624, 'defaultReflection')
  i624.defaultReflectionMode = i625[40]
  i624.defaultReflectionResolution = i625[41]
  i624.sunLightObjectId = i625[42]
  i624.pixelLightCount = i625[43]
  i624.defaultReflectionHDR = !!i625[44]
  i624.hasLightDataAsset = !!i625[45]
  i624.hasManualGenerate = !!i625[46]
  return i624
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i630 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i631 = data
  request.r(i631[0], i631[1], 0, i630, 'lightmapColor')
  request.r(i631[2], i631[3], 0, i630, 'lightmapDirection')
  request.r(i631[4], i631[5], 0, i630, 'shadowMask')
  return i630
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i632 = root || new UnityEngine.LightProbes()
  var i633 = data
  return i632
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i640 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i641 = data
  var i643 = i641[0]
  var i642 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i643.length; i += 1) {
    i642.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i643[i + 0]));
  }
  i640.ShaderCompilationErrors = i642
  i640.name = i641[1]
  i640.guid = i641[2]
  var i645 = i641[3]
  var i644 = []
  for(var i = 0; i < i645.length; i += 1) {
    i644.push( i645[i + 0] );
  }
  i640.shaderDefinedKeywords = i644
  var i647 = i641[4]
  var i646 = []
  for(var i = 0; i < i647.length; i += 1) {
    i646.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i647[i + 0]) );
  }
  i640.passes = i646
  var i649 = i641[5]
  var i648 = []
  for(var i = 0; i < i649.length; i += 1) {
    i648.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i649[i + 0]) );
  }
  i640.usePasses = i648
  var i651 = i641[6]
  var i650 = []
  for(var i = 0; i < i651.length; i += 1) {
    i650.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i651[i + 0]) );
  }
  i640.defaultParameterValues = i650
  request.r(i641[7], i641[8], 0, i640, 'unityFallbackShader')
  i640.readDepth = !!i641[9]
  i640.hasDepthOnlyPass = !!i641[10]
  i640.isCreatedByShaderGraph = !!i641[11]
  i640.disableBatching = !!i641[12]
  i640.compiled = !!i641[13]
  return i640
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i654 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i655 = data
  i654.shaderName = i655[0]
  i654.errorMessage = i655[1]
  return i654
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i660 = root || new pc.UnityShaderPass()
  var i661 = data
  i660.id = i661[0]
  i660.subShaderIndex = i661[1]
  i660.name = i661[2]
  i660.passType = i661[3]
  i660.grabPassTextureName = i661[4]
  i660.usePass = !!i661[5]
  i660.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i661[6], i660.zTest)
  i660.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i661[7], i660.zWrite)
  i660.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i661[8], i660.culling)
  i660.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i661[9], i660.blending)
  i660.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i661[10], i660.alphaBlending)
  i660.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i661[11], i660.colorWriteMask)
  i660.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i661[12], i660.offsetUnits)
  i660.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i661[13], i660.offsetFactor)
  i660.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i661[14], i660.stencilRef)
  i660.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i661[15], i660.stencilReadMask)
  i660.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i661[16], i660.stencilWriteMask)
  i660.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i661[17], i660.stencilOp)
  i660.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i661[18], i660.stencilOpFront)
  i660.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i661[19], i660.stencilOpBack)
  var i663 = i661[20]
  var i662 = []
  for(var i = 0; i < i663.length; i += 1) {
    i662.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i663[i + 0]) );
  }
  i660.tags = i662
  var i665 = i661[21]
  var i664 = []
  for(var i = 0; i < i665.length; i += 1) {
    i664.push( i665[i + 0] );
  }
  i660.passDefinedKeywords = i664
  var i667 = i661[22]
  var i666 = []
  for(var i = 0; i < i667.length; i += 1) {
    i666.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i667[i + 0]) );
  }
  i660.passDefinedKeywordGroups = i666
  var i669 = i661[23]
  var i668 = []
  for(var i = 0; i < i669.length; i += 1) {
    i668.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i669[i + 0]) );
  }
  i660.variants = i668
  var i671 = i661[24]
  var i670 = []
  for(var i = 0; i < i671.length; i += 1) {
    i670.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i671[i + 0]) );
  }
  i660.excludedVariants = i670
  i660.hasDepthReader = !!i661[25]
  return i660
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i672 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i673 = data
  i672.val = i673[0]
  i672.name = i673[1]
  return i672
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i674 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i675 = data
  i674.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i675[0], i674.src)
  i674.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i675[1], i674.dst)
  i674.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i675[2], i674.op)
  return i674
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i676 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i677 = data
  i676.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i677[0], i676.pass)
  i676.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i677[1], i676.fail)
  i676.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i677[2], i676.zFail)
  i676.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i677[3], i676.comp)
  return i676
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i680 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i681 = data
  i680.name = i681[0]
  i680.value = i681[1]
  return i680
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i684 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i685 = data
  var i687 = i685[0]
  var i686 = []
  for(var i = 0; i < i687.length; i += 1) {
    i686.push( i687[i + 0] );
  }
  i684.keywords = i686
  i684.hasDiscard = !!i685[1]
  return i684
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i690 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i691 = data
  i690.passId = i691[0]
  i690.subShaderIndex = i691[1]
  var i693 = i691[2]
  var i692 = []
  for(var i = 0; i < i693.length; i += 1) {
    i692.push( i693[i + 0] );
  }
  i690.keywords = i692
  i690.vertexProgram = i691[3]
  i690.fragmentProgram = i691[4]
  i690.exportedForWebGl2 = !!i691[5]
  i690.readDepth = !!i691[6]
  return i690
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i696 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i697 = data
  request.r(i697[0], i697[1], 0, i696, 'shader')
  i696.pass = i697[2]
  return i696
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i700 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i701 = data
  i700.name = i701[0]
  i700.type = i701[1]
  i700.value = new pc.Vec4( i701[2], i701[3], i701[4], i701[5] )
  i700.textureValue = i701[6]
  i700.shaderPropertyFlag = i701[7]
  return i700
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i702 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i703 = data
  i702.name = i703[0]
  request.r(i703[1], i703[2], 0, i702, 'texture')
  i702.aabb = i703[3]
  i702.vertices = i703[4]
  i702.triangles = i703[5]
  i702.textureRect = UnityEngine.Rect.MinMaxRect(i703[6], i703[7], i703[8], i703[9])
  i702.packedRect = UnityEngine.Rect.MinMaxRect(i703[10], i703[11], i703[12], i703[13])
  i702.border = new pc.Vec4( i703[14], i703[15], i703[16], i703[17] )
  i702.transparency = i703[18]
  i702.bounds = i703[19]
  i702.pixelsPerUnit = i703[20]
  i702.textureWidth = i703[21]
  i702.textureHeight = i703[22]
  i702.nativeSize = new pc.Vec2( i703[23], i703[24] )
  i702.pivot = new pc.Vec2( i703[25], i703[26] )
  i702.textureRectOffset = new pc.Vec2( i703[27], i703[28] )
  return i702
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i704 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i705 = data
  i704.name = i705[0]
  return i704
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i706 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i707 = data
  i706.name = i707[0]
  i706.ascent = i707[1]
  i706.originalLineHeight = i707[2]
  i706.fontSize = i707[3]
  var i709 = i707[4]
  var i708 = []
  for(var i = 0; i < i709.length; i += 1) {
    i708.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i709[i + 0]) );
  }
  i706.characterInfo = i708
  request.r(i707[5], i707[6], 0, i706, 'texture')
  i706.originalFontSize = i707[7]
  return i706
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i712 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i713 = data
  i712.index = i713[0]
  i712.advance = i713[1]
  i712.bearing = i713[2]
  i712.glyphWidth = i713[3]
  i712.glyphHeight = i713[4]
  i712.minX = i713[5]
  i712.maxX = i713[6]
  i712.minY = i713[7]
  i712.maxY = i713[8]
  i712.uvBottomLeftX = i713[9]
  i712.uvBottomLeftY = i713[10]
  i712.uvBottomRightX = i713[11]
  i712.uvBottomRightY = i713[12]
  i712.uvTopLeftX = i713[13]
  i712.uvTopLeftY = i713[14]
  i712.uvTopRightX = i713[15]
  i712.uvTopRightY = i713[16]
  return i712
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i714 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i715 = data
  i714.name = i715[0]
  i714.bytes64 = i715[1]
  i714.data = i715[2]
  return i714
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i716 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i717 = data
  i716.normalStyle = i717[0]
  i716.normalSpacingOffset = i717[1]
  i716.boldStyle = i717[2]
  i716.boldSpacing = i717[3]
  i716.italicStyle = i717[4]
  i716.tabSize = i717[5]
  request.r(i717[6], i717[7], 0, i716, 'atlas')
  i716.m_SourceFontFileGUID = i717[8]
  i716.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i717[9], i716.m_CreationSettings)
  request.r(i717[10], i717[11], 0, i716, 'm_SourceFontFile')
  i716.m_SourceFontFilePath = i717[12]
  i716.m_AtlasPopulationMode = i717[13]
  i716.InternalDynamicOS = !!i717[14]
  var i719 = i717[15]
  var i718 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i719.length; i += 1) {
    i718.add(request.d('UnityEngine.TextCore.Glyph', i719[i + 0]));
  }
  i716.m_GlyphTable = i718
  var i721 = i717[16]
  var i720 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i721.length; i += 1) {
    i720.add(request.d('TMPro.TMP_Character', i721[i + 0]));
  }
  i716.m_CharacterTable = i720
  var i723 = i717[17]
  var i722 = []
  for(var i = 0; i < i723.length; i += 2) {
  request.r(i723[i + 0], i723[i + 1], 2, i722, '')
  }
  i716.m_AtlasTextures = i722
  i716.m_AtlasTextureIndex = i717[18]
  i716.m_IsMultiAtlasTexturesEnabled = !!i717[19]
  i716.m_GetFontFeatures = !!i717[20]
  i716.m_ClearDynamicDataOnBuild = !!i717[21]
  i716.m_AtlasWidth = i717[22]
  i716.m_AtlasHeight = i717[23]
  i716.m_AtlasPadding = i717[24]
  i716.m_AtlasRenderMode = i717[25]
  var i725 = i717[26]
  var i724 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i725.length; i += 1) {
    i724.add(request.d('UnityEngine.TextCore.GlyphRect', i725[i + 0]));
  }
  i716.m_UsedGlyphRects = i724
  var i727 = i717[27]
  var i726 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i727.length; i += 1) {
    i726.add(request.d('UnityEngine.TextCore.GlyphRect', i727[i + 0]));
  }
  i716.m_FreeGlyphRects = i726
  i716.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i717[28], i716.m_FontFeatureTable)
  i716.m_ShouldReimportFontFeatures = !!i717[29]
  var i729 = i717[30]
  var i728 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i729.length; i += 2) {
  request.r(i729[i + 0], i729[i + 1], 1, i728, '')
  }
  i716.m_FallbackFontAssetTable = i728
  var i731 = i717[31]
  var i730 = []
  for(var i = 0; i < i731.length; i += 1) {
    i730.push( request.d('TMPro.TMP_FontWeightPair', i731[i + 0]) );
  }
  i716.m_FontWeightTable = i730
  var i733 = i717[32]
  var i732 = []
  for(var i = 0; i < i733.length; i += 1) {
    i732.push( request.d('TMPro.TMP_FontWeightPair', i733[i + 0]) );
  }
  i716.fontWeights = i732
  i716.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i717[33], i716.m_fontInfo)
  var i735 = i717[34]
  var i734 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i735.length; i += 1) {
    i734.add(request.d('TMPro.TMP_Glyph', i735[i + 0]));
  }
  i716.m_glyphInfoList = i734
  i716.m_KerningTable = request.d('TMPro.KerningTable', i717[35], i716.m_KerningTable)
  var i737 = i717[36]
  var i736 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i737.length; i += 2) {
  request.r(i737[i + 0], i737[i + 1], 1, i736, '')
  }
  i716.fallbackFontAssets = i736
  i716.m_Version = i717[37]
  i716.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i717[38], i716.m_FaceInfo)
  request.r(i717[39], i717[40], 0, i716, 'm_Material')
  return i716
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i738 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i739 = data
  i738.sourceFontFileName = i739[0]
  i738.sourceFontFileGUID = i739[1]
  i738.faceIndex = i739[2]
  i738.pointSizeSamplingMode = i739[3]
  i738.pointSize = i739[4]
  i738.padding = i739[5]
  i738.paddingMode = i739[6]
  i738.packingMode = i739[7]
  i738.atlasWidth = i739[8]
  i738.atlasHeight = i739[9]
  i738.characterSetSelectionMode = i739[10]
  i738.characterSequence = i739[11]
  i738.referencedFontAssetGUID = i739[12]
  i738.referencedTextAssetGUID = i739[13]
  i738.fontStyle = i739[14]
  i738.fontStyleModifier = i739[15]
  i738.renderMode = i739[16]
  i738.includeFontFeatures = !!i739[17]
  return i738
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i742 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i743 = data
  i742.m_Index = i743[0]
  i742.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i743[1], i742.m_Metrics)
  i742.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i743[2], i742.m_GlyphRect)
  i742.m_Scale = i743[3]
  i742.m_AtlasIndex = i743[4]
  i742.m_ClassDefinitionType = i743[5]
  return i742
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i744 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i745 = data
  i744.m_Width = i745[0]
  i744.m_Height = i745[1]
  i744.m_HorizontalBearingX = i745[2]
  i744.m_HorizontalBearingY = i745[3]
  i744.m_HorizontalAdvance = i745[4]
  return i744
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i746 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i747 = data
  i746.m_X = i747[0]
  i746.m_Y = i747[1]
  i746.m_Width = i747[2]
  i746.m_Height = i747[3]
  return i746
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i750 = root || request.c( 'TMPro.TMP_Character' )
  var i751 = data
  i750.m_ElementType = i751[0]
  i750.m_Unicode = i751[1]
  i750.m_GlyphIndex = i751[2]
  i750.m_Scale = i751[3]
  return i750
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i756 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i757 = data
  var i759 = i757[0]
  var i758 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i759.length; i += 1) {
    i758.add(request.d('TMPro.MultipleSubstitutionRecord', i759[i + 0]));
  }
  i756.m_MultipleSubstitutionRecords = i758
  var i761 = i757[1]
  var i760 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i761.length; i += 1) {
    i760.add(request.d('TMPro.LigatureSubstitutionRecord', i761[i + 0]));
  }
  i756.m_LigatureSubstitutionRecords = i760
  var i763 = i757[2]
  var i762 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i763.length; i += 1) {
    i762.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i763[i + 0]));
  }
  i756.m_GlyphPairAdjustmentRecords = i762
  var i765 = i757[3]
  var i764 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i765.length; i += 1) {
    i764.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i765[i + 0]));
  }
  i756.m_MarkToBaseAdjustmentRecords = i764
  var i767 = i757[4]
  var i766 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i767.length; i += 1) {
    i766.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i767[i + 0]));
  }
  i756.m_MarkToMarkAdjustmentRecords = i766
  return i756
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i770 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i771 = data
  i770.m_TargetGlyphID = i771[0]
  i770.m_SubstituteGlyphIDs = i771[1]
  return i770
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i774 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i775 = data
  i774.m_ComponentGlyphIDs = i775[0]
  i774.m_LigatureGlyphID = i775[1]
  return i774
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i778 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i779 = data
  i778.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i779[0], i778.m_FirstAdjustmentRecord)
  i778.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i779[1], i778.m_SecondAdjustmentRecord)
  i778.m_FeatureLookupFlags = i779[2]
  return i778
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i782 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i783 = data
  i782.m_BaseGlyphID = i783[0]
  i782.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i783[1], i782.m_BaseGlyphAnchorPoint)
  i782.m_MarkGlyphID = i783[2]
  i782.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i783[3], i782.m_MarkPositionAdjustment)
  return i782
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i786 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i787 = data
  i786.m_BaseMarkGlyphID = i787[0]
  i786.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i787[1], i786.m_BaseMarkGlyphAnchorPoint)
  i786.m_CombiningMarkGlyphID = i787[2]
  i786.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i787[3], i786.m_CombiningMarkPositionAdjustment)
  return i786
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i792 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i793 = data
  request.r(i793[0], i793[1], 0, i792, 'regularTypeface')
  request.r(i793[2], i793[3], 0, i792, 'italicTypeface')
  return i792
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i794 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i795 = data
  i794.Name = i795[0]
  i794.PointSize = i795[1]
  i794.Scale = i795[2]
  i794.CharacterCount = i795[3]
  i794.LineHeight = i795[4]
  i794.Baseline = i795[5]
  i794.Ascender = i795[6]
  i794.CapHeight = i795[7]
  i794.Descender = i795[8]
  i794.CenterLine = i795[9]
  i794.SuperscriptOffset = i795[10]
  i794.SubscriptOffset = i795[11]
  i794.SubSize = i795[12]
  i794.Underline = i795[13]
  i794.UnderlineThickness = i795[14]
  i794.strikethrough = i795[15]
  i794.strikethroughThickness = i795[16]
  i794.TabWidth = i795[17]
  i794.Padding = i795[18]
  i794.AtlasWidth = i795[19]
  i794.AtlasHeight = i795[20]
  return i794
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i798 = root || request.c( 'TMPro.TMP_Glyph' )
  var i799 = data
  i798.id = i799[0]
  i798.x = i799[1]
  i798.y = i799[2]
  i798.width = i799[3]
  i798.height = i799[4]
  i798.xOffset = i799[5]
  i798.yOffset = i799[6]
  i798.xAdvance = i799[7]
  i798.scale = i799[8]
  return i798
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i800 = root || request.c( 'TMPro.KerningTable' )
  var i801 = data
  var i803 = i801[0]
  var i802 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i803.length; i += 1) {
    i802.add(request.d('TMPro.KerningPair', i803[i + 0]));
  }
  i800.kerningPairs = i802
  return i800
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i806 = root || request.c( 'TMPro.KerningPair' )
  var i807 = data
  i806.xOffset = i807[0]
  i806.m_FirstGlyph = i807[1]
  i806.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i807[2], i806.m_FirstGlyphAdjustments)
  i806.m_SecondGlyph = i807[3]
  i806.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i807[4], i806.m_SecondGlyphAdjustments)
  i806.m_IgnoreSpacingAdjustments = !!i807[5]
  return i806
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i808 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i809 = data
  i808.m_FaceIndex = i809[0]
  i808.m_FamilyName = i809[1]
  i808.m_StyleName = i809[2]
  i808.m_PointSize = i809[3]
  i808.m_Scale = i809[4]
  i808.m_UnitsPerEM = i809[5]
  i808.m_LineHeight = i809[6]
  i808.m_AscentLine = i809[7]
  i808.m_CapLine = i809[8]
  i808.m_MeanLine = i809[9]
  i808.m_Baseline = i809[10]
  i808.m_DescentLine = i809[11]
  i808.m_SuperscriptOffset = i809[12]
  i808.m_SuperscriptSize = i809[13]
  i808.m_SubscriptOffset = i809[14]
  i808.m_SubscriptSize = i809[15]
  i808.m_UnderlineOffset = i809[16]
  i808.m_UnderlineThickness = i809[17]
  i808.m_StrikethroughOffset = i809[18]
  i808.m_StrikethroughThickness = i809[19]
  i808.m_TabWidth = i809[20]
  return i808
}

Deserializers["MelonAd.BombModel"] = function (request, data, root) {
  var i810 = root || request.c( 'MelonAd.BombModel' )
  var i811 = data
  var i813 = i811[0]
  var i812 = []
  for(var i = 0; i < i813.length; i += 1) {
    i812.push( request.d('MelonAd.BombModel+Segment', i813[i + 0]) );
  }
  i810.segments = i812
  return i810
}

Deserializers["MelonAd.BombModel+Segment"] = function (request, data, root) {
  var i816 = root || request.c( 'MelonAd.BombModel+Segment' )
  var i817 = data
  i816.center = new pc.Vec3( i817[0], i817[1], i817[2] )
  i816.size = new pc.Vec3( i817[3], i817[4], i817[5] )
  i816.sides = i817[6]
  i816.topRadius = i817[7]
  i816.color = new pc.Color(i817[8], i817[9], i817[10], i817[11])
  return i816
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i818 = root || request.c( 'TMPro.TMP_Settings' )
  var i819 = data
  i818.assetVersion = i819[0]
  i818.m_TextWrappingMode = i819[1]
  i818.m_enableKerning = !!i819[2]
  var i821 = i819[3]
  var i820 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i821.length; i += 1) {
    i820.add(i821[i + 0]);
  }
  i818.m_ActiveFontFeatures = i820
  i818.m_enableExtraPadding = !!i819[4]
  i818.m_enableTintAllSprites = !!i819[5]
  i818.m_enableParseEscapeCharacters = !!i819[6]
  i818.m_EnableRaycastTarget = !!i819[7]
  i818.m_GetFontFeaturesAtRuntime = !!i819[8]
  i818.m_missingGlyphCharacter = i819[9]
  i818.m_ClearDynamicDataOnBuild = !!i819[10]
  i818.m_warningsDisabled = !!i819[11]
  request.r(i819[12], i819[13], 0, i818, 'm_defaultFontAsset')
  i818.m_defaultFontAssetPath = i819[14]
  i818.m_defaultFontSize = i819[15]
  i818.m_defaultAutoSizeMinRatio = i819[16]
  i818.m_defaultAutoSizeMaxRatio = i819[17]
  i818.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i819[18], i819[19] )
  i818.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i819[20], i819[21] )
  i818.m_autoSizeTextContainer = !!i819[22]
  i818.m_IsTextObjectScaleStatic = !!i819[23]
  var i823 = i819[24]
  var i822 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i823.length; i += 2) {
  request.r(i823[i + 0], i823[i + 1], 1, i822, '')
  }
  i818.m_fallbackFontAssets = i822
  i818.m_matchMaterialPreset = !!i819[25]
  i818.m_HideSubTextObjects = !!i819[26]
  request.r(i819[27], i819[28], 0, i818, 'm_defaultSpriteAsset')
  i818.m_defaultSpriteAssetPath = i819[29]
  i818.m_enableEmojiSupport = !!i819[30]
  i818.m_MissingCharacterSpriteUnicode = i819[31]
  var i825 = i819[32]
  var i824 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i825.length; i += 2) {
  request.r(i825[i + 0], i825[i + 1], 1, i824, '')
  }
  i818.m_EmojiFallbackTextAssets = i824
  i818.m_defaultColorGradientPresetsPath = i819[33]
  request.r(i819[34], i819[35], 0, i818, 'm_defaultStyleSheet')
  i818.m_StyleSheetsResourcePath = i819[36]
  request.r(i819[37], i819[38], 0, i818, 'm_leadingCharacters')
  request.r(i819[39], i819[40], 0, i818, 'm_followingCharacters')
  i818.m_UseModernHangulLineBreakingRules = !!i819[41]
  return i818
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i828 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i829 = data
  i828.m_GlyphIndex = i829[0]
  i828.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i829[1], i828.m_GlyphValueRecord)
  return i828
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i830 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i831 = data
  i830.m_XPlacement = i831[0]
  i830.m_YPlacement = i831[1]
  i830.m_XAdvance = i831[2]
  i830.m_YAdvance = i831[3]
  return i830
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i832 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i833 = data
  request.r(i833[0], i833[1], 0, i832, 'spriteSheet')
  var i835 = i833[2]
  var i834 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i835.length; i += 1) {
    i834.add(request.d('TMPro.TMP_Sprite', i835[i + 0]));
  }
  i832.spriteInfoList = i834
  var i837 = i833[3]
  var i836 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i837.length; i += 2) {
  request.r(i837[i + 0], i837[i + 1], 1, i836, '')
  }
  i832.fallbackSpriteAssets = i836
  var i839 = i833[4]
  var i838 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i839.length; i += 1) {
    i838.add(request.d('TMPro.TMP_SpriteCharacter', i839[i + 0]));
  }
  i832.m_SpriteCharacterTable = i838
  var i841 = i833[5]
  var i840 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i841.length; i += 1) {
    i840.add(request.d('TMPro.TMP_SpriteGlyph', i841[i + 0]));
  }
  i832.m_GlyphTable = i840
  i832.m_Version = i833[6]
  i832.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i833[7], i832.m_FaceInfo)
  request.r(i833[8], i833[9], 0, i832, 'm_Material')
  return i832
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i844 = root || request.c( 'TMPro.TMP_Sprite' )
  var i845 = data
  i844.name = i845[0]
  i844.hashCode = i845[1]
  i844.unicode = i845[2]
  i844.pivot = new pc.Vec2( i845[3], i845[4] )
  request.r(i845[5], i845[6], 0, i844, 'sprite')
  i844.id = i845[7]
  i844.x = i845[8]
  i844.y = i845[9]
  i844.width = i845[10]
  i844.height = i845[11]
  i844.xOffset = i845[12]
  i844.yOffset = i845[13]
  i844.xAdvance = i845[14]
  i844.scale = i845[15]
  return i844
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i850 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i851 = data
  i850.m_Name = i851[0]
  i850.m_ElementType = i851[1]
  i850.m_Unicode = i851[2]
  i850.m_GlyphIndex = i851[3]
  i850.m_Scale = i851[4]
  return i850
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i854 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i855 = data
  request.r(i855[0], i855[1], 0, i854, 'sprite')
  i854.m_Index = i855[2]
  i854.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i855[3], i854.m_Metrics)
  i854.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i855[4], i854.m_GlyphRect)
  i854.m_Scale = i855[5]
  i854.m_AtlasIndex = i855[6]
  i854.m_ClassDefinitionType = i855[7]
  return i854
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i856 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i857 = data
  var i859 = i857[0]
  var i858 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i859.length; i += 1) {
    i858.add(request.d('TMPro.TMP_Style', i859[i + 0]));
  }
  i856.m_StyleList = i858
  return i856
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i862 = root || request.c( 'TMPro.TMP_Style' )
  var i863 = data
  i862.m_Name = i863[0]
  i862.m_HashCode = i863[1]
  i862.m_OpeningDefinition = i863[2]
  i862.m_ClosingDefinition = i863[3]
  i862.m_OpeningTagArray = i863[4]
  i862.m_ClosingTagArray = i863[5]
  return i862
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i864 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i865 = data
  var i867 = i865[0]
  var i866 = []
  for(var i = 0; i < i867.length; i += 1) {
    i866.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i867[i + 0]) );
  }
  i864.files = i866
  i864.componentToPrefabIds = i865[1]
  return i864
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i870 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i871 = data
  i870.path = i871[0]
  request.r(i871[1], i871[2], 0, i870, 'unityObject')
  return i870
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i872 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i873 = data
  var i875 = i873[0]
  var i874 = []
  for(var i = 0; i < i875.length; i += 1) {
    i874.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i875[i + 0]) );
  }
  i872.scriptsExecutionOrder = i874
  var i877 = i873[1]
  var i876 = []
  for(var i = 0; i < i877.length; i += 1) {
    i876.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i877[i + 0]) );
  }
  i872.sortingLayers = i876
  var i879 = i873[2]
  var i878 = []
  for(var i = 0; i < i879.length; i += 1) {
    i878.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i879[i + 0]) );
  }
  i872.cullingLayers = i878
  i872.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i873[3], i872.timeSettings)
  i872.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i873[4], i872.physicsSettings)
  i872.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i873[5], i872.physics2DSettings)
  i872.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i873[6], i872.qualitySettings)
  i872.enableRealtimeShadows = !!i873[7]
  i872.enableAutoInstancing = !!i873[8]
  i872.enableStaticBatching = !!i873[9]
  i872.enableDynamicBatching = !!i873[10]
  i872.usePreservativeDynamicBatching = !!i873[11]
  i872.lightmapEncodingQuality = i873[12]
  i872.desiredColorSpace = i873[13]
  var i881 = i873[14]
  var i880 = []
  for(var i = 0; i < i881.length; i += 1) {
    i880.push( i881[i + 0] );
  }
  i872.allTags = i880
  return i872
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i884 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i885 = data
  i884.name = i885[0]
  i884.value = i885[1]
  return i884
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i888 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i889 = data
  i888.id = i889[0]
  i888.name = i889[1]
  i888.value = i889[2]
  return i888
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i892 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i893 = data
  i892.id = i893[0]
  i892.name = i893[1]
  return i892
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i894 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i895 = data
  i894.fixedDeltaTime = i895[0]
  i894.maximumDeltaTime = i895[1]
  i894.timeScale = i895[2]
  i894.maximumParticleTimestep = i895[3]
  return i894
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i896 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i897 = data
  i896.gravity = new pc.Vec3( i897[0], i897[1], i897[2] )
  i896.defaultSolverIterations = i897[3]
  i896.bounceThreshold = i897[4]
  i896.autoSyncTransforms = !!i897[5]
  i896.autoSimulation = !!i897[6]
  var i899 = i897[7]
  var i898 = []
  for(var i = 0; i < i899.length; i += 1) {
    i898.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i899[i + 0]) );
  }
  i896.collisionMatrix = i898
  return i896
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i902 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i903 = data
  i902.enabled = !!i903[0]
  i902.layerId = i903[1]
  i902.otherLayerId = i903[2]
  return i902
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i904 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i905 = data
  request.r(i905[0], i905[1], 0, i904, 'material')
  i904.gravity = new pc.Vec2( i905[2], i905[3] )
  i904.positionIterations = i905[4]
  i904.velocityIterations = i905[5]
  i904.velocityThreshold = i905[6]
  i904.maxLinearCorrection = i905[7]
  i904.maxAngularCorrection = i905[8]
  i904.maxTranslationSpeed = i905[9]
  i904.maxRotationSpeed = i905[10]
  i904.baumgarteScale = i905[11]
  i904.baumgarteTOIScale = i905[12]
  i904.timeToSleep = i905[13]
  i904.linearSleepTolerance = i905[14]
  i904.angularSleepTolerance = i905[15]
  i904.defaultContactOffset = i905[16]
  i904.autoSimulation = !!i905[17]
  i904.queriesHitTriggers = !!i905[18]
  i904.queriesStartInColliders = !!i905[19]
  i904.callbacksOnDisable = !!i905[20]
  i904.reuseCollisionCallbacks = !!i905[21]
  i904.autoSyncTransforms = !!i905[22]
  var i907 = i905[23]
  var i906 = []
  for(var i = 0; i < i907.length; i += 1) {
    i906.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i907[i + 0]) );
  }
  i904.collisionMatrix = i906
  return i904
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i910 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i911 = data
  i910.enabled = !!i911[0]
  i910.layerId = i911[1]
  i910.otherLayerId = i911[2]
  return i910
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i912 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i913 = data
  var i915 = i913[0]
  var i914 = []
  for(var i = 0; i < i915.length; i += 1) {
    i914.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i915[i + 0]) );
  }
  i912.qualityLevels = i914
  var i917 = i913[1]
  var i916 = []
  for(var i = 0; i < i917.length; i += 1) {
    i916.push( i917[i + 0] );
  }
  i912.names = i916
  i912.shadows = i913[2]
  i912.anisotropicFiltering = i913[3]
  i912.antiAliasing = i913[4]
  i912.lodBias = i913[5]
  i912.shadowCascades = i913[6]
  i912.shadowDistance = i913[7]
  i912.shadowmaskMode = i913[8]
  i912.shadowProjection = i913[9]
  i912.shadowResolution = i913[10]
  i912.softParticles = !!i913[11]
  i912.softVegetation = !!i913[12]
  i912.activeColorSpace = i913[13]
  i912.desiredColorSpace = i913[14]
  i912.masterTextureLimit = i913[15]
  i912.maxQueuedFrames = i913[16]
  i912.particleRaycastBudget = i913[17]
  i912.pixelLightCount = i913[18]
  i912.realtimeReflectionProbes = !!i913[19]
  i912.shadowCascade2Split = i913[20]
  i912.shadowCascade4Split = new pc.Vec3( i913[21], i913[22], i913[23] )
  i912.streamingMipmapsActive = !!i913[24]
  i912.vSyncCount = i913[25]
  i912.asyncUploadBufferSize = i913[26]
  i912.asyncUploadTimeSlice = i913[27]
  i912.billboardsFaceCameraPosition = !!i913[28]
  i912.shadowNearPlaneOffset = i913[29]
  i912.streamingMipmapsMemoryBudget = i913[30]
  i912.maximumLODLevel = i913[31]
  i912.streamingMipmapsAddAllCameras = !!i913[32]
  i912.streamingMipmapsMaxLevelReduction = i913[33]
  i912.streamingMipmapsRenderersPerFrame = i913[34]
  i912.resolutionScalingFixedDPIFactor = i913[35]
  i912.streamingMipmapsMaxFileIORequests = i913[36]
  i912.currentQualityLevel = i913[37]
  return i912
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i920 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i921 = data
  request.r(i921[0], i921[1], 0, i920, 'm_ObjectArgument')
  i920.m_ObjectArgumentAssemblyTypeName = i921[2]
  i920.m_IntArgument = i921[3]
  i920.m_FloatArgument = i921[4]
  i920.m_StringArgument = i921[5]
  i920.m_BoolArgument = !!i921[6]
  return i920
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i922 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i923 = data
  i922.m_XCoordinate = i923[0]
  i922.m_YCoordinate = i923[1]
  return i922
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i924 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i925 = data
  i924.m_XPositionAdjustment = i925[0]
  i924.m_YPositionAdjustment = i925[1]
  return i924
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i926 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i927 = data
  i926.xPlacement = i927[0]
  i926.yPlacement = i927[1]
  i926.xAdvance = i927[2]
  i926.yAdvance = i927[3]
  return i926
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"32":[33],"34":[33],"35":[33],"36":[33],"37":[33],"38":[33],"39":[40],"41":[2],"42":[43],"44":[43],"45":[43],"46":[43],"47":[43],"48":[43],"49":[50],"51":[50],"52":[50],"53":[50],"54":[50],"55":[50],"56":[50],"57":[50],"58":[50],"59":[50],"60":[50],"61":[50],"62":[50],"63":[2],"64":[65],"66":[67],"68":[67],"8":[7],"69":[2],"70":[7],"71":[13],"72":[73],"74":[2],"75":[76],"77":[5],"78":[8],"79":[7],"80":[65,7],"15":[7,11],"81":[7],"82":[11,7],"83":[65],"84":[11,7],"85":[7],"86":[87],"88":[87],"89":[87],"90":[7],"91":[7],"10":[8],"13":[11,7],"92":[7],"9":[8],"93":[7],"94":[7],"95":[7],"96":[7],"97":[7],"98":[7],"99":[7],"100":[7],"101":[7],"12":[11,7],"102":[7],"103":[7],"104":[7],"105":[7],"106":[11,7],"107":[7],"108":[5],"109":[5],"6":[5],"110":[5],"111":[2],"112":[2]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.RawImage","UnityEngine.UI.Image","UnityEngine.Sprite","TMPro.TextMeshProUGUI","TMPro.TMP_FontAsset","UnityEngine.Material","UnityEngine.UI.Button","UnityEngine.MonoBehaviour","EndcardLayout","MelonAd.PulseScale","UnityEngine.AudioSource","UnityEngine.AudioClip","MelonAd.ExplosiveTapPLA","MelonAd.BombModel","UnityEngine.GameObject","TMPro.TMP_Settings","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.Font","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","MelonAd.CameraFit","MelonAd.BombModelGraphic","MelonAd.CtaOverlay","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","UnityEngine.InputSystem.UI.InputSystemUIInputModule","UnityEngine.InputSystem.UI.TrackedDeviceRaycaster","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.Mask","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.Scrollbar","UnityEngine.UI.ScrollRect","UnityEngine.UI.Slider","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.60f1";

Deserializers.productName = "SRP_V05";

Deserializers.lunaInitializationTime = "10/12/2026 09:00:17";

Deserializers.lunaDaysRunning = "62.8";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_HuyNQ_OBP_V21_ThuLH";

Deserializers.lunaAppID = "43685";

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

Deserializers.runtimeAnalysisExcludedClassesCount = "1684";

Deserializers.runtimeAnalysisExcludedMethodsCount = "3735";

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

Deserializers.buildID = "dc909d2e-c139-4bd1-b007-5d30d79d29c2";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","InputSystem","InputSystem","RunInitialUpdate"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","InputSystem","Plugins","InputForUI","InputSystemProvider","Bootstrap"],["UnityEngine","InputSystem","UI","InputSystemUIInputModule","ResetDefaultActions"],["UnityEngine","InputSystem","InputSystem","RunInitializeInPlayer"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

