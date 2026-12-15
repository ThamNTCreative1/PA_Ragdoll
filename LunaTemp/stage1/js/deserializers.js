var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i1392 = root || request.c( 'UnityEngine.JointSpring' )
  var i1393 = data
  i1392.spring = i1393[0]
  i1392.damper = i1393[1]
  i1392.targetPosition = i1393[2]
  return i1392
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i1394 = root || request.c( 'UnityEngine.JointMotor' )
  var i1395 = data
  i1394.m_TargetVelocity = i1395[0]
  i1394.m_Force = i1395[1]
  i1394.m_FreeSpin = i1395[2]
  return i1394
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i1396 = root || request.c( 'UnityEngine.JointLimits' )
  var i1397 = data
  i1396.m_Min = i1397[0]
  i1396.m_Max = i1397[1]
  i1396.m_Bounciness = i1397[2]
  i1396.m_BounceMinVelocity = i1397[3]
  i1396.m_ContactDistance = i1397[4]
  i1396.minBounce = i1397[5]
  i1396.maxBounce = i1397[6]
  return i1396
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i1398 = root || request.c( 'UnityEngine.JointDrive' )
  var i1399 = data
  i1398.m_PositionSpring = i1399[0]
  i1398.m_PositionDamper = i1399[1]
  i1398.m_MaximumForce = i1399[2]
  i1398.m_UseAcceleration = i1399[3]
  return i1398
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i1400 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i1401 = data
  i1400.m_Spring = i1401[0]
  i1400.m_Damper = i1401[1]
  return i1400
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i1402 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i1403 = data
  i1402.m_Limit = i1403[0]
  i1402.m_Bounciness = i1403[1]
  i1402.m_ContactDistance = i1403[2]
  return i1402
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i1404 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i1405 = data
  i1404.m_ExtremumSlip = i1405[0]
  i1404.m_ExtremumValue = i1405[1]
  i1404.m_AsymptoteSlip = i1405[2]
  i1404.m_AsymptoteValue = i1405[3]
  i1404.m_Stiffness = i1405[4]
  return i1404
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i1406 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i1407 = data
  i1406.m_LowerAngle = i1407[0]
  i1406.m_UpperAngle = i1407[1]
  return i1406
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i1408 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i1409 = data
  i1408.m_MotorSpeed = i1409[0]
  i1408.m_MaximumMotorTorque = i1409[1]
  return i1408
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i1410 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i1411 = data
  i1410.m_DampingRatio = i1411[0]
  i1410.m_Frequency = i1411[1]
  i1410.m_Angle = i1411[2]
  return i1410
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i1412 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i1413 = data
  i1412.m_LowerTranslation = i1413[0]
  i1412.m_UpperTranslation = i1413[1]
  return i1412
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i1414 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i1415 = data
  i1414.name = i1415[0]
  i1414.width = i1415[1]
  i1414.height = i1415[2]
  i1414.mipmapCount = i1415[3]
  i1414.anisoLevel = i1415[4]
  i1414.filterMode = i1415[5]
  i1414.hdr = !!i1415[6]
  i1414.format = i1415[7]
  i1414.wrapMode = i1415[8]
  i1414.alphaIsTransparency = !!i1415[9]
  i1414.alphaSource = i1415[10]
  i1414.graphicsFormat = i1415[11]
  i1414.sRGBTexture = !!i1415[12]
  i1414.desiredColorSpace = i1415[13]
  i1414.wrapU = i1415[14]
  i1414.wrapV = i1415[15]
  return i1414
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i1416 = root || new pc.UnityMaterial()
  var i1417 = data
  i1416.name = i1417[0]
  request.r(i1417[1], i1417[2], 0, i1416, 'shader')
  i1416.renderQueue = i1417[3]
  i1416.enableInstancing = !!i1417[4]
  var i1419 = i1417[5]
  var i1418 = []
  for(var i = 0; i < i1419.length; i += 1) {
    i1418.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i1419[i + 0]) );
  }
  i1416.floatParameters = i1418
  var i1421 = i1417[6]
  var i1420 = []
  for(var i = 0; i < i1421.length; i += 1) {
    i1420.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i1421[i + 0]) );
  }
  i1416.colorParameters = i1420
  var i1423 = i1417[7]
  var i1422 = []
  for(var i = 0; i < i1423.length; i += 1) {
    i1422.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i1423[i + 0]) );
  }
  i1416.vectorParameters = i1422
  var i1425 = i1417[8]
  var i1424 = []
  for(var i = 0; i < i1425.length; i += 1) {
    i1424.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i1425[i + 0]) );
  }
  i1416.textureParameters = i1424
  var i1427 = i1417[9]
  var i1426 = []
  for(var i = 0; i < i1427.length; i += 1) {
    i1426.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i1427[i + 0]) );
  }
  i1416.materialFlags = i1426
  return i1416
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i1430 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i1431 = data
  i1430.name = i1431[0]
  i1430.value = i1431[1]
  return i1430
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i1434 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i1435 = data
  i1434.name = i1435[0]
  i1434.value = new pc.Color(i1435[1], i1435[2], i1435[3], i1435[4])
  return i1434
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i1438 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i1439 = data
  i1438.name = i1439[0]
  i1438.value = new pc.Vec4( i1439[1], i1439[2], i1439[3], i1439[4] )
  return i1438
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i1442 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i1443 = data
  i1442.name = i1443[0]
  request.r(i1443[1], i1443[2], 0, i1442, 'value')
  return i1442
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i1446 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i1447 = data
  i1446.name = i1447[0]
  i1446.enabled = !!i1447[1]
  return i1446
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i1448 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i1449 = data
  i1448.name = i1449[0]
  i1448.index = i1449[1]
  i1448.startup = !!i1449[2]
  return i1448
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i1450 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i1451 = data
  i1450.aspect = i1451[0]
  i1450.orthographic = !!i1451[1]
  i1450.orthographicSize = i1451[2]
  i1450.backgroundColor = new pc.Color(i1451[3], i1451[4], i1451[5], i1451[6])
  i1450.nearClipPlane = i1451[7]
  i1450.farClipPlane = i1451[8]
  i1450.fieldOfView = i1451[9]
  i1450.depth = i1451[10]
  i1450.clearFlags = i1451[11]
  i1450.cullingMask = i1451[12]
  i1450.rect = i1451[13]
  request.r(i1451[14], i1451[15], 0, i1450, 'targetTexture')
  i1450.usePhysicalProperties = !!i1451[16]
  i1450.focalLength = i1451[17]
  i1450.sensorSize = new pc.Vec2( i1451[18], i1451[19] )
  i1450.lensShift = new pc.Vec2( i1451[20], i1451[21] )
  i1450.gateFit = i1451[22]
  i1450.commandBufferCount = i1451[23]
  i1450.cameraType = i1451[24]
  i1450.enabled = !!i1451[25]
  return i1450
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i1452 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i1453 = data
  i1452.name = i1453[0]
  i1452.tagId = i1453[1]
  i1452.enabled = !!i1453[2]
  i1452.isStatic = !!i1453[3]
  i1452.layer = i1453[4]
  return i1452
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i1454 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i1455 = data
  request.r(i1455[0], i1455[1], 0, i1454, 'm_FirstSelected')
  i1454.m_sendNavigationEvents = !!i1455[2]
  i1454.m_DragThreshold = i1455[3]
  return i1454
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i1456 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i1457 = data
  i1456.m_HorizontalAxis = i1457[0]
  i1456.m_VerticalAxis = i1457[1]
  i1456.m_SubmitButton = i1457[2]
  i1456.m_CancelButton = i1457[3]
  i1456.m_InputActionsPerSecond = i1457[4]
  i1456.m_RepeatDelay = i1457[5]
  i1456.m_ForceModuleActive = !!i1457[6]
  i1456.m_SendPointerHoverToParent = !!i1457[7]
  return i1456
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i1458 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i1459 = data
  i1458.pivot = new pc.Vec2( i1459[0], i1459[1] )
  i1458.anchorMin = new pc.Vec2( i1459[2], i1459[3] )
  i1458.anchorMax = new pc.Vec2( i1459[4], i1459[5] )
  i1458.sizeDelta = new pc.Vec2( i1459[6], i1459[7] )
  i1458.anchoredPosition3D = new pc.Vec3( i1459[8], i1459[9], i1459[10] )
  i1458.rotation = new pc.Quat(i1459[11], i1459[12], i1459[13], i1459[14])
  i1458.scale = new pc.Vec3( i1459[15], i1459[16], i1459[17] )
  return i1458
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i1460 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i1461 = data
  i1460.planeDistance = i1461[0]
  i1460.referencePixelsPerUnit = i1461[1]
  i1460.isFallbackOverlay = !!i1461[2]
  i1460.renderMode = i1461[3]
  i1460.renderOrder = i1461[4]
  i1460.sortingLayerName = i1461[5]
  i1460.sortingOrder = i1461[6]
  i1460.scaleFactor = i1461[7]
  request.r(i1461[8], i1461[9], 0, i1460, 'worldCamera')
  i1460.overrideSorting = !!i1461[10]
  i1460.pixelPerfect = !!i1461[11]
  i1460.targetDisplay = i1461[12]
  i1460.overridePixelPerfect = !!i1461[13]
  i1460.enabled = !!i1461[14]
  return i1460
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i1462 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i1463 = data
  i1462.m_UiScaleMode = i1463[0]
  i1462.m_ReferencePixelsPerUnit = i1463[1]
  i1462.m_ScaleFactor = i1463[2]
  i1462.m_ReferenceResolution = new pc.Vec2( i1463[3], i1463[4] )
  i1462.m_ScreenMatchMode = i1463[5]
  i1462.m_MatchWidthOrHeight = i1463[6]
  i1462.m_PhysicalUnit = i1463[7]
  i1462.m_FallbackScreenDPI = i1463[8]
  i1462.m_DefaultSpriteDPI = i1463[9]
  i1462.m_DynamicPixelsPerUnit = i1463[10]
  i1462.m_PresetInfoIsWorld = !!i1463[11]
  return i1462
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i1464 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i1465 = data
  i1464.m_IgnoreReversedGraphics = !!i1465[0]
  i1464.m_BlockingObjects = i1465[1]
  i1464.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i1465[2] )
  return i1464
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i1466 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i1467 = data
  i1466.cullTransparentMesh = !!i1467[0]
  return i1466
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i1468 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i1469 = data
  request.r(i1469[0], i1469[1], 0, i1468, 'm_Texture')
  i1468.m_UVRect = UnityEngine.Rect.MinMaxRect(i1469[2], i1469[3], i1469[4], i1469[5])
  request.r(i1469[6], i1469[7], 0, i1468, 'm_Material')
  i1468.m_Maskable = !!i1469[8]
  i1468.m_Color = new pc.Color(i1469[9], i1469[10], i1469[11], i1469[12])
  i1468.m_RaycastTarget = !!i1469[13]
  i1468.m_RaycastPadding = new pc.Vec4( i1469[14], i1469[15], i1469[16], i1469[17] )
  return i1468
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i1470 = root || request.c( 'UnityEngine.UI.Image' )
  var i1471 = data
  request.r(i1471[0], i1471[1], 0, i1470, 'm_Sprite')
  i1470.m_Type = i1471[2]
  i1470.m_PreserveAspect = !!i1471[3]
  i1470.m_FillCenter = !!i1471[4]
  i1470.m_FillMethod = i1471[5]
  i1470.m_FillAmount = i1471[6]
  i1470.m_FillClockwise = !!i1471[7]
  i1470.m_FillOrigin = i1471[8]
  i1470.m_UseSpriteMesh = !!i1471[9]
  i1470.m_PixelsPerUnitMultiplier = i1471[10]
  request.r(i1471[11], i1471[12], 0, i1470, 'm_Material')
  i1470.m_Maskable = !!i1471[13]
  i1470.m_Color = new pc.Color(i1471[14], i1471[15], i1471[16], i1471[17])
  i1470.m_RaycastTarget = !!i1471[18]
  i1470.m_RaycastPadding = new pc.Vec4( i1471[19], i1471[20], i1471[21], i1471[22] )
  return i1470
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i1472 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i1473 = data
  i1472.m_hasFontAssetChanged = !!i1473[0]
  request.r(i1473[1], i1473[2], 0, i1472, 'm_baseMaterial')
  i1472.m_maskOffset = new pc.Vec4( i1473[3], i1473[4], i1473[5], i1473[6] )
  i1472.m_text = i1473[7]
  i1472.m_isRightToLeft = !!i1473[8]
  request.r(i1473[9], i1473[10], 0, i1472, 'm_fontAsset')
  request.r(i1473[11], i1473[12], 0, i1472, 'm_sharedMaterial')
  var i1475 = i1473[13]
  var i1474 = []
  for(var i = 0; i < i1475.length; i += 2) {
  request.r(i1475[i + 0], i1475[i + 1], 2, i1474, '')
  }
  i1472.m_fontSharedMaterials = i1474
  request.r(i1473[14], i1473[15], 0, i1472, 'm_fontMaterial')
  var i1477 = i1473[16]
  var i1476 = []
  for(var i = 0; i < i1477.length; i += 2) {
  request.r(i1477[i + 0], i1477[i + 1], 2, i1476, '')
  }
  i1472.m_fontMaterials = i1476
  i1472.m_fontColor32 = UnityEngine.Color32.ConstructColor(i1473[17], i1473[18], i1473[19], i1473[20])
  i1472.m_fontColor = new pc.Color(i1473[21], i1473[22], i1473[23], i1473[24])
  i1472.m_enableVertexGradient = !!i1473[25]
  i1472.m_colorMode = i1473[26]
  i1472.m_fontColorGradient = request.d('TMPro.VertexGradient', i1473[27], i1472.m_fontColorGradient)
  request.r(i1473[28], i1473[29], 0, i1472, 'm_fontColorGradientPreset')
  request.r(i1473[30], i1473[31], 0, i1472, 'm_spriteAsset')
  i1472.m_tintAllSprites = !!i1473[32]
  request.r(i1473[33], i1473[34], 0, i1472, 'm_StyleSheet')
  i1472.m_TextStyleHashCode = i1473[35]
  i1472.m_overrideHtmlColors = !!i1473[36]
  i1472.m_faceColor = UnityEngine.Color32.ConstructColor(i1473[37], i1473[38], i1473[39], i1473[40])
  i1472.m_fontSize = i1473[41]
  i1472.m_fontSizeBase = i1473[42]
  i1472.m_fontWeight = i1473[43]
  i1472.m_enableAutoSizing = !!i1473[44]
  i1472.m_fontSizeMin = i1473[45]
  i1472.m_fontSizeMax = i1473[46]
  i1472.m_fontStyle = i1473[47]
  i1472.m_HorizontalAlignment = i1473[48]
  i1472.m_VerticalAlignment = i1473[49]
  i1472.m_textAlignment = i1473[50]
  i1472.m_characterSpacing = i1473[51]
  i1472.m_wordSpacing = i1473[52]
  i1472.m_lineSpacing = i1473[53]
  i1472.m_lineSpacingMax = i1473[54]
  i1472.m_paragraphSpacing = i1473[55]
  i1472.m_charWidthMaxAdj = i1473[56]
  i1472.m_TextWrappingMode = i1473[57]
  i1472.m_wordWrappingRatios = i1473[58]
  i1472.m_overflowMode = i1473[59]
  request.r(i1473[60], i1473[61], 0, i1472, 'm_linkedTextComponent')
  request.r(i1473[62], i1473[63], 0, i1472, 'parentLinkedComponent')
  i1472.m_enableKerning = !!i1473[64]
  var i1479 = i1473[65]
  var i1478 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i1479.length; i += 1) {
    i1478.add(i1479[i + 0]);
  }
  i1472.m_ActiveFontFeatures = i1478
  i1472.m_enableExtraPadding = !!i1473[66]
  i1472.checkPaddingRequired = !!i1473[67]
  i1472.m_isRichText = !!i1473[68]
  i1472.m_parseCtrlCharacters = !!i1473[69]
  i1472.m_isOrthographic = !!i1473[70]
  i1472.m_isCullingEnabled = !!i1473[71]
  i1472.m_horizontalMapping = i1473[72]
  i1472.m_verticalMapping = i1473[73]
  i1472.m_uvLineOffset = i1473[74]
  i1472.m_geometrySortingOrder = i1473[75]
  i1472.m_IsTextObjectScaleStatic = !!i1473[76]
  i1472.m_VertexBufferAutoSizeReduction = !!i1473[77]
  i1472.m_useMaxVisibleDescender = !!i1473[78]
  i1472.m_pageToDisplay = i1473[79]
  i1472.m_margin = new pc.Vec4( i1473[80], i1473[81], i1473[82], i1473[83] )
  i1472.m_isUsingLegacyAnimationComponent = !!i1473[84]
  i1472.m_isVolumetricText = !!i1473[85]
  request.r(i1473[86], i1473[87], 0, i1472, 'm_Material')
  i1472.m_EmojiFallbackSupport = !!i1473[88]
  i1472.m_Maskable = !!i1473[89]
  i1472.m_Color = new pc.Color(i1473[90], i1473[91], i1473[92], i1473[93])
  i1472.m_RaycastTarget = !!i1473[94]
  i1472.m_RaycastPadding = new pc.Vec4( i1473[95], i1473[96], i1473[97], i1473[98] )
  return i1472
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i1482 = root || request.c( 'TMPro.VertexGradient' )
  var i1483 = data
  i1482.topLeft = new pc.Color(i1483[0], i1483[1], i1483[2], i1483[3])
  i1482.topRight = new pc.Color(i1483[4], i1483[5], i1483[6], i1483[7])
  i1482.bottomLeft = new pc.Color(i1483[8], i1483[9], i1483[10], i1483[11])
  i1482.bottomRight = new pc.Color(i1483[12], i1483[13], i1483[14], i1483[15])
  return i1482
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i1486 = root || request.c( 'UnityEngine.UI.Button' )
  var i1487 = data
  i1486.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i1487[0], i1486.m_OnClick)
  i1486.m_Navigation = request.d('UnityEngine.UI.Navigation', i1487[1], i1486.m_Navigation)
  i1486.m_Transition = i1487[2]
  i1486.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1487[3], i1486.m_Colors)
  i1486.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1487[4], i1486.m_SpriteState)
  i1486.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1487[5], i1486.m_AnimationTriggers)
  i1486.m_Interactable = !!i1487[6]
  request.r(i1487[7], i1487[8], 0, i1486, 'm_TargetGraphic')
  return i1486
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i1488 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i1489 = data
  i1488.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1489[0], i1488.m_PersistentCalls)
  return i1488
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i1490 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i1491 = data
  var i1493 = i1491[0]
  var i1492 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i1493.length; i += 1) {
    i1492.add(request.d('UnityEngine.Events.PersistentCall', i1493[i + 0]));
  }
  i1490.m_Calls = i1492
  return i1490
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i1496 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i1497 = data
  request.r(i1497[0], i1497[1], 0, i1496, 'm_Target')
  i1496.m_TargetAssemblyTypeName = i1497[2]
  i1496.m_MethodName = i1497[3]
  i1496.m_Mode = i1497[4]
  i1496.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i1497[5], i1496.m_Arguments)
  i1496.m_CallState = i1497[6]
  return i1496
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i1498 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i1499 = data
  i1498.m_Mode = i1499[0]
  i1498.m_WrapAround = !!i1499[1]
  request.r(i1499[2], i1499[3], 0, i1498, 'm_SelectOnUp')
  request.r(i1499[4], i1499[5], 0, i1498, 'm_SelectOnDown')
  request.r(i1499[6], i1499[7], 0, i1498, 'm_SelectOnLeft')
  request.r(i1499[8], i1499[9], 0, i1498, 'm_SelectOnRight')
  return i1498
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i1500 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i1501 = data
  i1500.m_NormalColor = new pc.Color(i1501[0], i1501[1], i1501[2], i1501[3])
  i1500.m_HighlightedColor = new pc.Color(i1501[4], i1501[5], i1501[6], i1501[7])
  i1500.m_PressedColor = new pc.Color(i1501[8], i1501[9], i1501[10], i1501[11])
  i1500.m_SelectedColor = new pc.Color(i1501[12], i1501[13], i1501[14], i1501[15])
  i1500.m_DisabledColor = new pc.Color(i1501[16], i1501[17], i1501[18], i1501[19])
  i1500.m_ColorMultiplier = i1501[20]
  i1500.m_FadeDuration = i1501[21]
  return i1500
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i1502 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i1503 = data
  request.r(i1503[0], i1503[1], 0, i1502, 'm_HighlightedSprite')
  request.r(i1503[2], i1503[3], 0, i1502, 'm_PressedSprite')
  request.r(i1503[4], i1503[5], 0, i1502, 'm_SelectedSprite')
  request.r(i1503[6], i1503[7], 0, i1502, 'm_DisabledSprite')
  return i1502
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i1504 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i1505 = data
  i1504.m_NormalTrigger = i1505[0]
  i1504.m_HighlightedTrigger = i1505[1]
  i1504.m_PressedTrigger = i1505[2]
  i1504.m_SelectedTrigger = i1505[3]
  i1504.m_DisabledTrigger = i1505[4]
  return i1504
}

Deserializers["EndcardLayout"] = function (request, data, root) {
  var i1506 = root || request.c( 'EndcardLayout' )
  var i1507 = data
  request.r(i1507[0], i1507[1], 0, i1506, 'logo')
  request.r(i1507[2], i1507[3], 0, i1506, 'title')
  request.r(i1507[4], i1507[5], 0, i1506, 'play')
  return i1506
}

Deserializers["MelonAd.PulseScale"] = function (request, data, root) {
  var i1508 = root || request.c( 'MelonAd.PulseScale' )
  var i1509 = data
  i1508.amount = i1509[0]
  i1508.speed = i1509[1]
  return i1508
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i1510 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i1511 = data
  request.r(i1511[0], i1511[1], 0, i1510, 'clip')
  request.r(i1511[2], i1511[3], 0, i1510, 'outputAudioMixerGroup')
  i1510.playOnAwake = !!i1511[4]
  i1510.loop = !!i1511[5]
  i1510.time = i1511[6]
  i1510.volume = i1511[7]
  i1510.pitch = i1511[8]
  i1510.enabled = !!i1511[9]
  return i1510
}

Deserializers["MelonAd.ExplosiveTapPLA"] = function (request, data, root) {
  var i1512 = root || request.c( 'MelonAd.ExplosiveTapPLA' )
  var i1513 = data
  request.r(i1513[0], i1513[1], 0, i1512, 'BGTexture')
  request.r(i1513[2], i1513[3], 0, i1512, 'BGM')
  i1512.EndTime = i1513[4]
  i1512.tapsWave1 = i1513[5]
  i1512.ctaDelay = i1513[6]
  i1512.Mode = i1513[7]
  i1512.hammerCaption = i1513[8]
  i1512.hammerSkin = i1513[9]
  request.r(i1513[10], i1513[11], 0, i1512, 'scaler')
  request.r(i1513[12], i1513[13], 0, i1512, 'background')
  request.r(i1513[14], i1513[15], 0, i1512, 'canvasRect')
  request.r(i1513[16], i1513[17], 0, i1512, 'stage')
  request.r(i1513[18], i1513[19], 0, i1512, 'floor')
  request.r(i1513[20], i1513[21], 0, i1512, 'decalRoot')
  request.r(i1513[22], i1513[23], 0, i1512, 'monsterRoot')
  request.r(i1513[24], i1513[25], 0, i1512, 'fxRoot')
  request.r(i1513[26], i1513[27], 0, i1512, 'safeRoot')
  request.r(i1513[28], i1513[29], 0, i1512, 'panel')
  var i1515 = i1513[30]
  var i1514 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.RectTransform')))
  for(var i = 0; i < i1515.length; i += 2) {
  request.r(i1515[i + 0], i1515[i + 1], 1, i1514, '')
  }
  i1512.slots = i1514
  var i1517 = i1513[31]
  var i1516 = new (System.Collections.Generic.List$1(Bridge.ns('MelonAd.BombModel')))
  for(var i = 0; i < i1517.length; i += 2) {
  request.r(i1517[i + 0], i1517[i + 1], 1, i1516, '')
  }
  i1512.bombModels = i1516
  var i1519 = i1513[32]
  var i1518 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Image')))
  for(var i = 0; i < i1519.length; i += 2) {
  request.r(i1519[i + 0], i1519[i + 1], 1, i1518, '')
  }
  i1512.slotIcons = i1518
  request.r(i1513[33], i1513[34], 0, i1512, 'selectFrame')
  request.r(i1513[35], i1513[36], 0, i1512, 'hintPill')
  request.r(i1513[37], i1513[38], 0, i1512, 'hintLabel')
  request.r(i1513[39], i1513[40], 0, i1512, 'hand')
  request.r(i1513[41], i1513[42], 0, i1512, 'handImage')
  request.r(i1513[43], i1513[44], 0, i1512, 'flash')
  request.r(i1513[45], i1513[46], 0, i1512, 'waveText')
  request.r(i1513[47], i1513[48], 0, i1512, 'endcard')
  request.r(i1513[49], i1513[50], 0, i1512, 'playButton')
  request.r(i1513[51], i1513[52], 0, i1512, 'endcardButton')
  request.r(i1513[53], i1513[54], 0, i1512, 'bgmSource')
  var i1521 = i1513[55]
  var i1520 = new (System.Collections.Generic.List$1(Bridge.ns('MelonAd.ExplosiveTapPLA+RigPart')))
  for(var i = 0; i < i1521.length; i += 1) {
    i1520.add(request.d('MelonAd.ExplosiveTapPLA+RigPart', i1521[i + 0]));
  }
  i1512.rigParts = i1520
  var i1523 = i1513[56]
  var i1522 = new (System.Collections.Generic.List$1(Bridge.ns('MelonAd.ExplosiveTapPLA+RigSkin')))
  for(var i = 0; i < i1523.length; i += 1) {
    i1522.add(request.d('MelonAd.ExplosiveTapPLA+RigSkin', i1523[i + 0]));
  }
  i1512.rigSkins = i1522
  var i1525 = i1513[57]
  var i1524 = new (System.Collections.Generic.List$1(Bridge.ns('System.Int32')))
  for(var i = 0; i < i1525.length; i += 1) {
    i1524.add(i1525[i + 0]);
  }
  i1512.waveSkins = i1524
  i1512.monstersPerWave = i1513[58]
  var i1527 = i1513[59]
  var i1526 = new (System.Collections.Generic.List$1(Bridge.ns('System.Single')))
  for(var i = 0; i < i1527.length; i += 1) {
    i1526.add(i1527[i + 0]);
  }
  i1512.laneX = i1526
  var i1529 = i1513[60]
  var i1528 = new (System.Collections.Generic.List$1(Bridge.ns('System.Single')))
  for(var i = 0; i < i1529.length; i += 1) {
    i1528.add(i1529[i + 0]);
  }
  i1512.laneXLandscape = i1528
  i1512.heightPortrait = i1513[61]
  i1512.heightLandscape = i1513[62]
  i1512.idleWobble = i1513[63]
  request.r(i1513[64], i1513[65], 0, i1512, 'circle')
  request.r(i1513[66], i1513[67], 0, i1512, 'square')
  var i1531 = i1513[68]
  var i1530 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.AudioSource')))
  for(var i = 0; i < i1531.length; i += 2) {
  request.r(i1531[i + 0], i1531[i + 1], 1, i1530, '')
  }
  i1512.sfxSources = i1530
  request.r(i1513[69], i1513[70], 0, i1512, 'selectSfx')
  request.r(i1513[71], i1513[72], 0, i1512, 'clickSfx')
  request.r(i1513[73], i1513[74], 0, i1512, 'boomSfx')
  request.r(i1513[75], i1513[76], 0, i1512, 'hurtSfx')
  i1512.bgmVolume = i1513[77]
  i1512.sfxVolume = i1513[78]
  i1512.hintDelay = i1513[79]
  i1512.idleRepeat = i1513[80]
  i1512.handStepTime = i1513[81]
  i1512.gravity = i1513[82]
  i1512.selectFrameOutset = i1513[83]
  i1512.nameHeight = i1513[84]
  return i1512
}

Deserializers["MelonAd.ExplosiveTapPLA+RigPart"] = function (request, data, root) {
  var i1540 = root || request.c( 'MelonAd.ExplosiveTapPLA+RigPart' )
  var i1541 = data
  i1540.skin = i1541[0]
  i1540.group = i1541[1]
  request.r(i1541[2], i1541[3], 0, i1540, 'sprite')
  i1540.pos = new pc.Vec2( i1541[4], i1541[5] )
  i1540.size = new pc.Vec2( i1541[6], i1541[7] )
  i1540.flip = !!i1541[8]
  i1540.order = i1541[9]
  return i1540
}

Deserializers["MelonAd.ExplosiveTapPLA+RigSkin"] = function (request, data, root) {
  var i1544 = root || request.c( 'MelonAd.ExplosiveTapPLA+RigSkin' )
  var i1545 = data
  i1544.hipY = i1545[0]
  i1544.neckY = i1545[1]
  i1544.shoulderY = i1545[2]
  i1544.top = i1545[3]
  i1544.width = i1545[4]
  return i1544
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i1552 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i1553 = data
  i1552.ambientIntensity = i1553[0]
  i1552.reflectionIntensity = i1553[1]
  i1552.ambientMode = i1553[2]
  i1552.ambientLight = new pc.Color(i1553[3], i1553[4], i1553[5], i1553[6])
  i1552.ambientSkyColor = new pc.Color(i1553[7], i1553[8], i1553[9], i1553[10])
  i1552.ambientGroundColor = new pc.Color(i1553[11], i1553[12], i1553[13], i1553[14])
  i1552.ambientEquatorColor = new pc.Color(i1553[15], i1553[16], i1553[17], i1553[18])
  i1552.fogColor = new pc.Color(i1553[19], i1553[20], i1553[21], i1553[22])
  i1552.fogEndDistance = i1553[23]
  i1552.fogStartDistance = i1553[24]
  i1552.fogDensity = i1553[25]
  i1552.fog = !!i1553[26]
  request.r(i1553[27], i1553[28], 0, i1552, 'skybox')
  i1552.fogMode = i1553[29]
  var i1555 = i1553[30]
  var i1554 = []
  for(var i = 0; i < i1555.length; i += 1) {
    i1554.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i1555[i + 0]) );
  }
  i1552.lightmaps = i1554
  i1552.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i1553[31], i1552.lightProbes)
  i1552.lightmapsMode = i1553[32]
  i1552.mixedBakeMode = i1553[33]
  i1552.environmentLightingMode = i1553[34]
  i1552.ambientProbe = new pc.SphericalHarmonicsL2(i1553[35])
  request.r(i1553[36], i1553[37], 0, i1552, 'customReflection')
  request.r(i1553[38], i1553[39], 0, i1552, 'defaultReflection')
  i1552.defaultReflectionMode = i1553[40]
  i1552.defaultReflectionResolution = i1553[41]
  i1552.sunLightObjectId = i1553[42]
  i1552.pixelLightCount = i1553[43]
  i1552.defaultReflectionHDR = !!i1553[44]
  i1552.hasLightDataAsset = !!i1553[45]
  i1552.hasManualGenerate = !!i1553[46]
  return i1552
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i1558 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i1559 = data
  request.r(i1559[0], i1559[1], 0, i1558, 'lightmapColor')
  request.r(i1559[2], i1559[3], 0, i1558, 'lightmapDirection')
  request.r(i1559[4], i1559[5], 0, i1558, 'shadowMask')
  return i1558
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i1560 = root || new UnityEngine.LightProbes()
  var i1561 = data
  return i1560
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i1568 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i1569 = data
  var i1571 = i1569[0]
  var i1570 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i1571.length; i += 1) {
    i1570.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i1571[i + 0]));
  }
  i1568.ShaderCompilationErrors = i1570
  i1568.name = i1569[1]
  i1568.guid = i1569[2]
  var i1573 = i1569[3]
  var i1572 = []
  for(var i = 0; i < i1573.length; i += 1) {
    i1572.push( i1573[i + 0] );
  }
  i1568.shaderDefinedKeywords = i1572
  var i1575 = i1569[4]
  var i1574 = []
  for(var i = 0; i < i1575.length; i += 1) {
    i1574.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i1575[i + 0]) );
  }
  i1568.passes = i1574
  var i1577 = i1569[5]
  var i1576 = []
  for(var i = 0; i < i1577.length; i += 1) {
    i1576.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i1577[i + 0]) );
  }
  i1568.usePasses = i1576
  var i1579 = i1569[6]
  var i1578 = []
  for(var i = 0; i < i1579.length; i += 1) {
    i1578.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i1579[i + 0]) );
  }
  i1568.defaultParameterValues = i1578
  request.r(i1569[7], i1569[8], 0, i1568, 'unityFallbackShader')
  i1568.readDepth = !!i1569[9]
  i1568.hasDepthOnlyPass = !!i1569[10]
  i1568.isCreatedByShaderGraph = !!i1569[11]
  i1568.disableBatching = !!i1569[12]
  i1568.compiled = !!i1569[13]
  return i1568
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i1582 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i1583 = data
  i1582.shaderName = i1583[0]
  i1582.errorMessage = i1583[1]
  return i1582
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i1588 = root || new pc.UnityShaderPass()
  var i1589 = data
  i1588.id = i1589[0]
  i1588.subShaderIndex = i1589[1]
  i1588.name = i1589[2]
  i1588.passType = i1589[3]
  i1588.grabPassTextureName = i1589[4]
  i1588.usePass = !!i1589[5]
  i1588.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1589[6], i1588.zTest)
  i1588.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1589[7], i1588.zWrite)
  i1588.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1589[8], i1588.culling)
  i1588.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1589[9], i1588.blending)
  i1588.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1589[10], i1588.alphaBlending)
  i1588.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1589[11], i1588.colorWriteMask)
  i1588.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1589[12], i1588.offsetUnits)
  i1588.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1589[13], i1588.offsetFactor)
  i1588.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1589[14], i1588.stencilRef)
  i1588.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1589[15], i1588.stencilReadMask)
  i1588.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1589[16], i1588.stencilWriteMask)
  i1588.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1589[17], i1588.stencilOp)
  i1588.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1589[18], i1588.stencilOpFront)
  i1588.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1589[19], i1588.stencilOpBack)
  var i1591 = i1589[20]
  var i1590 = []
  for(var i = 0; i < i1591.length; i += 1) {
    i1590.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i1591[i + 0]) );
  }
  i1588.tags = i1590
  var i1593 = i1589[21]
  var i1592 = []
  for(var i = 0; i < i1593.length; i += 1) {
    i1592.push( i1593[i + 0] );
  }
  i1588.passDefinedKeywords = i1592
  var i1595 = i1589[22]
  var i1594 = []
  for(var i = 0; i < i1595.length; i += 1) {
    i1594.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i1595[i + 0]) );
  }
  i1588.passDefinedKeywordGroups = i1594
  var i1597 = i1589[23]
  var i1596 = []
  for(var i = 0; i < i1597.length; i += 1) {
    i1596.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1597[i + 0]) );
  }
  i1588.variants = i1596
  var i1599 = i1589[24]
  var i1598 = []
  for(var i = 0; i < i1599.length; i += 1) {
    i1598.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1599[i + 0]) );
  }
  i1588.excludedVariants = i1598
  i1588.hasDepthReader = !!i1589[25]
  return i1588
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i1600 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i1601 = data
  i1600.val = i1601[0]
  i1600.name = i1601[1]
  return i1600
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i1602 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i1603 = data
  i1602.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1603[0], i1602.src)
  i1602.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1603[1], i1602.dst)
  i1602.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1603[2], i1602.op)
  return i1602
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i1604 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i1605 = data
  i1604.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1605[0], i1604.pass)
  i1604.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1605[1], i1604.fail)
  i1604.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1605[2], i1604.zFail)
  i1604.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1605[3], i1604.comp)
  return i1604
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i1608 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i1609 = data
  i1608.name = i1609[0]
  i1608.value = i1609[1]
  return i1608
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i1612 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i1613 = data
  var i1615 = i1613[0]
  var i1614 = []
  for(var i = 0; i < i1615.length; i += 1) {
    i1614.push( i1615[i + 0] );
  }
  i1612.keywords = i1614
  i1612.hasDiscard = !!i1613[1]
  return i1612
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i1618 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i1619 = data
  i1618.passId = i1619[0]
  i1618.subShaderIndex = i1619[1]
  var i1621 = i1619[2]
  var i1620 = []
  for(var i = 0; i < i1621.length; i += 1) {
    i1620.push( i1621[i + 0] );
  }
  i1618.keywords = i1620
  i1618.vertexProgram = i1619[3]
  i1618.fragmentProgram = i1619[4]
  i1618.exportedForWebGl2 = !!i1619[5]
  i1618.readDepth = !!i1619[6]
  return i1618
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i1624 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i1625 = data
  request.r(i1625[0], i1625[1], 0, i1624, 'shader')
  i1624.pass = i1625[2]
  return i1624
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i1628 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i1629 = data
  i1628.name = i1629[0]
  i1628.type = i1629[1]
  i1628.value = new pc.Vec4( i1629[2], i1629[3], i1629[4], i1629[5] )
  i1628.textureValue = i1629[6]
  i1628.shaderPropertyFlag = i1629[7]
  return i1628
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i1630 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i1631 = data
  i1630.name = i1631[0]
  request.r(i1631[1], i1631[2], 0, i1630, 'texture')
  i1630.aabb = i1631[3]
  i1630.vertices = i1631[4]
  i1630.triangles = i1631[5]
  i1630.textureRect = UnityEngine.Rect.MinMaxRect(i1631[6], i1631[7], i1631[8], i1631[9])
  i1630.packedRect = UnityEngine.Rect.MinMaxRect(i1631[10], i1631[11], i1631[12], i1631[13])
  i1630.border = new pc.Vec4( i1631[14], i1631[15], i1631[16], i1631[17] )
  i1630.transparency = i1631[18]
  i1630.bounds = i1631[19]
  i1630.pixelsPerUnit = i1631[20]
  i1630.textureWidth = i1631[21]
  i1630.textureHeight = i1631[22]
  i1630.nativeSize = new pc.Vec2( i1631[23], i1631[24] )
  i1630.pivot = new pc.Vec2( i1631[25], i1631[26] )
  i1630.textureRectOffset = new pc.Vec2( i1631[27], i1631[28] )
  return i1630
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i1632 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i1633 = data
  i1632.name = i1633[0]
  return i1632
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i1634 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i1635 = data
  i1634.name = i1635[0]
  i1634.ascent = i1635[1]
  i1634.originalLineHeight = i1635[2]
  i1634.fontSize = i1635[3]
  var i1637 = i1635[4]
  var i1636 = []
  for(var i = 0; i < i1637.length; i += 1) {
    i1636.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i1637[i + 0]) );
  }
  i1634.characterInfo = i1636
  request.r(i1635[5], i1635[6], 0, i1634, 'texture')
  i1634.originalFontSize = i1635[7]
  return i1634
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i1640 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i1641 = data
  i1640.index = i1641[0]
  i1640.advance = i1641[1]
  i1640.bearing = i1641[2]
  i1640.glyphWidth = i1641[3]
  i1640.glyphHeight = i1641[4]
  i1640.minX = i1641[5]
  i1640.maxX = i1641[6]
  i1640.minY = i1641[7]
  i1640.maxY = i1641[8]
  i1640.uvBottomLeftX = i1641[9]
  i1640.uvBottomLeftY = i1641[10]
  i1640.uvBottomRightX = i1641[11]
  i1640.uvBottomRightY = i1641[12]
  i1640.uvTopLeftX = i1641[13]
  i1640.uvTopLeftY = i1641[14]
  i1640.uvTopRightX = i1641[15]
  i1640.uvTopRightY = i1641[16]
  return i1640
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i1642 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i1643 = data
  i1642.name = i1643[0]
  i1642.bytes64 = i1643[1]
  i1642.data = i1643[2]
  return i1642
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i1644 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i1645 = data
  i1644.normalStyle = i1645[0]
  i1644.normalSpacingOffset = i1645[1]
  i1644.boldStyle = i1645[2]
  i1644.boldSpacing = i1645[3]
  i1644.italicStyle = i1645[4]
  i1644.tabSize = i1645[5]
  request.r(i1645[6], i1645[7], 0, i1644, 'atlas')
  i1644.m_SourceFontFileGUID = i1645[8]
  i1644.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i1645[9], i1644.m_CreationSettings)
  request.r(i1645[10], i1645[11], 0, i1644, 'm_SourceFontFile')
  i1644.m_SourceFontFilePath = i1645[12]
  i1644.m_AtlasPopulationMode = i1645[13]
  i1644.InternalDynamicOS = !!i1645[14]
  var i1647 = i1645[15]
  var i1646 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i1647.length; i += 1) {
    i1646.add(request.d('UnityEngine.TextCore.Glyph', i1647[i + 0]));
  }
  i1644.m_GlyphTable = i1646
  var i1649 = i1645[16]
  var i1648 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i1649.length; i += 1) {
    i1648.add(request.d('TMPro.TMP_Character', i1649[i + 0]));
  }
  i1644.m_CharacterTable = i1648
  var i1651 = i1645[17]
  var i1650 = []
  for(var i = 0; i < i1651.length; i += 2) {
  request.r(i1651[i + 0], i1651[i + 1], 2, i1650, '')
  }
  i1644.m_AtlasTextures = i1650
  i1644.m_AtlasTextureIndex = i1645[18]
  i1644.m_IsMultiAtlasTexturesEnabled = !!i1645[19]
  i1644.m_GetFontFeatures = !!i1645[20]
  i1644.m_ClearDynamicDataOnBuild = !!i1645[21]
  i1644.m_AtlasWidth = i1645[22]
  i1644.m_AtlasHeight = i1645[23]
  i1644.m_AtlasPadding = i1645[24]
  i1644.m_AtlasRenderMode = i1645[25]
  var i1653 = i1645[26]
  var i1652 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1653.length; i += 1) {
    i1652.add(request.d('UnityEngine.TextCore.GlyphRect', i1653[i + 0]));
  }
  i1644.m_UsedGlyphRects = i1652
  var i1655 = i1645[27]
  var i1654 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1655.length; i += 1) {
    i1654.add(request.d('UnityEngine.TextCore.GlyphRect', i1655[i + 0]));
  }
  i1644.m_FreeGlyphRects = i1654
  i1644.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i1645[28], i1644.m_FontFeatureTable)
  i1644.m_ShouldReimportFontFeatures = !!i1645[29]
  var i1657 = i1645[30]
  var i1656 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1657.length; i += 2) {
  request.r(i1657[i + 0], i1657[i + 1], 1, i1656, '')
  }
  i1644.m_FallbackFontAssetTable = i1656
  var i1659 = i1645[31]
  var i1658 = []
  for(var i = 0; i < i1659.length; i += 1) {
    i1658.push( request.d('TMPro.TMP_FontWeightPair', i1659[i + 0]) );
  }
  i1644.m_FontWeightTable = i1658
  var i1661 = i1645[32]
  var i1660 = []
  for(var i = 0; i < i1661.length; i += 1) {
    i1660.push( request.d('TMPro.TMP_FontWeightPair', i1661[i + 0]) );
  }
  i1644.fontWeights = i1660
  i1644.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i1645[33], i1644.m_fontInfo)
  var i1663 = i1645[34]
  var i1662 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i1663.length; i += 1) {
    i1662.add(request.d('TMPro.TMP_Glyph', i1663[i + 0]));
  }
  i1644.m_glyphInfoList = i1662
  i1644.m_KerningTable = request.d('TMPro.KerningTable', i1645[35], i1644.m_KerningTable)
  var i1665 = i1645[36]
  var i1664 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1665.length; i += 2) {
  request.r(i1665[i + 0], i1665[i + 1], 1, i1664, '')
  }
  i1644.fallbackFontAssets = i1664
  i1644.m_Version = i1645[37]
  i1644.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1645[38], i1644.m_FaceInfo)
  request.r(i1645[39], i1645[40], 0, i1644, 'm_Material')
  return i1644
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i1666 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i1667 = data
  i1666.sourceFontFileName = i1667[0]
  i1666.sourceFontFileGUID = i1667[1]
  i1666.faceIndex = i1667[2]
  i1666.pointSizeSamplingMode = i1667[3]
  i1666.pointSize = i1667[4]
  i1666.padding = i1667[5]
  i1666.paddingMode = i1667[6]
  i1666.packingMode = i1667[7]
  i1666.atlasWidth = i1667[8]
  i1666.atlasHeight = i1667[9]
  i1666.characterSetSelectionMode = i1667[10]
  i1666.characterSequence = i1667[11]
  i1666.referencedFontAssetGUID = i1667[12]
  i1666.referencedTextAssetGUID = i1667[13]
  i1666.fontStyle = i1667[14]
  i1666.fontStyleModifier = i1667[15]
  i1666.renderMode = i1667[16]
  i1666.includeFontFeatures = !!i1667[17]
  return i1666
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i1670 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i1671 = data
  i1670.m_Index = i1671[0]
  i1670.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1671[1], i1670.m_Metrics)
  i1670.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1671[2], i1670.m_GlyphRect)
  i1670.m_Scale = i1671[3]
  i1670.m_AtlasIndex = i1671[4]
  i1670.m_ClassDefinitionType = i1671[5]
  return i1670
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i1672 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i1673 = data
  i1672.m_Width = i1673[0]
  i1672.m_Height = i1673[1]
  i1672.m_HorizontalBearingX = i1673[2]
  i1672.m_HorizontalBearingY = i1673[3]
  i1672.m_HorizontalAdvance = i1673[4]
  return i1672
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i1674 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i1675 = data
  i1674.m_X = i1675[0]
  i1674.m_Y = i1675[1]
  i1674.m_Width = i1675[2]
  i1674.m_Height = i1675[3]
  return i1674
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i1678 = root || request.c( 'TMPro.TMP_Character' )
  var i1679 = data
  i1678.m_ElementType = i1679[0]
  i1678.m_Unicode = i1679[1]
  i1678.m_GlyphIndex = i1679[2]
  i1678.m_Scale = i1679[3]
  return i1678
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i1684 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i1685 = data
  var i1687 = i1685[0]
  var i1686 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i1687.length; i += 1) {
    i1686.add(request.d('TMPro.MultipleSubstitutionRecord', i1687[i + 0]));
  }
  i1684.m_MultipleSubstitutionRecords = i1686
  var i1689 = i1685[1]
  var i1688 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i1689.length; i += 1) {
    i1688.add(request.d('TMPro.LigatureSubstitutionRecord', i1689[i + 0]));
  }
  i1684.m_LigatureSubstitutionRecords = i1688
  var i1691 = i1685[2]
  var i1690 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i1691.length; i += 1) {
    i1690.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i1691[i + 0]));
  }
  i1684.m_GlyphPairAdjustmentRecords = i1690
  var i1693 = i1685[3]
  var i1692 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i1693.length; i += 1) {
    i1692.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i1693[i + 0]));
  }
  i1684.m_MarkToBaseAdjustmentRecords = i1692
  var i1695 = i1685[4]
  var i1694 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i1695.length; i += 1) {
    i1694.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i1695[i + 0]));
  }
  i1684.m_MarkToMarkAdjustmentRecords = i1694
  return i1684
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i1698 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i1699 = data
  i1698.m_TargetGlyphID = i1699[0]
  i1698.m_SubstituteGlyphIDs = i1699[1]
  return i1698
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i1702 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i1703 = data
  i1702.m_ComponentGlyphIDs = i1703[0]
  i1702.m_LigatureGlyphID = i1703[1]
  return i1702
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i1706 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i1707 = data
  i1706.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1707[0], i1706.m_FirstAdjustmentRecord)
  i1706.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1707[1], i1706.m_SecondAdjustmentRecord)
  i1706.m_FeatureLookupFlags = i1707[2]
  return i1706
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i1710 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i1711 = data
  i1710.m_BaseGlyphID = i1711[0]
  i1710.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1711[1], i1710.m_BaseGlyphAnchorPoint)
  i1710.m_MarkGlyphID = i1711[2]
  i1710.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1711[3], i1710.m_MarkPositionAdjustment)
  return i1710
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i1714 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i1715 = data
  i1714.m_BaseMarkGlyphID = i1715[0]
  i1714.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1715[1], i1714.m_BaseMarkGlyphAnchorPoint)
  i1714.m_CombiningMarkGlyphID = i1715[2]
  i1714.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1715[3], i1714.m_CombiningMarkPositionAdjustment)
  return i1714
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i1720 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i1721 = data
  request.r(i1721[0], i1721[1], 0, i1720, 'regularTypeface')
  request.r(i1721[2], i1721[3], 0, i1720, 'italicTypeface')
  return i1720
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i1722 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i1723 = data
  i1722.Name = i1723[0]
  i1722.PointSize = i1723[1]
  i1722.Scale = i1723[2]
  i1722.CharacterCount = i1723[3]
  i1722.LineHeight = i1723[4]
  i1722.Baseline = i1723[5]
  i1722.Ascender = i1723[6]
  i1722.CapHeight = i1723[7]
  i1722.Descender = i1723[8]
  i1722.CenterLine = i1723[9]
  i1722.SuperscriptOffset = i1723[10]
  i1722.SubscriptOffset = i1723[11]
  i1722.SubSize = i1723[12]
  i1722.Underline = i1723[13]
  i1722.UnderlineThickness = i1723[14]
  i1722.strikethrough = i1723[15]
  i1722.strikethroughThickness = i1723[16]
  i1722.TabWidth = i1723[17]
  i1722.Padding = i1723[18]
  i1722.AtlasWidth = i1723[19]
  i1722.AtlasHeight = i1723[20]
  return i1722
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i1726 = root || request.c( 'TMPro.TMP_Glyph' )
  var i1727 = data
  i1726.id = i1727[0]
  i1726.x = i1727[1]
  i1726.y = i1727[2]
  i1726.width = i1727[3]
  i1726.height = i1727[4]
  i1726.xOffset = i1727[5]
  i1726.yOffset = i1727[6]
  i1726.xAdvance = i1727[7]
  i1726.scale = i1727[8]
  return i1726
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i1728 = root || request.c( 'TMPro.KerningTable' )
  var i1729 = data
  var i1731 = i1729[0]
  var i1730 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i1731.length; i += 1) {
    i1730.add(request.d('TMPro.KerningPair', i1731[i + 0]));
  }
  i1728.kerningPairs = i1730
  return i1728
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i1734 = root || request.c( 'TMPro.KerningPair' )
  var i1735 = data
  i1734.xOffset = i1735[0]
  i1734.m_FirstGlyph = i1735[1]
  i1734.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1735[2], i1734.m_FirstGlyphAdjustments)
  i1734.m_SecondGlyph = i1735[3]
  i1734.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1735[4], i1734.m_SecondGlyphAdjustments)
  i1734.m_IgnoreSpacingAdjustments = !!i1735[5]
  return i1734
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i1736 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i1737 = data
  i1736.m_FaceIndex = i1737[0]
  i1736.m_FamilyName = i1737[1]
  i1736.m_StyleName = i1737[2]
  i1736.m_PointSize = i1737[3]
  i1736.m_Scale = i1737[4]
  i1736.m_UnitsPerEM = i1737[5]
  i1736.m_LineHeight = i1737[6]
  i1736.m_AscentLine = i1737[7]
  i1736.m_CapLine = i1737[8]
  i1736.m_MeanLine = i1737[9]
  i1736.m_Baseline = i1737[10]
  i1736.m_DescentLine = i1737[11]
  i1736.m_SuperscriptOffset = i1737[12]
  i1736.m_SuperscriptSize = i1737[13]
  i1736.m_SubscriptOffset = i1737[14]
  i1736.m_SubscriptSize = i1737[15]
  i1736.m_UnderlineOffset = i1737[16]
  i1736.m_UnderlineThickness = i1737[17]
  i1736.m_StrikethroughOffset = i1737[18]
  i1736.m_StrikethroughThickness = i1737[19]
  i1736.m_TabWidth = i1737[20]
  return i1736
}

Deserializers["MelonAd.BombModel"] = function (request, data, root) {
  var i1738 = root || request.c( 'MelonAd.BombModel' )
  var i1739 = data
  var i1741 = i1739[0]
  var i1740 = []
  for(var i = 0; i < i1741.length; i += 1) {
    i1740.push( request.d('MelonAd.BombModel+Segment', i1741[i + 0]) );
  }
  i1738.segments = i1740
  return i1738
}

Deserializers["MelonAd.BombModel+Segment"] = function (request, data, root) {
  var i1744 = root || request.c( 'MelonAd.BombModel+Segment' )
  var i1745 = data
  i1744.center = new pc.Vec3( i1745[0], i1745[1], i1745[2] )
  i1744.size = new pc.Vec3( i1745[3], i1745[4], i1745[5] )
  i1744.sides = i1745[6]
  i1744.topRadius = i1745[7]
  i1744.color = new pc.Color(i1745[8], i1745[9], i1745[10], i1745[11])
  return i1744
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i1746 = root || request.c( 'TMPro.TMP_Settings' )
  var i1747 = data
  i1746.assetVersion = i1747[0]
  i1746.m_TextWrappingMode = i1747[1]
  i1746.m_enableKerning = !!i1747[2]
  var i1749 = i1747[3]
  var i1748 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i1749.length; i += 1) {
    i1748.add(i1749[i + 0]);
  }
  i1746.m_ActiveFontFeatures = i1748
  i1746.m_enableExtraPadding = !!i1747[4]
  i1746.m_enableTintAllSprites = !!i1747[5]
  i1746.m_enableParseEscapeCharacters = !!i1747[6]
  i1746.m_EnableRaycastTarget = !!i1747[7]
  i1746.m_GetFontFeaturesAtRuntime = !!i1747[8]
  i1746.m_missingGlyphCharacter = i1747[9]
  i1746.m_ClearDynamicDataOnBuild = !!i1747[10]
  i1746.m_warningsDisabled = !!i1747[11]
  request.r(i1747[12], i1747[13], 0, i1746, 'm_defaultFontAsset')
  i1746.m_defaultFontAssetPath = i1747[14]
  i1746.m_defaultFontSize = i1747[15]
  i1746.m_defaultAutoSizeMinRatio = i1747[16]
  i1746.m_defaultAutoSizeMaxRatio = i1747[17]
  i1746.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i1747[18], i1747[19] )
  i1746.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i1747[20], i1747[21] )
  i1746.m_autoSizeTextContainer = !!i1747[22]
  i1746.m_IsTextObjectScaleStatic = !!i1747[23]
  var i1751 = i1747[24]
  var i1750 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1751.length; i += 2) {
  request.r(i1751[i + 0], i1751[i + 1], 1, i1750, '')
  }
  i1746.m_fallbackFontAssets = i1750
  i1746.m_matchMaterialPreset = !!i1747[25]
  i1746.m_HideSubTextObjects = !!i1747[26]
  request.r(i1747[27], i1747[28], 0, i1746, 'm_defaultSpriteAsset')
  i1746.m_defaultSpriteAssetPath = i1747[29]
  i1746.m_enableEmojiSupport = !!i1747[30]
  i1746.m_MissingCharacterSpriteUnicode = i1747[31]
  var i1753 = i1747[32]
  var i1752 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i1753.length; i += 2) {
  request.r(i1753[i + 0], i1753[i + 1], 1, i1752, '')
  }
  i1746.m_EmojiFallbackTextAssets = i1752
  i1746.m_defaultColorGradientPresetsPath = i1747[33]
  request.r(i1747[34], i1747[35], 0, i1746, 'm_defaultStyleSheet')
  i1746.m_StyleSheetsResourcePath = i1747[36]
  request.r(i1747[37], i1747[38], 0, i1746, 'm_leadingCharacters')
  request.r(i1747[39], i1747[40], 0, i1746, 'm_followingCharacters')
  i1746.m_UseModernHangulLineBreakingRules = !!i1747[41]
  return i1746
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i1756 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i1757 = data
  i1756.m_GlyphIndex = i1757[0]
  i1756.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i1757[1], i1756.m_GlyphValueRecord)
  return i1756
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i1758 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i1759 = data
  i1758.m_XPlacement = i1759[0]
  i1758.m_YPlacement = i1759[1]
  i1758.m_XAdvance = i1759[2]
  i1758.m_YAdvance = i1759[3]
  return i1758
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i1760 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i1761 = data
  request.r(i1761[0], i1761[1], 0, i1760, 'spriteSheet')
  var i1763 = i1761[2]
  var i1762 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i1763.length; i += 1) {
    i1762.add(request.d('TMPro.TMP_Sprite', i1763[i + 0]));
  }
  i1760.spriteInfoList = i1762
  var i1765 = i1761[3]
  var i1764 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i1765.length; i += 2) {
  request.r(i1765[i + 0], i1765[i + 1], 1, i1764, '')
  }
  i1760.fallbackSpriteAssets = i1764
  var i1767 = i1761[4]
  var i1766 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i1767.length; i += 1) {
    i1766.add(request.d('TMPro.TMP_SpriteCharacter', i1767[i + 0]));
  }
  i1760.m_SpriteCharacterTable = i1766
  var i1769 = i1761[5]
  var i1768 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i1769.length; i += 1) {
    i1768.add(request.d('TMPro.TMP_SpriteGlyph', i1769[i + 0]));
  }
  i1760.m_GlyphTable = i1768
  i1760.m_Version = i1761[6]
  i1760.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1761[7], i1760.m_FaceInfo)
  request.r(i1761[8], i1761[9], 0, i1760, 'm_Material')
  return i1760
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i1772 = root || request.c( 'TMPro.TMP_Sprite' )
  var i1773 = data
  i1772.name = i1773[0]
  i1772.hashCode = i1773[1]
  i1772.unicode = i1773[2]
  i1772.pivot = new pc.Vec2( i1773[3], i1773[4] )
  request.r(i1773[5], i1773[6], 0, i1772, 'sprite')
  i1772.id = i1773[7]
  i1772.x = i1773[8]
  i1772.y = i1773[9]
  i1772.width = i1773[10]
  i1772.height = i1773[11]
  i1772.xOffset = i1773[12]
  i1772.yOffset = i1773[13]
  i1772.xAdvance = i1773[14]
  i1772.scale = i1773[15]
  return i1772
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i1778 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i1779 = data
  i1778.m_Name = i1779[0]
  i1778.m_ElementType = i1779[1]
  i1778.m_Unicode = i1779[2]
  i1778.m_GlyphIndex = i1779[3]
  i1778.m_Scale = i1779[4]
  return i1778
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i1782 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i1783 = data
  request.r(i1783[0], i1783[1], 0, i1782, 'sprite')
  i1782.m_Index = i1783[2]
  i1782.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1783[3], i1782.m_Metrics)
  i1782.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1783[4], i1782.m_GlyphRect)
  i1782.m_Scale = i1783[5]
  i1782.m_AtlasIndex = i1783[6]
  i1782.m_ClassDefinitionType = i1783[7]
  return i1782
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i1784 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i1785 = data
  var i1787 = i1785[0]
  var i1786 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i1787.length; i += 1) {
    i1786.add(request.d('TMPro.TMP_Style', i1787[i + 0]));
  }
  i1784.m_StyleList = i1786
  return i1784
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i1790 = root || request.c( 'TMPro.TMP_Style' )
  var i1791 = data
  i1790.m_Name = i1791[0]
  i1790.m_HashCode = i1791[1]
  i1790.m_OpeningDefinition = i1791[2]
  i1790.m_ClosingDefinition = i1791[3]
  i1790.m_OpeningTagArray = i1791[4]
  i1790.m_ClosingTagArray = i1791[5]
  return i1790
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1792 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1793 = data
  var i1795 = i1793[0]
  var i1794 = []
  for(var i = 0; i < i1795.length; i += 1) {
    i1794.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1795[i + 0]) );
  }
  i1792.files = i1794
  i1792.componentToPrefabIds = i1793[1]
  return i1792
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1798 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1799 = data
  i1798.path = i1799[0]
  request.r(i1799[1], i1799[2], 0, i1798, 'unityObject')
  return i1798
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1800 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1801 = data
  var i1803 = i1801[0]
  var i1802 = []
  for(var i = 0; i < i1803.length; i += 1) {
    i1802.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1803[i + 0]) );
  }
  i1800.scriptsExecutionOrder = i1802
  var i1805 = i1801[1]
  var i1804 = []
  for(var i = 0; i < i1805.length; i += 1) {
    i1804.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1805[i + 0]) );
  }
  i1800.sortingLayers = i1804
  var i1807 = i1801[2]
  var i1806 = []
  for(var i = 0; i < i1807.length; i += 1) {
    i1806.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1807[i + 0]) );
  }
  i1800.cullingLayers = i1806
  i1800.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1801[3], i1800.timeSettings)
  i1800.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1801[4], i1800.physicsSettings)
  i1800.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1801[5], i1800.physics2DSettings)
  i1800.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1801[6], i1800.qualitySettings)
  i1800.enableRealtimeShadows = !!i1801[7]
  i1800.enableAutoInstancing = !!i1801[8]
  i1800.enableStaticBatching = !!i1801[9]
  i1800.enableDynamicBatching = !!i1801[10]
  i1800.usePreservativeDynamicBatching = !!i1801[11]
  i1800.lightmapEncodingQuality = i1801[12]
  i1800.desiredColorSpace = i1801[13]
  var i1809 = i1801[14]
  var i1808 = []
  for(var i = 0; i < i1809.length; i += 1) {
    i1808.push( i1809[i + 0] );
  }
  i1800.allTags = i1808
  return i1800
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1812 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1813 = data
  i1812.name = i1813[0]
  i1812.value = i1813[1]
  return i1812
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1816 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1817 = data
  i1816.id = i1817[0]
  i1816.name = i1817[1]
  i1816.value = i1817[2]
  return i1816
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1820 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1821 = data
  i1820.id = i1821[0]
  i1820.name = i1821[1]
  return i1820
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1822 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1823 = data
  i1822.fixedDeltaTime = i1823[0]
  i1822.maximumDeltaTime = i1823[1]
  i1822.timeScale = i1823[2]
  i1822.maximumParticleTimestep = i1823[3]
  return i1822
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1824 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1825 = data
  i1824.gravity = new pc.Vec3( i1825[0], i1825[1], i1825[2] )
  i1824.defaultSolverIterations = i1825[3]
  i1824.bounceThreshold = i1825[4]
  i1824.autoSyncTransforms = !!i1825[5]
  i1824.autoSimulation = !!i1825[6]
  var i1827 = i1825[7]
  var i1826 = []
  for(var i = 0; i < i1827.length; i += 1) {
    i1826.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1827[i + 0]) );
  }
  i1824.collisionMatrix = i1826
  return i1824
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1830 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1831 = data
  i1830.enabled = !!i1831[0]
  i1830.layerId = i1831[1]
  i1830.otherLayerId = i1831[2]
  return i1830
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1832 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1833 = data
  request.r(i1833[0], i1833[1], 0, i1832, 'material')
  i1832.gravity = new pc.Vec2( i1833[2], i1833[3] )
  i1832.positionIterations = i1833[4]
  i1832.velocityIterations = i1833[5]
  i1832.velocityThreshold = i1833[6]
  i1832.maxLinearCorrection = i1833[7]
  i1832.maxAngularCorrection = i1833[8]
  i1832.maxTranslationSpeed = i1833[9]
  i1832.maxRotationSpeed = i1833[10]
  i1832.baumgarteScale = i1833[11]
  i1832.baumgarteTOIScale = i1833[12]
  i1832.timeToSleep = i1833[13]
  i1832.linearSleepTolerance = i1833[14]
  i1832.angularSleepTolerance = i1833[15]
  i1832.defaultContactOffset = i1833[16]
  i1832.autoSimulation = !!i1833[17]
  i1832.queriesHitTriggers = !!i1833[18]
  i1832.queriesStartInColliders = !!i1833[19]
  i1832.callbacksOnDisable = !!i1833[20]
  i1832.reuseCollisionCallbacks = !!i1833[21]
  i1832.autoSyncTransforms = !!i1833[22]
  var i1835 = i1833[23]
  var i1834 = []
  for(var i = 0; i < i1835.length; i += 1) {
    i1834.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1835[i + 0]) );
  }
  i1832.collisionMatrix = i1834
  return i1832
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1838 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1839 = data
  i1838.enabled = !!i1839[0]
  i1838.layerId = i1839[1]
  i1838.otherLayerId = i1839[2]
  return i1838
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1840 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1841 = data
  var i1843 = i1841[0]
  var i1842 = []
  for(var i = 0; i < i1843.length; i += 1) {
    i1842.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1843[i + 0]) );
  }
  i1840.qualityLevels = i1842
  var i1845 = i1841[1]
  var i1844 = []
  for(var i = 0; i < i1845.length; i += 1) {
    i1844.push( i1845[i + 0] );
  }
  i1840.names = i1844
  i1840.shadows = i1841[2]
  i1840.anisotropicFiltering = i1841[3]
  i1840.antiAliasing = i1841[4]
  i1840.lodBias = i1841[5]
  i1840.shadowCascades = i1841[6]
  i1840.shadowDistance = i1841[7]
  i1840.shadowmaskMode = i1841[8]
  i1840.shadowProjection = i1841[9]
  i1840.shadowResolution = i1841[10]
  i1840.softParticles = !!i1841[11]
  i1840.softVegetation = !!i1841[12]
  i1840.activeColorSpace = i1841[13]
  i1840.desiredColorSpace = i1841[14]
  i1840.masterTextureLimit = i1841[15]
  i1840.maxQueuedFrames = i1841[16]
  i1840.particleRaycastBudget = i1841[17]
  i1840.pixelLightCount = i1841[18]
  i1840.realtimeReflectionProbes = !!i1841[19]
  i1840.shadowCascade2Split = i1841[20]
  i1840.shadowCascade4Split = new pc.Vec3( i1841[21], i1841[22], i1841[23] )
  i1840.streamingMipmapsActive = !!i1841[24]
  i1840.vSyncCount = i1841[25]
  i1840.asyncUploadBufferSize = i1841[26]
  i1840.asyncUploadTimeSlice = i1841[27]
  i1840.billboardsFaceCameraPosition = !!i1841[28]
  i1840.shadowNearPlaneOffset = i1841[29]
  i1840.streamingMipmapsMemoryBudget = i1841[30]
  i1840.maximumLODLevel = i1841[31]
  i1840.streamingMipmapsAddAllCameras = !!i1841[32]
  i1840.streamingMipmapsMaxLevelReduction = i1841[33]
  i1840.streamingMipmapsRenderersPerFrame = i1841[34]
  i1840.resolutionScalingFixedDPIFactor = i1841[35]
  i1840.streamingMipmapsMaxFileIORequests = i1841[36]
  i1840.currentQualityLevel = i1841[37]
  return i1840
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i1848 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i1849 = data
  request.r(i1849[0], i1849[1], 0, i1848, 'm_ObjectArgument')
  i1848.m_ObjectArgumentAssemblyTypeName = i1849[2]
  i1848.m_IntArgument = i1849[3]
  i1848.m_FloatArgument = i1849[4]
  i1848.m_StringArgument = i1849[5]
  i1848.m_BoolArgument = !!i1849[6]
  return i1848
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i1850 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i1851 = data
  i1850.m_XCoordinate = i1851[0]
  i1850.m_YCoordinate = i1851[1]
  return i1850
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i1852 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i1853 = data
  i1852.m_XPositionAdjustment = i1853[0]
  i1852.m_YPositionAdjustment = i1853[1]
  return i1852
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i1854 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i1855 = data
  i1854.xPlacement = i1855[0]
  i1854.yPlacement = i1855[1]
  i1854.xAdvance = i1855[2]
  i1854.yAdvance = i1855[3]
  return i1854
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

Deserializers.runtimeAnalysisExcludedMethodsCount = "3736";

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

Deserializers.buildID = "5685acbd-1d6f-44bb-8ad1-6daa2708c893";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","InputSystem","InputSystem","RunInitialUpdate"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","InputSystem","Plugins","InputForUI","InputSystemProvider","Bootstrap"],["UnityEngine","InputSystem","UI","InputSystemUIInputModule","ResetDefaultActions"],["UnityEngine","InputSystem","InputSystem","RunInitializeInPlayer"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

