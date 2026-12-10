var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i410 = root || request.c( 'UnityEngine.JointSpring' )
  var i411 = data
  i410.spring = i411[0]
  i410.damper = i411[1]
  i410.targetPosition = i411[2]
  return i410
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i412 = root || request.c( 'UnityEngine.JointMotor' )
  var i413 = data
  i412.m_TargetVelocity = i413[0]
  i412.m_Force = i413[1]
  i412.m_FreeSpin = i413[2]
  return i412
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i414 = root || request.c( 'UnityEngine.JointLimits' )
  var i415 = data
  i414.m_Min = i415[0]
  i414.m_Max = i415[1]
  i414.m_Bounciness = i415[2]
  i414.m_BounceMinVelocity = i415[3]
  i414.m_ContactDistance = i415[4]
  i414.minBounce = i415[5]
  i414.maxBounce = i415[6]
  return i414
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i416 = root || request.c( 'UnityEngine.JointDrive' )
  var i417 = data
  i416.m_PositionSpring = i417[0]
  i416.m_PositionDamper = i417[1]
  i416.m_MaximumForce = i417[2]
  i416.m_UseAcceleration = i417[3]
  return i416
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i418 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i419 = data
  i418.m_Spring = i419[0]
  i418.m_Damper = i419[1]
  return i418
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i420 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i421 = data
  i420.m_Limit = i421[0]
  i420.m_Bounciness = i421[1]
  i420.m_ContactDistance = i421[2]
  return i420
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i422 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i423 = data
  i422.m_ExtremumSlip = i423[0]
  i422.m_ExtremumValue = i423[1]
  i422.m_AsymptoteSlip = i423[2]
  i422.m_AsymptoteValue = i423[3]
  i422.m_Stiffness = i423[4]
  return i422
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i424 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i425 = data
  i424.m_LowerAngle = i425[0]
  i424.m_UpperAngle = i425[1]
  return i424
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i426 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i427 = data
  i426.m_MotorSpeed = i427[0]
  i426.m_MaximumMotorTorque = i427[1]
  return i426
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i428 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i429 = data
  i428.m_DampingRatio = i429[0]
  i428.m_Frequency = i429[1]
  i428.m_Angle = i429[2]
  return i428
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i430 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i431 = data
  i430.m_LowerTranslation = i431[0]
  i430.m_UpperTranslation = i431[1]
  return i430
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i432 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i433 = data
  i432.name = i433[0]
  i432.width = i433[1]
  i432.height = i433[2]
  i432.mipmapCount = i433[3]
  i432.anisoLevel = i433[4]
  i432.filterMode = i433[5]
  i432.hdr = !!i433[6]
  i432.format = i433[7]
  i432.wrapMode = i433[8]
  i432.alphaIsTransparency = !!i433[9]
  i432.alphaSource = i433[10]
  i432.graphicsFormat = i433[11]
  i432.sRGBTexture = !!i433[12]
  i432.desiredColorSpace = i433[13]
  i432.wrapU = i433[14]
  i432.wrapV = i433[15]
  return i432
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i434 = root || new pc.UnityMaterial()
  var i435 = data
  i434.name = i435[0]
  request.r(i435[1], i435[2], 0, i434, 'shader')
  i434.renderQueue = i435[3]
  i434.enableInstancing = !!i435[4]
  var i437 = i435[5]
  var i436 = []
  for(var i = 0; i < i437.length; i += 1) {
    i436.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i437[i + 0]) );
  }
  i434.floatParameters = i436
  var i439 = i435[6]
  var i438 = []
  for(var i = 0; i < i439.length; i += 1) {
    i438.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i439[i + 0]) );
  }
  i434.colorParameters = i438
  var i441 = i435[7]
  var i440 = []
  for(var i = 0; i < i441.length; i += 1) {
    i440.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i441[i + 0]) );
  }
  i434.vectorParameters = i440
  var i443 = i435[8]
  var i442 = []
  for(var i = 0; i < i443.length; i += 1) {
    i442.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i443[i + 0]) );
  }
  i434.textureParameters = i442
  var i445 = i435[9]
  var i444 = []
  for(var i = 0; i < i445.length; i += 1) {
    i444.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i445[i + 0]) );
  }
  i434.materialFlags = i444
  return i434
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i448 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i449 = data
  i448.name = i449[0]
  i448.value = i449[1]
  return i448
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i452 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i453 = data
  i452.name = i453[0]
  i452.value = new pc.Color(i453[1], i453[2], i453[3], i453[4])
  return i452
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i456 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i457 = data
  i456.name = i457[0]
  i456.value = new pc.Vec4( i457[1], i457[2], i457[3], i457[4] )
  return i456
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i460 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i461 = data
  i460.name = i461[0]
  request.r(i461[1], i461[2], 0, i460, 'value')
  return i460
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i464 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i465 = data
  i464.name = i465[0]
  i464.enabled = !!i465[1]
  return i464
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i466 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i467 = data
  i466.name = i467[0]
  i466.index = i467[1]
  i466.startup = !!i467[2]
  return i466
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i468 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i469 = data
  i468.aspect = i469[0]
  i468.orthographic = !!i469[1]
  i468.orthographicSize = i469[2]
  i468.backgroundColor = new pc.Color(i469[3], i469[4], i469[5], i469[6])
  i468.nearClipPlane = i469[7]
  i468.farClipPlane = i469[8]
  i468.fieldOfView = i469[9]
  i468.depth = i469[10]
  i468.clearFlags = i469[11]
  i468.cullingMask = i469[12]
  i468.rect = i469[13]
  request.r(i469[14], i469[15], 0, i468, 'targetTexture')
  i468.usePhysicalProperties = !!i469[16]
  i468.focalLength = i469[17]
  i468.sensorSize = new pc.Vec2( i469[18], i469[19] )
  i468.lensShift = new pc.Vec2( i469[20], i469[21] )
  i468.gateFit = i469[22]
  i468.commandBufferCount = i469[23]
  i468.cameraType = i469[24]
  i468.enabled = !!i469[25]
  return i468
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i470 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i471 = data
  i470.name = i471[0]
  i470.tagId = i471[1]
  i470.enabled = !!i471[2]
  i470.isStatic = !!i471[3]
  i470.layer = i471[4]
  return i470
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i472 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i473 = data
  i472.pivot = new pc.Vec2( i473[0], i473[1] )
  i472.anchorMin = new pc.Vec2( i473[2], i473[3] )
  i472.anchorMax = new pc.Vec2( i473[4], i473[5] )
  i472.sizeDelta = new pc.Vec2( i473[6], i473[7] )
  i472.anchoredPosition3D = new pc.Vec3( i473[8], i473[9], i473[10] )
  i472.rotation = new pc.Quat(i473[11], i473[12], i473[13], i473[14])
  i472.scale = new pc.Vec3( i473[15], i473[16], i473[17] )
  return i472
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i474 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i475 = data
  i474.planeDistance = i475[0]
  i474.referencePixelsPerUnit = i475[1]
  i474.isFallbackOverlay = !!i475[2]
  i474.renderMode = i475[3]
  i474.renderOrder = i475[4]
  i474.sortingLayerName = i475[5]
  i474.sortingOrder = i475[6]
  i474.scaleFactor = i475[7]
  request.r(i475[8], i475[9], 0, i474, 'worldCamera')
  i474.overrideSorting = !!i475[10]
  i474.pixelPerfect = !!i475[11]
  i474.targetDisplay = i475[12]
  i474.overridePixelPerfect = !!i475[13]
  i474.enabled = !!i475[14]
  return i474
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i476 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i477 = data
  i476.m_UiScaleMode = i477[0]
  i476.m_ReferencePixelsPerUnit = i477[1]
  i476.m_ScaleFactor = i477[2]
  i476.m_ReferenceResolution = new pc.Vec2( i477[3], i477[4] )
  i476.m_ScreenMatchMode = i477[5]
  i476.m_MatchWidthOrHeight = i477[6]
  i476.m_PhysicalUnit = i477[7]
  i476.m_FallbackScreenDPI = i477[8]
  i476.m_DefaultSpriteDPI = i477[9]
  i476.m_DynamicPixelsPerUnit = i477[10]
  i476.m_PresetInfoIsWorld = !!i477[11]
  return i476
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i478 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i479 = data
  i478.cullTransparentMesh = !!i479[0]
  return i478
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i480 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i481 = data
  request.r(i481[0], i481[1], 0, i480, 'm_Texture')
  i480.m_UVRect = UnityEngine.Rect.MinMaxRect(i481[2], i481[3], i481[4], i481[5])
  request.r(i481[6], i481[7], 0, i480, 'm_Material')
  i480.m_Maskable = !!i481[8]
  i480.m_Color = new pc.Color(i481[9], i481[10], i481[11], i481[12])
  i480.m_RaycastTarget = !!i481[13]
  i480.m_RaycastPadding = new pc.Vec4( i481[14], i481[15], i481[16], i481[17] )
  return i480
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i482 = root || request.c( 'UnityEngine.UI.Image' )
  var i483 = data
  request.r(i483[0], i483[1], 0, i482, 'm_Sprite')
  i482.m_Type = i483[2]
  i482.m_PreserveAspect = !!i483[3]
  i482.m_FillCenter = !!i483[4]
  i482.m_FillMethod = i483[5]
  i482.m_FillAmount = i483[6]
  i482.m_FillClockwise = !!i483[7]
  i482.m_FillOrigin = i483[8]
  i482.m_UseSpriteMesh = !!i483[9]
  i482.m_PixelsPerUnitMultiplier = i483[10]
  request.r(i483[11], i483[12], 0, i482, 'm_Material')
  i482.m_Maskable = !!i483[13]
  i482.m_Color = new pc.Color(i483[14], i483[15], i483[16], i483[17])
  i482.m_RaycastTarget = !!i483[18]
  i482.m_RaycastPadding = new pc.Vec4( i483[19], i483[20], i483[21], i483[22] )
  return i482
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i484 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i485 = data
  i484.m_hasFontAssetChanged = !!i485[0]
  request.r(i485[1], i485[2], 0, i484, 'm_baseMaterial')
  i484.m_maskOffset = new pc.Vec4( i485[3], i485[4], i485[5], i485[6] )
  i484.m_text = i485[7]
  i484.m_isRightToLeft = !!i485[8]
  request.r(i485[9], i485[10], 0, i484, 'm_fontAsset')
  request.r(i485[11], i485[12], 0, i484, 'm_sharedMaterial')
  var i487 = i485[13]
  var i486 = []
  for(var i = 0; i < i487.length; i += 2) {
  request.r(i487[i + 0], i487[i + 1], 2, i486, '')
  }
  i484.m_fontSharedMaterials = i486
  request.r(i485[14], i485[15], 0, i484, 'm_fontMaterial')
  var i489 = i485[16]
  var i488 = []
  for(var i = 0; i < i489.length; i += 2) {
  request.r(i489[i + 0], i489[i + 1], 2, i488, '')
  }
  i484.m_fontMaterials = i488
  i484.m_fontColor32 = UnityEngine.Color32.ConstructColor(i485[17], i485[18], i485[19], i485[20])
  i484.m_fontColor = new pc.Color(i485[21], i485[22], i485[23], i485[24])
  i484.m_enableVertexGradient = !!i485[25]
  i484.m_colorMode = i485[26]
  i484.m_fontColorGradient = request.d('TMPro.VertexGradient', i485[27], i484.m_fontColorGradient)
  request.r(i485[28], i485[29], 0, i484, 'm_fontColorGradientPreset')
  request.r(i485[30], i485[31], 0, i484, 'm_spriteAsset')
  i484.m_tintAllSprites = !!i485[32]
  request.r(i485[33], i485[34], 0, i484, 'm_StyleSheet')
  i484.m_TextStyleHashCode = i485[35]
  i484.m_overrideHtmlColors = !!i485[36]
  i484.m_faceColor = UnityEngine.Color32.ConstructColor(i485[37], i485[38], i485[39], i485[40])
  i484.m_fontSize = i485[41]
  i484.m_fontSizeBase = i485[42]
  i484.m_fontWeight = i485[43]
  i484.m_enableAutoSizing = !!i485[44]
  i484.m_fontSizeMin = i485[45]
  i484.m_fontSizeMax = i485[46]
  i484.m_fontStyle = i485[47]
  i484.m_HorizontalAlignment = i485[48]
  i484.m_VerticalAlignment = i485[49]
  i484.m_textAlignment = i485[50]
  i484.m_characterSpacing = i485[51]
  i484.m_wordSpacing = i485[52]
  i484.m_lineSpacing = i485[53]
  i484.m_lineSpacingMax = i485[54]
  i484.m_paragraphSpacing = i485[55]
  i484.m_charWidthMaxAdj = i485[56]
  i484.m_TextWrappingMode = i485[57]
  i484.m_wordWrappingRatios = i485[58]
  i484.m_overflowMode = i485[59]
  request.r(i485[60], i485[61], 0, i484, 'm_linkedTextComponent')
  request.r(i485[62], i485[63], 0, i484, 'parentLinkedComponent')
  i484.m_enableKerning = !!i485[64]
  var i491 = i485[65]
  var i490 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i491.length; i += 1) {
    i490.add(i491[i + 0]);
  }
  i484.m_ActiveFontFeatures = i490
  i484.m_enableExtraPadding = !!i485[66]
  i484.checkPaddingRequired = !!i485[67]
  i484.m_isRichText = !!i485[68]
  i484.m_parseCtrlCharacters = !!i485[69]
  i484.m_isOrthographic = !!i485[70]
  i484.m_isCullingEnabled = !!i485[71]
  i484.m_horizontalMapping = i485[72]
  i484.m_verticalMapping = i485[73]
  i484.m_uvLineOffset = i485[74]
  i484.m_geometrySortingOrder = i485[75]
  i484.m_IsTextObjectScaleStatic = !!i485[76]
  i484.m_VertexBufferAutoSizeReduction = !!i485[77]
  i484.m_useMaxVisibleDescender = !!i485[78]
  i484.m_pageToDisplay = i485[79]
  i484.m_margin = new pc.Vec4( i485[80], i485[81], i485[82], i485[83] )
  i484.m_isUsingLegacyAnimationComponent = !!i485[84]
  i484.m_isVolumetricText = !!i485[85]
  request.r(i485[86], i485[87], 0, i484, 'm_Material')
  i484.m_EmojiFallbackSupport = !!i485[88]
  i484.m_Maskable = !!i485[89]
  i484.m_Color = new pc.Color(i485[90], i485[91], i485[92], i485[93])
  i484.m_RaycastTarget = !!i485[94]
  i484.m_RaycastPadding = new pc.Vec4( i485[95], i485[96], i485[97], i485[98] )
  return i484
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i494 = root || request.c( 'TMPro.VertexGradient' )
  var i495 = data
  i494.topLeft = new pc.Color(i495[0], i495[1], i495[2], i495[3])
  i494.topRight = new pc.Color(i495[4], i495[5], i495[6], i495[7])
  i494.bottomLeft = new pc.Color(i495[8], i495[9], i495[10], i495[11])
  i494.bottomRight = new pc.Color(i495[12], i495[13], i495[14], i495[15])
  return i494
}

Deserializers["MelonAd.PulseScale"] = function (request, data, root) {
  var i498 = root || request.c( 'MelonAd.PulseScale' )
  var i499 = data
  i498.amount = i499[0]
  i498.speed = i499[1]
  return i498
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i500 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i501 = data
  request.r(i501[0], i501[1], 0, i500, 'clip')
  request.r(i501[2], i501[3], 0, i500, 'outputAudioMixerGroup')
  i500.playOnAwake = !!i501[4]
  i500.loop = !!i501[5]
  i500.time = i501[6]
  i500.volume = i501[7]
  i500.pitch = i501[8]
  i500.enabled = !!i501[9]
  return i500
}

Deserializers["MelonAd.PressToAimPLA"] = function (request, data, root) {
  var i502 = root || request.c( 'MelonAd.PressToAimPLA' )
  var i503 = data
  request.r(i503[0], i503[1], 0, i502, 'BGM')
  i502.aimSensitivity = i503[2]
  i502.gunShots = i503[3]
  i502.endcardDelay = i503[4]
  i502.EndTime = i503[5]
  i502.hintString = i503[6]
  i502.endcardString = i503[7]
  request.r(i503[8], i503[9], 0, i502, 'scaler')
  request.r(i503[10], i503[11], 0, i502, 'canvasRect')
  request.r(i503[12], i503[13], 0, i502, 'world')
  request.r(i503[14], i503[15], 0, i502, 'wallTiles')
  request.r(i503[16], i503[17], 0, i502, 'topShade')
  request.r(i503[18], i503[19], 0, i502, 'floorTiles')
  request.r(i503[20], i503[21], 0, i502, 'floorEdge')
  request.r(i503[22], i503[23], 0, i502, 'decalRoot')
  request.r(i503[24], i503[25], 0, i502, 'propRoot')
  request.r(i503[26], i503[27], 0, i502, 'charRoot')
  request.r(i503[28], i503[29], 0, i502, 'fxRoot')
  request.r(i503[30], i503[31], 0, i502, 'uiRoot')
  request.r(i503[32], i503[33], 0, i502, 'hintText')
  request.r(i503[34], i503[35], 0, i502, 'hud')
  request.r(i503[36], i503[37], 0, i502, 'hand')
  request.r(i503[38], i503[39], 0, i502, 'arrowUp')
  request.r(i503[40], i503[41], 0, i502, 'arrowDown')
  request.r(i503[42], i503[43], 0, i502, 'flash')
  request.r(i503[44], i503[45], 0, i502, 'endcard')
  request.r(i503[46], i503[47], 0, i502, 'endcardButton')
  request.r(i503[48], i503[49], 0, i502, 'endcardLabel')
  request.r(i503[50], i503[51], 0, i502, 'bgmSource')
  var i505 = i503[52]
  var i504 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.AudioSource')))
  for(var i = 0; i < i505.length; i += 2) {
  request.r(i505[i + 0], i505[i + 1], 1, i504, '')
  }
  i502.sfxSources = i504
  var i507 = i503[53]
  var i506 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Sprite')))
  for(var i = 0; i < i507.length; i += 2) {
  request.r(i507[i + 0], i507[i + 1], 1, i506, '')
  }
  i502.melonParts = i506
  var i509 = i503[54]
  var i508 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Sprite')))
  for(var i = 0; i < i509.length; i += 2) {
  request.r(i509[i + 0], i509[i + 1], 1, i508, '')
  }
  i502.pumpkinParts = i508
  var i511 = i503[55]
  var i510 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Sprite')))
  for(var i = 0; i < i511.length; i += 2) {
  request.r(i511[i + 0], i511[i + 1], 1, i510, '')
  }
  i502.boneParts = i510
  request.r(i503[56], i503[57], 0, i502, 'postSprite')
  request.r(i503[58], i503[59], 0, i502, 'lockerSprite')
  request.r(i503[60], i503[61], 0, i502, 'lockerBrokenSprite')
  request.r(i503[62], i503[63], 0, i502, 'gunSprite')
  request.r(i503[64], i503[65], 0, i502, 'axeSprite')
  request.r(i503[66], i503[67], 0, i502, 'rocketSprite')
  request.r(i503[68], i503[69], 0, i502, 'appleSprite')
  var i513 = i503[70]
  var i512 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Sprite')))
  for(var i = 0; i < i513.length; i += 2) {
  request.r(i513[i + 0], i513[i + 1], 1, i512, '')
  }
  i502.appleShards = i512
  request.r(i503[71], i503[72], 0, i502, 'bulletSprite')
  request.r(i503[73], i503[74], 0, i502, 'rocketAmmoSprite')
  request.r(i503[75], i503[76], 0, i502, 'dashSprite')
  request.r(i503[77], i503[78], 0, i502, 'glowSprite')
  request.r(i503[79], i503[80], 0, i502, 'smokeSprite')
  request.r(i503[81], i503[82], 0, i502, 'pixelSprite')
  request.r(i503[83], i503[84], 0, i502, 'muzzleSprite')
  request.r(i503[85], i503[86], 0, i502, 'circleSprite')
  var i515 = i503[87]
  var i514 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.AudioClip')))
  for(var i = 0; i < i515.length; i += 2) {
  request.r(i515[i + 0], i515[i + 1], 1, i514, '')
  }
  i502.gunShotSfx = i514
  var i517 = i503[88]
  var i516 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.AudioClip')))
  for(var i = 0; i < i517.length; i += 2) {
  request.r(i517[i + 0], i517[i + 1], 1, i516, '')
  }
  i502.appleSmashSfx = i516
  var i519 = i503[89]
  var i518 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.AudioClip')))
  for(var i = 0; i < i519.length; i += 2) {
  request.r(i519[i + 0], i519[i + 1], 1, i518, '')
  }
  i502.goreSfx = i518
  request.r(i503[90], i503[91], 0, i502, 'whooshSfx')
  request.r(i503[92], i503[93], 0, i502, 'axeHitSfx')
  request.r(i503[94], i503[95], 0, i502, 'effortSfx')
  request.r(i503[96], i503[97], 0, i502, 'explosionSfx')
  request.r(i503[98], i503[99], 0, i502, 'gutsSfx')
  request.r(i503[100], i503[101], 0, i502, 'joySfx')
  i502.bgmVolume = i503[102]
  i502.sfxVolume = i503[103]
  i502.pixelScale = i503[104]
  i502.groundPortrait = i503[105]
  i502.groundLandscape = i503[106]
  i502.maxStageWidthLandscape = i503[107]
  i502.postX = i503[108]
  i502.targetX = i503[109]
  i502.lockerX = i503[110]
  i502.shooterX = i503[111]
  i502.minAim = i503[112]
  i502.maxAim = i503[113]
  i502.aimLineMax = i503[114]
  i502.gravity = i503[115]
  return i502
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i526 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i527 = data
  i526.ambientIntensity = i527[0]
  i526.reflectionIntensity = i527[1]
  i526.ambientMode = i527[2]
  i526.ambientLight = new pc.Color(i527[3], i527[4], i527[5], i527[6])
  i526.ambientSkyColor = new pc.Color(i527[7], i527[8], i527[9], i527[10])
  i526.ambientGroundColor = new pc.Color(i527[11], i527[12], i527[13], i527[14])
  i526.ambientEquatorColor = new pc.Color(i527[15], i527[16], i527[17], i527[18])
  i526.fogColor = new pc.Color(i527[19], i527[20], i527[21], i527[22])
  i526.fogEndDistance = i527[23]
  i526.fogStartDistance = i527[24]
  i526.fogDensity = i527[25]
  i526.fog = !!i527[26]
  request.r(i527[27], i527[28], 0, i526, 'skybox')
  i526.fogMode = i527[29]
  var i529 = i527[30]
  var i528 = []
  for(var i = 0; i < i529.length; i += 1) {
    i528.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i529[i + 0]) );
  }
  i526.lightmaps = i528
  i526.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i527[31], i526.lightProbes)
  i526.lightmapsMode = i527[32]
  i526.mixedBakeMode = i527[33]
  i526.environmentLightingMode = i527[34]
  i526.ambientProbe = new pc.SphericalHarmonicsL2(i527[35])
  request.r(i527[36], i527[37], 0, i526, 'customReflection')
  request.r(i527[38], i527[39], 0, i526, 'defaultReflection')
  i526.defaultReflectionMode = i527[40]
  i526.defaultReflectionResolution = i527[41]
  i526.sunLightObjectId = i527[42]
  i526.pixelLightCount = i527[43]
  i526.defaultReflectionHDR = !!i527[44]
  i526.hasLightDataAsset = !!i527[45]
  i526.hasManualGenerate = !!i527[46]
  return i526
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i532 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i533 = data
  request.r(i533[0], i533[1], 0, i532, 'lightmapColor')
  request.r(i533[2], i533[3], 0, i532, 'lightmapDirection')
  request.r(i533[4], i533[5], 0, i532, 'shadowMask')
  return i532
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i534 = root || new UnityEngine.LightProbes()
  var i535 = data
  return i534
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i542 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i543 = data
  var i545 = i543[0]
  var i544 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i545.length; i += 1) {
    i544.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i545[i + 0]));
  }
  i542.ShaderCompilationErrors = i544
  i542.name = i543[1]
  i542.guid = i543[2]
  var i547 = i543[3]
  var i546 = []
  for(var i = 0; i < i547.length; i += 1) {
    i546.push( i547[i + 0] );
  }
  i542.shaderDefinedKeywords = i546
  var i549 = i543[4]
  var i548 = []
  for(var i = 0; i < i549.length; i += 1) {
    i548.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i549[i + 0]) );
  }
  i542.passes = i548
  var i551 = i543[5]
  var i550 = []
  for(var i = 0; i < i551.length; i += 1) {
    i550.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i551[i + 0]) );
  }
  i542.usePasses = i550
  var i553 = i543[6]
  var i552 = []
  for(var i = 0; i < i553.length; i += 1) {
    i552.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i553[i + 0]) );
  }
  i542.defaultParameterValues = i552
  request.r(i543[7], i543[8], 0, i542, 'unityFallbackShader')
  i542.readDepth = !!i543[9]
  i542.hasDepthOnlyPass = !!i543[10]
  i542.isCreatedByShaderGraph = !!i543[11]
  i542.disableBatching = !!i543[12]
  i542.compiled = !!i543[13]
  return i542
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i556 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i557 = data
  i556.shaderName = i557[0]
  i556.errorMessage = i557[1]
  return i556
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i562 = root || new pc.UnityShaderPass()
  var i563 = data
  i562.id = i563[0]
  i562.subShaderIndex = i563[1]
  i562.name = i563[2]
  i562.passType = i563[3]
  i562.grabPassTextureName = i563[4]
  i562.usePass = !!i563[5]
  i562.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i563[6], i562.zTest)
  i562.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i563[7], i562.zWrite)
  i562.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i563[8], i562.culling)
  i562.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i563[9], i562.blending)
  i562.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i563[10], i562.alphaBlending)
  i562.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i563[11], i562.colorWriteMask)
  i562.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i563[12], i562.offsetUnits)
  i562.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i563[13], i562.offsetFactor)
  i562.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i563[14], i562.stencilRef)
  i562.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i563[15], i562.stencilReadMask)
  i562.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i563[16], i562.stencilWriteMask)
  i562.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i563[17], i562.stencilOp)
  i562.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i563[18], i562.stencilOpFront)
  i562.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i563[19], i562.stencilOpBack)
  var i565 = i563[20]
  var i564 = []
  for(var i = 0; i < i565.length; i += 1) {
    i564.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i565[i + 0]) );
  }
  i562.tags = i564
  var i567 = i563[21]
  var i566 = []
  for(var i = 0; i < i567.length; i += 1) {
    i566.push( i567[i + 0] );
  }
  i562.passDefinedKeywords = i566
  var i569 = i563[22]
  var i568 = []
  for(var i = 0; i < i569.length; i += 1) {
    i568.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i569[i + 0]) );
  }
  i562.passDefinedKeywordGroups = i568
  var i571 = i563[23]
  var i570 = []
  for(var i = 0; i < i571.length; i += 1) {
    i570.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i571[i + 0]) );
  }
  i562.variants = i570
  var i573 = i563[24]
  var i572 = []
  for(var i = 0; i < i573.length; i += 1) {
    i572.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i573[i + 0]) );
  }
  i562.excludedVariants = i572
  i562.hasDepthReader = !!i563[25]
  return i562
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i574 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i575 = data
  i574.val = i575[0]
  i574.name = i575[1]
  return i574
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i576 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i577 = data
  i576.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i577[0], i576.src)
  i576.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i577[1], i576.dst)
  i576.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i577[2], i576.op)
  return i576
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i578 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i579 = data
  i578.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i579[0], i578.pass)
  i578.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i579[1], i578.fail)
  i578.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i579[2], i578.zFail)
  i578.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i579[3], i578.comp)
  return i578
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i582 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i583 = data
  i582.name = i583[0]
  i582.value = i583[1]
  return i582
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i586 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i587 = data
  var i589 = i587[0]
  var i588 = []
  for(var i = 0; i < i589.length; i += 1) {
    i588.push( i589[i + 0] );
  }
  i586.keywords = i588
  i586.hasDiscard = !!i587[1]
  return i586
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i592 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i593 = data
  i592.passId = i593[0]
  i592.subShaderIndex = i593[1]
  var i595 = i593[2]
  var i594 = []
  for(var i = 0; i < i595.length; i += 1) {
    i594.push( i595[i + 0] );
  }
  i592.keywords = i594
  i592.vertexProgram = i593[3]
  i592.fragmentProgram = i593[4]
  i592.exportedForWebGl2 = !!i593[5]
  i592.readDepth = !!i593[6]
  return i592
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i598 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i599 = data
  request.r(i599[0], i599[1], 0, i598, 'shader')
  i598.pass = i599[2]
  return i598
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i602 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i603 = data
  i602.name = i603[0]
  i602.type = i603[1]
  i602.value = new pc.Vec4( i603[2], i603[3], i603[4], i603[5] )
  i602.textureValue = i603[6]
  i602.shaderPropertyFlag = i603[7]
  return i602
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i604 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i605 = data
  i604.name = i605[0]
  request.r(i605[1], i605[2], 0, i604, 'texture')
  i604.aabb = i605[3]
  i604.vertices = i605[4]
  i604.triangles = i605[5]
  i604.textureRect = UnityEngine.Rect.MinMaxRect(i605[6], i605[7], i605[8], i605[9])
  i604.packedRect = UnityEngine.Rect.MinMaxRect(i605[10], i605[11], i605[12], i605[13])
  i604.border = new pc.Vec4( i605[14], i605[15], i605[16], i605[17] )
  i604.transparency = i605[18]
  i604.bounds = i605[19]
  i604.pixelsPerUnit = i605[20]
  i604.textureWidth = i605[21]
  i604.textureHeight = i605[22]
  i604.nativeSize = new pc.Vec2( i605[23], i605[24] )
  i604.pivot = new pc.Vec2( i605[25], i605[26] )
  i604.textureRectOffset = new pc.Vec2( i605[27], i605[28] )
  return i604
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i606 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i607 = data
  i606.name = i607[0]
  return i606
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i608 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i609 = data
  i608.name = i609[0]
  i608.ascent = i609[1]
  i608.originalLineHeight = i609[2]
  i608.fontSize = i609[3]
  var i611 = i609[4]
  var i610 = []
  for(var i = 0; i < i611.length; i += 1) {
    i610.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i611[i + 0]) );
  }
  i608.characterInfo = i610
  request.r(i609[5], i609[6], 0, i608, 'texture')
  i608.originalFontSize = i609[7]
  return i608
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i614 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i615 = data
  i614.index = i615[0]
  i614.advance = i615[1]
  i614.bearing = i615[2]
  i614.glyphWidth = i615[3]
  i614.glyphHeight = i615[4]
  i614.minX = i615[5]
  i614.maxX = i615[6]
  i614.minY = i615[7]
  i614.maxY = i615[8]
  i614.uvBottomLeftX = i615[9]
  i614.uvBottomLeftY = i615[10]
  i614.uvBottomRightX = i615[11]
  i614.uvBottomRightY = i615[12]
  i614.uvTopLeftX = i615[13]
  i614.uvTopLeftY = i615[14]
  i614.uvTopRightX = i615[15]
  i614.uvTopRightY = i615[16]
  return i614
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i616 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i617 = data
  i616.name = i617[0]
  i616.bytes64 = i617[1]
  i616.data = i617[2]
  return i616
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i618 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i619 = data
  i618.normalStyle = i619[0]
  i618.normalSpacingOffset = i619[1]
  i618.boldStyle = i619[2]
  i618.boldSpacing = i619[3]
  i618.italicStyle = i619[4]
  i618.tabSize = i619[5]
  request.r(i619[6], i619[7], 0, i618, 'atlas')
  i618.m_SourceFontFileGUID = i619[8]
  i618.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i619[9], i618.m_CreationSettings)
  request.r(i619[10], i619[11], 0, i618, 'm_SourceFontFile')
  i618.m_SourceFontFilePath = i619[12]
  i618.m_AtlasPopulationMode = i619[13]
  i618.InternalDynamicOS = !!i619[14]
  var i621 = i619[15]
  var i620 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i621.length; i += 1) {
    i620.add(request.d('UnityEngine.TextCore.Glyph', i621[i + 0]));
  }
  i618.m_GlyphTable = i620
  var i623 = i619[16]
  var i622 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i623.length; i += 1) {
    i622.add(request.d('TMPro.TMP_Character', i623[i + 0]));
  }
  i618.m_CharacterTable = i622
  var i625 = i619[17]
  var i624 = []
  for(var i = 0; i < i625.length; i += 2) {
  request.r(i625[i + 0], i625[i + 1], 2, i624, '')
  }
  i618.m_AtlasTextures = i624
  i618.m_AtlasTextureIndex = i619[18]
  i618.m_IsMultiAtlasTexturesEnabled = !!i619[19]
  i618.m_GetFontFeatures = !!i619[20]
  i618.m_ClearDynamicDataOnBuild = !!i619[21]
  i618.m_AtlasWidth = i619[22]
  i618.m_AtlasHeight = i619[23]
  i618.m_AtlasPadding = i619[24]
  i618.m_AtlasRenderMode = i619[25]
  var i627 = i619[26]
  var i626 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i627.length; i += 1) {
    i626.add(request.d('UnityEngine.TextCore.GlyphRect', i627[i + 0]));
  }
  i618.m_UsedGlyphRects = i626
  var i629 = i619[27]
  var i628 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i629.length; i += 1) {
    i628.add(request.d('UnityEngine.TextCore.GlyphRect', i629[i + 0]));
  }
  i618.m_FreeGlyphRects = i628
  i618.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i619[28], i618.m_FontFeatureTable)
  i618.m_ShouldReimportFontFeatures = !!i619[29]
  var i631 = i619[30]
  var i630 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i631.length; i += 2) {
  request.r(i631[i + 0], i631[i + 1], 1, i630, '')
  }
  i618.m_FallbackFontAssetTable = i630
  var i633 = i619[31]
  var i632 = []
  for(var i = 0; i < i633.length; i += 1) {
    i632.push( request.d('TMPro.TMP_FontWeightPair', i633[i + 0]) );
  }
  i618.m_FontWeightTable = i632
  var i635 = i619[32]
  var i634 = []
  for(var i = 0; i < i635.length; i += 1) {
    i634.push( request.d('TMPro.TMP_FontWeightPair', i635[i + 0]) );
  }
  i618.fontWeights = i634
  i618.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i619[33], i618.m_fontInfo)
  var i637 = i619[34]
  var i636 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i637.length; i += 1) {
    i636.add(request.d('TMPro.TMP_Glyph', i637[i + 0]));
  }
  i618.m_glyphInfoList = i636
  i618.m_KerningTable = request.d('TMPro.KerningTable', i619[35], i618.m_KerningTable)
  var i639 = i619[36]
  var i638 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i639.length; i += 2) {
  request.r(i639[i + 0], i639[i + 1], 1, i638, '')
  }
  i618.fallbackFontAssets = i638
  i618.m_Version = i619[37]
  i618.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i619[38], i618.m_FaceInfo)
  request.r(i619[39], i619[40], 0, i618, 'm_Material')
  return i618
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i640 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i641 = data
  i640.sourceFontFileName = i641[0]
  i640.sourceFontFileGUID = i641[1]
  i640.faceIndex = i641[2]
  i640.pointSizeSamplingMode = i641[3]
  i640.pointSize = i641[4]
  i640.padding = i641[5]
  i640.paddingMode = i641[6]
  i640.packingMode = i641[7]
  i640.atlasWidth = i641[8]
  i640.atlasHeight = i641[9]
  i640.characterSetSelectionMode = i641[10]
  i640.characterSequence = i641[11]
  i640.referencedFontAssetGUID = i641[12]
  i640.referencedTextAssetGUID = i641[13]
  i640.fontStyle = i641[14]
  i640.fontStyleModifier = i641[15]
  i640.renderMode = i641[16]
  i640.includeFontFeatures = !!i641[17]
  return i640
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i644 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i645 = data
  i644.m_Index = i645[0]
  i644.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i645[1], i644.m_Metrics)
  i644.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i645[2], i644.m_GlyphRect)
  i644.m_Scale = i645[3]
  i644.m_AtlasIndex = i645[4]
  i644.m_ClassDefinitionType = i645[5]
  return i644
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i646 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i647 = data
  i646.m_Width = i647[0]
  i646.m_Height = i647[1]
  i646.m_HorizontalBearingX = i647[2]
  i646.m_HorizontalBearingY = i647[3]
  i646.m_HorizontalAdvance = i647[4]
  return i646
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i648 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i649 = data
  i648.m_X = i649[0]
  i648.m_Y = i649[1]
  i648.m_Width = i649[2]
  i648.m_Height = i649[3]
  return i648
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i652 = root || request.c( 'TMPro.TMP_Character' )
  var i653 = data
  i652.m_ElementType = i653[0]
  i652.m_Unicode = i653[1]
  i652.m_GlyphIndex = i653[2]
  i652.m_Scale = i653[3]
  return i652
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i658 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i659 = data
  var i661 = i659[0]
  var i660 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i661.length; i += 1) {
    i660.add(request.d('TMPro.MultipleSubstitutionRecord', i661[i + 0]));
  }
  i658.m_MultipleSubstitutionRecords = i660
  var i663 = i659[1]
  var i662 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i663.length; i += 1) {
    i662.add(request.d('TMPro.LigatureSubstitutionRecord', i663[i + 0]));
  }
  i658.m_LigatureSubstitutionRecords = i662
  var i665 = i659[2]
  var i664 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i665.length; i += 1) {
    i664.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i665[i + 0]));
  }
  i658.m_GlyphPairAdjustmentRecords = i664
  var i667 = i659[3]
  var i666 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i667.length; i += 1) {
    i666.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i667[i + 0]));
  }
  i658.m_MarkToBaseAdjustmentRecords = i666
  var i669 = i659[4]
  var i668 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i669.length; i += 1) {
    i668.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i669[i + 0]));
  }
  i658.m_MarkToMarkAdjustmentRecords = i668
  return i658
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i672 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i673 = data
  i672.m_TargetGlyphID = i673[0]
  i672.m_SubstituteGlyphIDs = i673[1]
  return i672
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i676 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i677 = data
  i676.m_ComponentGlyphIDs = i677[0]
  i676.m_LigatureGlyphID = i677[1]
  return i676
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i680 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i681 = data
  i680.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i681[0], i680.m_FirstAdjustmentRecord)
  i680.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i681[1], i680.m_SecondAdjustmentRecord)
  i680.m_FeatureLookupFlags = i681[2]
  return i680
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i684 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i685 = data
  i684.m_BaseGlyphID = i685[0]
  i684.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i685[1], i684.m_BaseGlyphAnchorPoint)
  i684.m_MarkGlyphID = i685[2]
  i684.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i685[3], i684.m_MarkPositionAdjustment)
  return i684
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i688 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i689 = data
  i688.m_BaseMarkGlyphID = i689[0]
  i688.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i689[1], i688.m_BaseMarkGlyphAnchorPoint)
  i688.m_CombiningMarkGlyphID = i689[2]
  i688.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i689[3], i688.m_CombiningMarkPositionAdjustment)
  return i688
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i694 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i695 = data
  request.r(i695[0], i695[1], 0, i694, 'regularTypeface')
  request.r(i695[2], i695[3], 0, i694, 'italicTypeface')
  return i694
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i696 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i697 = data
  i696.Name = i697[0]
  i696.PointSize = i697[1]
  i696.Scale = i697[2]
  i696.CharacterCount = i697[3]
  i696.LineHeight = i697[4]
  i696.Baseline = i697[5]
  i696.Ascender = i697[6]
  i696.CapHeight = i697[7]
  i696.Descender = i697[8]
  i696.CenterLine = i697[9]
  i696.SuperscriptOffset = i697[10]
  i696.SubscriptOffset = i697[11]
  i696.SubSize = i697[12]
  i696.Underline = i697[13]
  i696.UnderlineThickness = i697[14]
  i696.strikethrough = i697[15]
  i696.strikethroughThickness = i697[16]
  i696.TabWidth = i697[17]
  i696.Padding = i697[18]
  i696.AtlasWidth = i697[19]
  i696.AtlasHeight = i697[20]
  return i696
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i700 = root || request.c( 'TMPro.TMP_Glyph' )
  var i701 = data
  i700.id = i701[0]
  i700.x = i701[1]
  i700.y = i701[2]
  i700.width = i701[3]
  i700.height = i701[4]
  i700.xOffset = i701[5]
  i700.yOffset = i701[6]
  i700.xAdvance = i701[7]
  i700.scale = i701[8]
  return i700
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i702 = root || request.c( 'TMPro.KerningTable' )
  var i703 = data
  var i705 = i703[0]
  var i704 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i705.length; i += 1) {
    i704.add(request.d('TMPro.KerningPair', i705[i + 0]));
  }
  i702.kerningPairs = i704
  return i702
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i708 = root || request.c( 'TMPro.KerningPair' )
  var i709 = data
  i708.xOffset = i709[0]
  i708.m_FirstGlyph = i709[1]
  i708.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i709[2], i708.m_FirstGlyphAdjustments)
  i708.m_SecondGlyph = i709[3]
  i708.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i709[4], i708.m_SecondGlyphAdjustments)
  i708.m_IgnoreSpacingAdjustments = !!i709[5]
  return i708
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i710 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i711 = data
  i710.m_FaceIndex = i711[0]
  i710.m_FamilyName = i711[1]
  i710.m_StyleName = i711[2]
  i710.m_PointSize = i711[3]
  i710.m_Scale = i711[4]
  i710.m_UnitsPerEM = i711[5]
  i710.m_LineHeight = i711[6]
  i710.m_AscentLine = i711[7]
  i710.m_CapLine = i711[8]
  i710.m_MeanLine = i711[9]
  i710.m_Baseline = i711[10]
  i710.m_DescentLine = i711[11]
  i710.m_SuperscriptOffset = i711[12]
  i710.m_SuperscriptSize = i711[13]
  i710.m_SubscriptOffset = i711[14]
  i710.m_SubscriptSize = i711[15]
  i710.m_UnderlineOffset = i711[16]
  i710.m_UnderlineThickness = i711[17]
  i710.m_StrikethroughOffset = i711[18]
  i710.m_StrikethroughThickness = i711[19]
  i710.m_TabWidth = i711[20]
  return i710
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i712 = root || request.c( 'TMPro.TMP_Settings' )
  var i713 = data
  i712.assetVersion = i713[0]
  i712.m_TextWrappingMode = i713[1]
  i712.m_enableKerning = !!i713[2]
  var i715 = i713[3]
  var i714 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i715.length; i += 1) {
    i714.add(i715[i + 0]);
  }
  i712.m_ActiveFontFeatures = i714
  i712.m_enableExtraPadding = !!i713[4]
  i712.m_enableTintAllSprites = !!i713[5]
  i712.m_enableParseEscapeCharacters = !!i713[6]
  i712.m_EnableRaycastTarget = !!i713[7]
  i712.m_GetFontFeaturesAtRuntime = !!i713[8]
  i712.m_missingGlyphCharacter = i713[9]
  i712.m_ClearDynamicDataOnBuild = !!i713[10]
  i712.m_warningsDisabled = !!i713[11]
  request.r(i713[12], i713[13], 0, i712, 'm_defaultFontAsset')
  i712.m_defaultFontAssetPath = i713[14]
  i712.m_defaultFontSize = i713[15]
  i712.m_defaultAutoSizeMinRatio = i713[16]
  i712.m_defaultAutoSizeMaxRatio = i713[17]
  i712.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i713[18], i713[19] )
  i712.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i713[20], i713[21] )
  i712.m_autoSizeTextContainer = !!i713[22]
  i712.m_IsTextObjectScaleStatic = !!i713[23]
  var i717 = i713[24]
  var i716 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i717.length; i += 2) {
  request.r(i717[i + 0], i717[i + 1], 1, i716, '')
  }
  i712.m_fallbackFontAssets = i716
  i712.m_matchMaterialPreset = !!i713[25]
  i712.m_HideSubTextObjects = !!i713[26]
  request.r(i713[27], i713[28], 0, i712, 'm_defaultSpriteAsset')
  i712.m_defaultSpriteAssetPath = i713[29]
  i712.m_enableEmojiSupport = !!i713[30]
  i712.m_MissingCharacterSpriteUnicode = i713[31]
  var i719 = i713[32]
  var i718 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i719.length; i += 2) {
  request.r(i719[i + 0], i719[i + 1], 1, i718, '')
  }
  i712.m_EmojiFallbackTextAssets = i718
  i712.m_defaultColorGradientPresetsPath = i713[33]
  request.r(i713[34], i713[35], 0, i712, 'm_defaultStyleSheet')
  i712.m_StyleSheetsResourcePath = i713[36]
  request.r(i713[37], i713[38], 0, i712, 'm_leadingCharacters')
  request.r(i713[39], i713[40], 0, i712, 'm_followingCharacters')
  i712.m_UseModernHangulLineBreakingRules = !!i713[41]
  return i712
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i722 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i723 = data
  i722.m_GlyphIndex = i723[0]
  i722.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i723[1], i722.m_GlyphValueRecord)
  return i722
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i724 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i725 = data
  i724.m_XPlacement = i725[0]
  i724.m_YPlacement = i725[1]
  i724.m_XAdvance = i725[2]
  i724.m_YAdvance = i725[3]
  return i724
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i726 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i727 = data
  request.r(i727[0], i727[1], 0, i726, 'spriteSheet')
  var i729 = i727[2]
  var i728 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i729.length; i += 1) {
    i728.add(request.d('TMPro.TMP_Sprite', i729[i + 0]));
  }
  i726.spriteInfoList = i728
  var i731 = i727[3]
  var i730 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i731.length; i += 2) {
  request.r(i731[i + 0], i731[i + 1], 1, i730, '')
  }
  i726.fallbackSpriteAssets = i730
  var i733 = i727[4]
  var i732 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i733.length; i += 1) {
    i732.add(request.d('TMPro.TMP_SpriteCharacter', i733[i + 0]));
  }
  i726.m_SpriteCharacterTable = i732
  var i735 = i727[5]
  var i734 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i735.length; i += 1) {
    i734.add(request.d('TMPro.TMP_SpriteGlyph', i735[i + 0]));
  }
  i726.m_GlyphTable = i734
  i726.m_Version = i727[6]
  i726.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i727[7], i726.m_FaceInfo)
  request.r(i727[8], i727[9], 0, i726, 'm_Material')
  return i726
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i738 = root || request.c( 'TMPro.TMP_Sprite' )
  var i739 = data
  i738.name = i739[0]
  i738.hashCode = i739[1]
  i738.unicode = i739[2]
  i738.pivot = new pc.Vec2( i739[3], i739[4] )
  request.r(i739[5], i739[6], 0, i738, 'sprite')
  i738.id = i739[7]
  i738.x = i739[8]
  i738.y = i739[9]
  i738.width = i739[10]
  i738.height = i739[11]
  i738.xOffset = i739[12]
  i738.yOffset = i739[13]
  i738.xAdvance = i739[14]
  i738.scale = i739[15]
  return i738
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i744 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i745 = data
  i744.m_Name = i745[0]
  i744.m_ElementType = i745[1]
  i744.m_Unicode = i745[2]
  i744.m_GlyphIndex = i745[3]
  i744.m_Scale = i745[4]
  return i744
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i748 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i749 = data
  request.r(i749[0], i749[1], 0, i748, 'sprite')
  i748.m_Index = i749[2]
  i748.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i749[3], i748.m_Metrics)
  i748.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i749[4], i748.m_GlyphRect)
  i748.m_Scale = i749[5]
  i748.m_AtlasIndex = i749[6]
  i748.m_ClassDefinitionType = i749[7]
  return i748
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i750 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i751 = data
  var i753 = i751[0]
  var i752 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i753.length; i += 1) {
    i752.add(request.d('TMPro.TMP_Style', i753[i + 0]));
  }
  i750.m_StyleList = i752
  return i750
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i756 = root || request.c( 'TMPro.TMP_Style' )
  var i757 = data
  i756.m_Name = i757[0]
  i756.m_HashCode = i757[1]
  i756.m_OpeningDefinition = i757[2]
  i756.m_ClosingDefinition = i757[3]
  i756.m_OpeningTagArray = i757[4]
  i756.m_ClosingTagArray = i757[5]
  return i756
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i758 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i759 = data
  var i761 = i759[0]
  var i760 = []
  for(var i = 0; i < i761.length; i += 1) {
    i760.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i761[i + 0]) );
  }
  i758.files = i760
  i758.componentToPrefabIds = i759[1]
  return i758
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i764 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i765 = data
  i764.path = i765[0]
  request.r(i765[1], i765[2], 0, i764, 'unityObject')
  return i764
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i766 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i767 = data
  var i769 = i767[0]
  var i768 = []
  for(var i = 0; i < i769.length; i += 1) {
    i768.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i769[i + 0]) );
  }
  i766.scriptsExecutionOrder = i768
  var i771 = i767[1]
  var i770 = []
  for(var i = 0; i < i771.length; i += 1) {
    i770.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i771[i + 0]) );
  }
  i766.sortingLayers = i770
  var i773 = i767[2]
  var i772 = []
  for(var i = 0; i < i773.length; i += 1) {
    i772.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i773[i + 0]) );
  }
  i766.cullingLayers = i772
  i766.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i767[3], i766.timeSettings)
  i766.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i767[4], i766.physicsSettings)
  i766.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i767[5], i766.physics2DSettings)
  i766.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i767[6], i766.qualitySettings)
  i766.enableRealtimeShadows = !!i767[7]
  i766.enableAutoInstancing = !!i767[8]
  i766.enableStaticBatching = !!i767[9]
  i766.enableDynamicBatching = !!i767[10]
  i766.usePreservativeDynamicBatching = !!i767[11]
  i766.lightmapEncodingQuality = i767[12]
  i766.desiredColorSpace = i767[13]
  var i775 = i767[14]
  var i774 = []
  for(var i = 0; i < i775.length; i += 1) {
    i774.push( i775[i + 0] );
  }
  i766.allTags = i774
  return i766
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i778 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i779 = data
  i778.name = i779[0]
  i778.value = i779[1]
  return i778
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i782 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i783 = data
  i782.id = i783[0]
  i782.name = i783[1]
  i782.value = i783[2]
  return i782
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i786 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i787 = data
  i786.id = i787[0]
  i786.name = i787[1]
  return i786
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i788 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i789 = data
  i788.fixedDeltaTime = i789[0]
  i788.maximumDeltaTime = i789[1]
  i788.timeScale = i789[2]
  i788.maximumParticleTimestep = i789[3]
  return i788
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i790 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i791 = data
  i790.gravity = new pc.Vec3( i791[0], i791[1], i791[2] )
  i790.defaultSolverIterations = i791[3]
  i790.bounceThreshold = i791[4]
  i790.autoSyncTransforms = !!i791[5]
  i790.autoSimulation = !!i791[6]
  var i793 = i791[7]
  var i792 = []
  for(var i = 0; i < i793.length; i += 1) {
    i792.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i793[i + 0]) );
  }
  i790.collisionMatrix = i792
  return i790
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i796 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i797 = data
  i796.enabled = !!i797[0]
  i796.layerId = i797[1]
  i796.otherLayerId = i797[2]
  return i796
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i798 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i799 = data
  request.r(i799[0], i799[1], 0, i798, 'material')
  i798.gravity = new pc.Vec2( i799[2], i799[3] )
  i798.positionIterations = i799[4]
  i798.velocityIterations = i799[5]
  i798.velocityThreshold = i799[6]
  i798.maxLinearCorrection = i799[7]
  i798.maxAngularCorrection = i799[8]
  i798.maxTranslationSpeed = i799[9]
  i798.maxRotationSpeed = i799[10]
  i798.baumgarteScale = i799[11]
  i798.baumgarteTOIScale = i799[12]
  i798.timeToSleep = i799[13]
  i798.linearSleepTolerance = i799[14]
  i798.angularSleepTolerance = i799[15]
  i798.defaultContactOffset = i799[16]
  i798.autoSimulation = !!i799[17]
  i798.queriesHitTriggers = !!i799[18]
  i798.queriesStartInColliders = !!i799[19]
  i798.callbacksOnDisable = !!i799[20]
  i798.reuseCollisionCallbacks = !!i799[21]
  i798.autoSyncTransforms = !!i799[22]
  var i801 = i799[23]
  var i800 = []
  for(var i = 0; i < i801.length; i += 1) {
    i800.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i801[i + 0]) );
  }
  i798.collisionMatrix = i800
  return i798
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i804 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i805 = data
  i804.enabled = !!i805[0]
  i804.layerId = i805[1]
  i804.otherLayerId = i805[2]
  return i804
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i806 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i807 = data
  var i809 = i807[0]
  var i808 = []
  for(var i = 0; i < i809.length; i += 1) {
    i808.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i809[i + 0]) );
  }
  i806.qualityLevels = i808
  var i811 = i807[1]
  var i810 = []
  for(var i = 0; i < i811.length; i += 1) {
    i810.push( i811[i + 0] );
  }
  i806.names = i810
  i806.shadows = i807[2]
  i806.anisotropicFiltering = i807[3]
  i806.antiAliasing = i807[4]
  i806.lodBias = i807[5]
  i806.shadowCascades = i807[6]
  i806.shadowDistance = i807[7]
  i806.shadowmaskMode = i807[8]
  i806.shadowProjection = i807[9]
  i806.shadowResolution = i807[10]
  i806.softParticles = !!i807[11]
  i806.softVegetation = !!i807[12]
  i806.activeColorSpace = i807[13]
  i806.desiredColorSpace = i807[14]
  i806.masterTextureLimit = i807[15]
  i806.maxQueuedFrames = i807[16]
  i806.particleRaycastBudget = i807[17]
  i806.pixelLightCount = i807[18]
  i806.realtimeReflectionProbes = !!i807[19]
  i806.shadowCascade2Split = i807[20]
  i806.shadowCascade4Split = new pc.Vec3( i807[21], i807[22], i807[23] )
  i806.streamingMipmapsActive = !!i807[24]
  i806.vSyncCount = i807[25]
  i806.asyncUploadBufferSize = i807[26]
  i806.asyncUploadTimeSlice = i807[27]
  i806.billboardsFaceCameraPosition = !!i807[28]
  i806.shadowNearPlaneOffset = i807[29]
  i806.streamingMipmapsMemoryBudget = i807[30]
  i806.maximumLODLevel = i807[31]
  i806.streamingMipmapsAddAllCameras = !!i807[32]
  i806.streamingMipmapsMaxLevelReduction = i807[33]
  i806.streamingMipmapsRenderersPerFrame = i807[34]
  i806.resolutionScalingFixedDPIFactor = i807[35]
  i806.streamingMipmapsMaxFileIORequests = i807[36]
  i806.currentQualityLevel = i807[37]
  return i806
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i814 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i815 = data
  i814.m_XCoordinate = i815[0]
  i814.m_YCoordinate = i815[1]
  return i814
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i816 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i817 = data
  i816.m_XPositionAdjustment = i817[0]
  i816.m_YPositionAdjustment = i817[1]
  return i816
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i818 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i819 = data
  i818.xPlacement = i819[0]
  i818.yPlacement = i819[1]
  i818.xAdvance = i819[2]
  i818.yAdvance = i819[3]
  return i818
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"26":[27],"28":[27],"29":[27],"30":[27],"31":[27],"32":[27],"33":[34],"35":[2],"36":[37],"38":[37],"39":[37],"40":[37],"41":[37],"42":[37],"43":[44],"45":[44],"46":[44],"47":[44],"48":[44],"49":[44],"50":[44],"51":[44],"52":[44],"53":[44],"54":[44],"55":[44],"56":[44],"57":[2],"58":[59],"60":[61],"62":[61],"5":[4],"63":[2],"64":[4],"65":[10],"66":[67],"68":[2],"69":[70],"71":[72],"73":[5],"74":[4],"75":[59,4],"12":[4,8],"76":[4],"77":[8,4],"78":[59],"79":[8,4],"80":[4],"81":[82],"83":[82],"84":[82],"85":[4],"86":[4],"87":[5],"10":[8,4],"88":[4],"7":[5],"89":[4],"90":[4],"91":[4],"92":[4],"93":[4],"94":[4],"95":[4],"96":[4],"97":[4],"9":[8,4],"98":[4],"99":[4],"100":[4],"101":[4],"102":[8,4],"103":[4],"104":[72],"105":[72],"106":[72],"107":[72],"108":[2],"109":[2]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.CanvasScaler","UnityEngine.CanvasRenderer","UnityEngine.UI.RawImage","UnityEngine.UI.Image","UnityEngine.Sprite","TMPro.TextMeshProUGUI","TMPro.TMP_FontAsset","UnityEngine.Material","UnityEngine.MonoBehaviour","MelonAd.PulseScale","UnityEngine.AudioSource","UnityEngine.AudioClip","MelonAd.PressToAimPLA","UnityEngine.GameObject","TMPro.TMP_Settings","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.Font","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","MelonAd.CameraFit","MelonAd.BombModelGraphic","MelonAd.CtaOverlay","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","UnityEngine.InputSystem.UI.InputSystemUIInputModule","UnityEngine.EventSystems.EventSystem","UnityEngine.InputSystem.UI.TrackedDeviceRaycaster","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.GraphicRaycaster","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.Mask","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.Scrollbar","UnityEngine.UI.ScrollRect","UnityEngine.UI.Slider","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.60f1";

Deserializers.productName = "SRP_V05";

Deserializers.lunaInitializationTime = "10/12/2026 09:00:17";

Deserializers.lunaDaysRunning = "59.0";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_HuyNQ_OBP_V18_ThuLH";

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

Deserializers.runtimeAnalysisExcludedMethodsCount = "3757";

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

Deserializers.buildID = "beb30c50-ec2a-4ba9-999c-fb08594d701c";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","InputSystem","InputSystem","RunInitialUpdate"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","InputSystem","Plugins","InputForUI","InputSystemProvider","Bootstrap"],["UnityEngine","InputSystem","UI","InputSystemUIInputModule","ResetDefaultActions"],["UnityEngine","InputSystem","InputSystem","RunInitializeInPlayer"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

