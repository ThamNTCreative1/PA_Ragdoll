var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i1308 = root || request.c( 'UnityEngine.JointSpring' )
  var i1309 = data
  i1308.spring = i1309[0]
  i1308.damper = i1309[1]
  i1308.targetPosition = i1309[2]
  return i1308
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i1310 = root || request.c( 'UnityEngine.JointMotor' )
  var i1311 = data
  i1310.m_TargetVelocity = i1311[0]
  i1310.m_Force = i1311[1]
  i1310.m_FreeSpin = i1311[2]
  return i1310
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i1312 = root || request.c( 'UnityEngine.JointLimits' )
  var i1313 = data
  i1312.m_Min = i1313[0]
  i1312.m_Max = i1313[1]
  i1312.m_Bounciness = i1313[2]
  i1312.m_BounceMinVelocity = i1313[3]
  i1312.m_ContactDistance = i1313[4]
  i1312.minBounce = i1313[5]
  i1312.maxBounce = i1313[6]
  return i1312
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i1314 = root || request.c( 'UnityEngine.JointDrive' )
  var i1315 = data
  i1314.m_PositionSpring = i1315[0]
  i1314.m_PositionDamper = i1315[1]
  i1314.m_MaximumForce = i1315[2]
  i1314.m_UseAcceleration = i1315[3]
  return i1314
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i1316 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i1317 = data
  i1316.m_Spring = i1317[0]
  i1316.m_Damper = i1317[1]
  return i1316
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i1318 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i1319 = data
  i1318.m_Limit = i1319[0]
  i1318.m_Bounciness = i1319[1]
  i1318.m_ContactDistance = i1319[2]
  return i1318
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i1320 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i1321 = data
  i1320.m_ExtremumSlip = i1321[0]
  i1320.m_ExtremumValue = i1321[1]
  i1320.m_AsymptoteSlip = i1321[2]
  i1320.m_AsymptoteValue = i1321[3]
  i1320.m_Stiffness = i1321[4]
  return i1320
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i1322 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i1323 = data
  i1322.m_LowerAngle = i1323[0]
  i1322.m_UpperAngle = i1323[1]
  return i1322
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i1324 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i1325 = data
  i1324.m_MotorSpeed = i1325[0]
  i1324.m_MaximumMotorTorque = i1325[1]
  return i1324
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i1326 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i1327 = data
  i1326.m_DampingRatio = i1327[0]
  i1326.m_Frequency = i1327[1]
  i1326.m_Angle = i1327[2]
  return i1326
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i1328 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i1329 = data
  i1328.m_LowerTranslation = i1329[0]
  i1328.m_UpperTranslation = i1329[1]
  return i1328
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i1330 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i1331 = data
  i1330.name = i1331[0]
  i1330.width = i1331[1]
  i1330.height = i1331[2]
  i1330.mipmapCount = i1331[3]
  i1330.anisoLevel = i1331[4]
  i1330.filterMode = i1331[5]
  i1330.hdr = !!i1331[6]
  i1330.format = i1331[7]
  i1330.wrapMode = i1331[8]
  i1330.alphaIsTransparency = !!i1331[9]
  i1330.alphaSource = i1331[10]
  i1330.graphicsFormat = i1331[11]
  i1330.sRGBTexture = !!i1331[12]
  i1330.desiredColorSpace = i1331[13]
  i1330.wrapU = i1331[14]
  i1330.wrapV = i1331[15]
  return i1330
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i1332 = root || new pc.UnityMaterial()
  var i1333 = data
  i1332.name = i1333[0]
  request.r(i1333[1], i1333[2], 0, i1332, 'shader')
  i1332.renderQueue = i1333[3]
  i1332.enableInstancing = !!i1333[4]
  var i1335 = i1333[5]
  var i1334 = []
  for(var i = 0; i < i1335.length; i += 1) {
    i1334.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i1335[i + 0]) );
  }
  i1332.floatParameters = i1334
  var i1337 = i1333[6]
  var i1336 = []
  for(var i = 0; i < i1337.length; i += 1) {
    i1336.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i1337[i + 0]) );
  }
  i1332.colorParameters = i1336
  var i1339 = i1333[7]
  var i1338 = []
  for(var i = 0; i < i1339.length; i += 1) {
    i1338.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i1339[i + 0]) );
  }
  i1332.vectorParameters = i1338
  var i1341 = i1333[8]
  var i1340 = []
  for(var i = 0; i < i1341.length; i += 1) {
    i1340.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i1341[i + 0]) );
  }
  i1332.textureParameters = i1340
  var i1343 = i1333[9]
  var i1342 = []
  for(var i = 0; i < i1343.length; i += 1) {
    i1342.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i1343[i + 0]) );
  }
  i1332.materialFlags = i1342
  return i1332
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i1346 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i1347 = data
  i1346.name = i1347[0]
  i1346.value = i1347[1]
  return i1346
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i1350 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i1351 = data
  i1350.name = i1351[0]
  i1350.value = new pc.Color(i1351[1], i1351[2], i1351[3], i1351[4])
  return i1350
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i1354 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i1355 = data
  i1354.name = i1355[0]
  i1354.value = new pc.Vec4( i1355[1], i1355[2], i1355[3], i1355[4] )
  return i1354
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i1358 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i1359 = data
  i1358.name = i1359[0]
  request.r(i1359[1], i1359[2], 0, i1358, 'value')
  return i1358
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i1362 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i1363 = data
  i1362.name = i1363[0]
  i1362.enabled = !!i1363[1]
  return i1362
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i1364 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i1365 = data
  i1364.name = i1365[0]
  i1364.index = i1365[1]
  i1364.startup = !!i1365[2]
  return i1364
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i1366 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i1367 = data
  i1366.aspect = i1367[0]
  i1366.orthographic = !!i1367[1]
  i1366.orthographicSize = i1367[2]
  i1366.backgroundColor = new pc.Color(i1367[3], i1367[4], i1367[5], i1367[6])
  i1366.nearClipPlane = i1367[7]
  i1366.farClipPlane = i1367[8]
  i1366.fieldOfView = i1367[9]
  i1366.depth = i1367[10]
  i1366.clearFlags = i1367[11]
  i1366.cullingMask = i1367[12]
  i1366.rect = i1367[13]
  request.r(i1367[14], i1367[15], 0, i1366, 'targetTexture')
  i1366.usePhysicalProperties = !!i1367[16]
  i1366.focalLength = i1367[17]
  i1366.sensorSize = new pc.Vec2( i1367[18], i1367[19] )
  i1366.lensShift = new pc.Vec2( i1367[20], i1367[21] )
  i1366.gateFit = i1367[22]
  i1366.commandBufferCount = i1367[23]
  i1366.cameraType = i1367[24]
  i1366.enabled = !!i1367[25]
  return i1366
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i1368 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i1369 = data
  i1368.name = i1369[0]
  i1368.tagId = i1369[1]
  i1368.enabled = !!i1369[2]
  i1368.isStatic = !!i1369[3]
  i1368.layer = i1369[4]
  return i1368
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i1370 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i1371 = data
  request.r(i1371[0], i1371[1], 0, i1370, 'm_FirstSelected')
  i1370.m_sendNavigationEvents = !!i1371[2]
  i1370.m_DragThreshold = i1371[3]
  return i1370
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i1372 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i1373 = data
  i1372.m_HorizontalAxis = i1373[0]
  i1372.m_VerticalAxis = i1373[1]
  i1372.m_SubmitButton = i1373[2]
  i1372.m_CancelButton = i1373[3]
  i1372.m_InputActionsPerSecond = i1373[4]
  i1372.m_RepeatDelay = i1373[5]
  i1372.m_ForceModuleActive = !!i1373[6]
  i1372.m_SendPointerHoverToParent = !!i1373[7]
  return i1372
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i1374 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i1375 = data
  i1374.pivot = new pc.Vec2( i1375[0], i1375[1] )
  i1374.anchorMin = new pc.Vec2( i1375[2], i1375[3] )
  i1374.anchorMax = new pc.Vec2( i1375[4], i1375[5] )
  i1374.sizeDelta = new pc.Vec2( i1375[6], i1375[7] )
  i1374.anchoredPosition3D = new pc.Vec3( i1375[8], i1375[9], i1375[10] )
  i1374.rotation = new pc.Quat(i1375[11], i1375[12], i1375[13], i1375[14])
  i1374.scale = new pc.Vec3( i1375[15], i1375[16], i1375[17] )
  return i1374
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i1376 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i1377 = data
  i1376.planeDistance = i1377[0]
  i1376.referencePixelsPerUnit = i1377[1]
  i1376.isFallbackOverlay = !!i1377[2]
  i1376.renderMode = i1377[3]
  i1376.renderOrder = i1377[4]
  i1376.sortingLayerName = i1377[5]
  i1376.sortingOrder = i1377[6]
  i1376.scaleFactor = i1377[7]
  request.r(i1377[8], i1377[9], 0, i1376, 'worldCamera')
  i1376.overrideSorting = !!i1377[10]
  i1376.pixelPerfect = !!i1377[11]
  i1376.targetDisplay = i1377[12]
  i1376.overridePixelPerfect = !!i1377[13]
  i1376.enabled = !!i1377[14]
  return i1376
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i1378 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i1379 = data
  i1378.m_UiScaleMode = i1379[0]
  i1378.m_ReferencePixelsPerUnit = i1379[1]
  i1378.m_ScaleFactor = i1379[2]
  i1378.m_ReferenceResolution = new pc.Vec2( i1379[3], i1379[4] )
  i1378.m_ScreenMatchMode = i1379[5]
  i1378.m_MatchWidthOrHeight = i1379[6]
  i1378.m_PhysicalUnit = i1379[7]
  i1378.m_FallbackScreenDPI = i1379[8]
  i1378.m_DefaultSpriteDPI = i1379[9]
  i1378.m_DynamicPixelsPerUnit = i1379[10]
  i1378.m_PresetInfoIsWorld = !!i1379[11]
  return i1378
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i1380 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i1381 = data
  i1380.m_IgnoreReversedGraphics = !!i1381[0]
  i1380.m_BlockingObjects = i1381[1]
  i1380.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i1381[2] )
  return i1380
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i1382 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i1383 = data
  i1382.cullTransparentMesh = !!i1383[0]
  return i1382
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i1384 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i1385 = data
  request.r(i1385[0], i1385[1], 0, i1384, 'm_Texture')
  i1384.m_UVRect = UnityEngine.Rect.MinMaxRect(i1385[2], i1385[3], i1385[4], i1385[5])
  request.r(i1385[6], i1385[7], 0, i1384, 'm_Material')
  i1384.m_Maskable = !!i1385[8]
  i1384.m_Color = new pc.Color(i1385[9], i1385[10], i1385[11], i1385[12])
  i1384.m_RaycastTarget = !!i1385[13]
  i1384.m_RaycastPadding = new pc.Vec4( i1385[14], i1385[15], i1385[16], i1385[17] )
  return i1384
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i1386 = root || request.c( 'UnityEngine.UI.Image' )
  var i1387 = data
  request.r(i1387[0], i1387[1], 0, i1386, 'm_Sprite')
  i1386.m_Type = i1387[2]
  i1386.m_PreserveAspect = !!i1387[3]
  i1386.m_FillCenter = !!i1387[4]
  i1386.m_FillMethod = i1387[5]
  i1386.m_FillAmount = i1387[6]
  i1386.m_FillClockwise = !!i1387[7]
  i1386.m_FillOrigin = i1387[8]
  i1386.m_UseSpriteMesh = !!i1387[9]
  i1386.m_PixelsPerUnitMultiplier = i1387[10]
  request.r(i1387[11], i1387[12], 0, i1386, 'm_Material')
  i1386.m_Maskable = !!i1387[13]
  i1386.m_Color = new pc.Color(i1387[14], i1387[15], i1387[16], i1387[17])
  i1386.m_RaycastTarget = !!i1387[18]
  i1386.m_RaycastPadding = new pc.Vec4( i1387[19], i1387[20], i1387[21], i1387[22] )
  return i1386
}

Deserializers["UnityEngine.UI.ScrollRect"] = function (request, data, root) {
  var i1388 = root || request.c( 'UnityEngine.UI.ScrollRect' )
  var i1389 = data
  request.r(i1389[0], i1389[1], 0, i1388, 'm_Content')
  i1388.m_Horizontal = !!i1389[2]
  i1388.m_Vertical = !!i1389[3]
  i1388.m_MovementType = i1389[4]
  i1388.m_Elasticity = i1389[5]
  i1388.m_Inertia = !!i1389[6]
  i1388.m_DecelerationRate = i1389[7]
  i1388.m_ScrollSensitivity = i1389[8]
  request.r(i1389[9], i1389[10], 0, i1388, 'm_Viewport')
  request.r(i1389[11], i1389[12], 0, i1388, 'm_HorizontalScrollbar')
  request.r(i1389[13], i1389[14], 0, i1388, 'm_VerticalScrollbar')
  i1388.m_HorizontalScrollbarVisibility = i1389[15]
  i1388.m_VerticalScrollbarVisibility = i1389[16]
  i1388.m_HorizontalScrollbarSpacing = i1389[17]
  i1388.m_VerticalScrollbarSpacing = i1389[18]
  i1388.m_OnValueChanged = request.d('UnityEngine.UI.ScrollRect+ScrollRectEvent', i1389[19], i1388.m_OnValueChanged)
  return i1388
}

Deserializers["UnityEngine.UI.ScrollRect+ScrollRectEvent"] = function (request, data, root) {
  var i1390 = root || request.c( 'UnityEngine.UI.ScrollRect+ScrollRectEvent' )
  var i1391 = data
  i1390.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1391[0], i1390.m_PersistentCalls)
  return i1390
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i1392 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i1393 = data
  var i1395 = i1393[0]
  var i1394 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i1395.length; i += 1) {
    i1394.add(request.d('UnityEngine.Events.PersistentCall', i1395[i + 0]));
  }
  i1392.m_Calls = i1394
  return i1392
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i1398 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i1399 = data
  request.r(i1399[0], i1399[1], 0, i1398, 'm_Target')
  i1398.m_TargetAssemblyTypeName = i1399[2]
  i1398.m_MethodName = i1399[3]
  i1398.m_Mode = i1399[4]
  i1398.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i1399[5], i1398.m_Arguments)
  i1398.m_CallState = i1399[6]
  return i1398
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i1400 = root || request.c( 'UnityEngine.UI.Button' )
  var i1401 = data
  i1400.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i1401[0], i1400.m_OnClick)
  i1400.m_Navigation = request.d('UnityEngine.UI.Navigation', i1401[1], i1400.m_Navigation)
  i1400.m_Transition = i1401[2]
  i1400.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1401[3], i1400.m_Colors)
  i1400.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1401[4], i1400.m_SpriteState)
  i1400.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1401[5], i1400.m_AnimationTriggers)
  i1400.m_Interactable = !!i1401[6]
  request.r(i1401[7], i1401[8], 0, i1400, 'm_TargetGraphic')
  return i1400
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i1402 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i1403 = data
  i1402.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1403[0], i1402.m_PersistentCalls)
  return i1402
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i1404 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i1405 = data
  i1404.m_Mode = i1405[0]
  i1404.m_WrapAround = !!i1405[1]
  request.r(i1405[2], i1405[3], 0, i1404, 'm_SelectOnUp')
  request.r(i1405[4], i1405[5], 0, i1404, 'm_SelectOnDown')
  request.r(i1405[6], i1405[7], 0, i1404, 'm_SelectOnLeft')
  request.r(i1405[8], i1405[9], 0, i1404, 'm_SelectOnRight')
  return i1404
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i1406 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i1407 = data
  i1406.m_NormalColor = new pc.Color(i1407[0], i1407[1], i1407[2], i1407[3])
  i1406.m_HighlightedColor = new pc.Color(i1407[4], i1407[5], i1407[6], i1407[7])
  i1406.m_PressedColor = new pc.Color(i1407[8], i1407[9], i1407[10], i1407[11])
  i1406.m_SelectedColor = new pc.Color(i1407[12], i1407[13], i1407[14], i1407[15])
  i1406.m_DisabledColor = new pc.Color(i1407[16], i1407[17], i1407[18], i1407[19])
  i1406.m_ColorMultiplier = i1407[20]
  i1406.m_FadeDuration = i1407[21]
  return i1406
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i1408 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i1409 = data
  request.r(i1409[0], i1409[1], 0, i1408, 'm_HighlightedSprite')
  request.r(i1409[2], i1409[3], 0, i1408, 'm_PressedSprite')
  request.r(i1409[4], i1409[5], 0, i1408, 'm_SelectedSprite')
  request.r(i1409[6], i1409[7], 0, i1408, 'm_DisabledSprite')
  return i1408
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i1410 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i1411 = data
  i1410.m_NormalTrigger = i1411[0]
  i1410.m_HighlightedTrigger = i1411[1]
  i1410.m_PressedTrigger = i1411[2]
  i1410.m_SelectedTrigger = i1411[3]
  i1410.m_DisabledTrigger = i1411[4]
  return i1410
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i1412 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i1413 = data
  i1412.m_hasFontAssetChanged = !!i1413[0]
  request.r(i1413[1], i1413[2], 0, i1412, 'm_baseMaterial')
  i1412.m_maskOffset = new pc.Vec4( i1413[3], i1413[4], i1413[5], i1413[6] )
  i1412.m_text = i1413[7]
  i1412.m_isRightToLeft = !!i1413[8]
  request.r(i1413[9], i1413[10], 0, i1412, 'm_fontAsset')
  request.r(i1413[11], i1413[12], 0, i1412, 'm_sharedMaterial')
  var i1415 = i1413[13]
  var i1414 = []
  for(var i = 0; i < i1415.length; i += 2) {
  request.r(i1415[i + 0], i1415[i + 1], 2, i1414, '')
  }
  i1412.m_fontSharedMaterials = i1414
  request.r(i1413[14], i1413[15], 0, i1412, 'm_fontMaterial')
  var i1417 = i1413[16]
  var i1416 = []
  for(var i = 0; i < i1417.length; i += 2) {
  request.r(i1417[i + 0], i1417[i + 1], 2, i1416, '')
  }
  i1412.m_fontMaterials = i1416
  i1412.m_fontColor32 = UnityEngine.Color32.ConstructColor(i1413[17], i1413[18], i1413[19], i1413[20])
  i1412.m_fontColor = new pc.Color(i1413[21], i1413[22], i1413[23], i1413[24])
  i1412.m_enableVertexGradient = !!i1413[25]
  i1412.m_colorMode = i1413[26]
  i1412.m_fontColorGradient = request.d('TMPro.VertexGradient', i1413[27], i1412.m_fontColorGradient)
  request.r(i1413[28], i1413[29], 0, i1412, 'm_fontColorGradientPreset')
  request.r(i1413[30], i1413[31], 0, i1412, 'm_spriteAsset')
  i1412.m_tintAllSprites = !!i1413[32]
  request.r(i1413[33], i1413[34], 0, i1412, 'm_StyleSheet')
  i1412.m_TextStyleHashCode = i1413[35]
  i1412.m_overrideHtmlColors = !!i1413[36]
  i1412.m_faceColor = UnityEngine.Color32.ConstructColor(i1413[37], i1413[38], i1413[39], i1413[40])
  i1412.m_fontSize = i1413[41]
  i1412.m_fontSizeBase = i1413[42]
  i1412.m_fontWeight = i1413[43]
  i1412.m_enableAutoSizing = !!i1413[44]
  i1412.m_fontSizeMin = i1413[45]
  i1412.m_fontSizeMax = i1413[46]
  i1412.m_fontStyle = i1413[47]
  i1412.m_HorizontalAlignment = i1413[48]
  i1412.m_VerticalAlignment = i1413[49]
  i1412.m_textAlignment = i1413[50]
  i1412.m_characterSpacing = i1413[51]
  i1412.m_wordSpacing = i1413[52]
  i1412.m_lineSpacing = i1413[53]
  i1412.m_lineSpacingMax = i1413[54]
  i1412.m_paragraphSpacing = i1413[55]
  i1412.m_charWidthMaxAdj = i1413[56]
  i1412.m_TextWrappingMode = i1413[57]
  i1412.m_wordWrappingRatios = i1413[58]
  i1412.m_overflowMode = i1413[59]
  request.r(i1413[60], i1413[61], 0, i1412, 'm_linkedTextComponent')
  request.r(i1413[62], i1413[63], 0, i1412, 'parentLinkedComponent')
  i1412.m_enableKerning = !!i1413[64]
  var i1419 = i1413[65]
  var i1418 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i1419.length; i += 1) {
    i1418.add(i1419[i + 0]);
  }
  i1412.m_ActiveFontFeatures = i1418
  i1412.m_enableExtraPadding = !!i1413[66]
  i1412.checkPaddingRequired = !!i1413[67]
  i1412.m_isRichText = !!i1413[68]
  i1412.m_parseCtrlCharacters = !!i1413[69]
  i1412.m_isOrthographic = !!i1413[70]
  i1412.m_isCullingEnabled = !!i1413[71]
  i1412.m_horizontalMapping = i1413[72]
  i1412.m_verticalMapping = i1413[73]
  i1412.m_uvLineOffset = i1413[74]
  i1412.m_geometrySortingOrder = i1413[75]
  i1412.m_IsTextObjectScaleStatic = !!i1413[76]
  i1412.m_VertexBufferAutoSizeReduction = !!i1413[77]
  i1412.m_useMaxVisibleDescender = !!i1413[78]
  i1412.m_pageToDisplay = i1413[79]
  i1412.m_margin = new pc.Vec4( i1413[80], i1413[81], i1413[82], i1413[83] )
  i1412.m_isUsingLegacyAnimationComponent = !!i1413[84]
  i1412.m_isVolumetricText = !!i1413[85]
  request.r(i1413[86], i1413[87], 0, i1412, 'm_Material')
  i1412.m_EmojiFallbackSupport = !!i1413[88]
  i1412.m_Maskable = !!i1413[89]
  i1412.m_Color = new pc.Color(i1413[90], i1413[91], i1413[92], i1413[93])
  i1412.m_RaycastTarget = !!i1413[94]
  i1412.m_RaycastPadding = new pc.Vec4( i1413[95], i1413[96], i1413[97], i1413[98] )
  return i1412
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i1422 = root || request.c( 'TMPro.VertexGradient' )
  var i1423 = data
  i1422.topLeft = new pc.Color(i1423[0], i1423[1], i1423[2], i1423[3])
  i1422.topRight = new pc.Color(i1423[4], i1423[5], i1423[6], i1423[7])
  i1422.bottomLeft = new pc.Color(i1423[8], i1423[9], i1423[10], i1423[11])
  i1422.bottomRight = new pc.Color(i1423[12], i1423[13], i1423[14], i1423[15])
  return i1422
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i1426 = root || request.c( 'UnityEngine.UI.Mask' )
  var i1427 = data
  i1426.m_ShowMaskGraphic = !!i1427[0]
  return i1426
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i1428 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i1429 = data
  i1428.m_Alpha = i1429[0]
  i1428.m_Interactable = !!i1429[1]
  i1428.m_BlocksRaycasts = !!i1429[2]
  i1428.m_IgnoreParentGroups = !!i1429[3]
  i1428.enabled = !!i1429[4]
  return i1428
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i1430 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i1431 = data
  request.r(i1431[0], i1431[1], 0, i1430, 'clip')
  request.r(i1431[2], i1431[3], 0, i1430, 'outputAudioMixerGroup')
  i1430.playOnAwake = !!i1431[4]
  i1430.loop = !!i1431[5]
  i1430.time = i1431[6]
  i1430.volume = i1431[7]
  i1430.pitch = i1431[8]
  i1430.enabled = !!i1431[9]
  return i1430
}

Deserializers["MelonAd.WeaponInventoryPLA"] = function (request, data, root) {
  var i1432 = root || request.c( 'MelonAd.WeaponInventoryPLA' )
  var i1433 = data
  request.r(i1433[0], i1433[1], 0, i1432, 'BGTexture')
  request.r(i1433[2], i1433[3], 0, i1432, 'BGM')
  i1432.EndTime = i1433[4]
  request.r(i1433[5], i1433[6], 0, i1432, 'scaler')
  request.r(i1433[7], i1433[8], 0, i1432, 'background')
  request.r(i1433[9], i1433[10], 0, i1432, 'inventoryPanel')
  request.r(i1433[11], i1433[12], 0, i1432, 'header')
  request.r(i1433[13], i1433[14], 0, i1432, 'scroll')
  request.r(i1433[15], i1433[16], 0, i1432, 'viewport')
  request.r(i1433[17], i1433[18], 0, i1432, 'content')
  var i1435 = i1433[19]
  var i1434 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.RectTransform')))
  for(var i = 0; i < i1435.length; i += 2) {
  request.r(i1435[i + 0], i1435[i + 1], 1, i1434, '')
  }
  i1432.slots = i1434
  request.r(i1433[20], i1433[21], 0, i1432, 'tabInventory')
  request.r(i1433[22], i1433[23], 0, i1432, 'tabLab')
  request.r(i1433[24], i1433[25], 0, i1432, 'tabInventoryBg')
  request.r(i1433[26], i1433[27], 0, i1432, 'tabLabBg')
  request.r(i1433[28], i1433[29], 0, i1432, 'tabInventoryLabel')
  request.r(i1433[30], i1433[31], 0, i1432, 'tabLabLabel')
  request.r(i1433[32], i1433[33], 0, i1432, 'tabOnSprite')
  request.r(i1433[34], i1433[35], 0, i1432, 'tabOffSprite')
  i1432.tabOnText = new pc.Color(i1433[36], i1433[37], i1433[38], i1433[39])
  i1432.tabOffText = new pc.Color(i1433[40], i1433[41], i1433[42], i1433[43])
  i1432.startOnLab = !!i1433[44]
  request.r(i1433[45], i1433[46], 0, i1432, 'selectFrame')
  i1432.selectFrameOutset = i1433[47]
  request.r(i1433[48], i1433[49], 0, i1432, 'labContent')
  var i1437 = i1433[50]
  var i1436 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.RectTransform')))
  for(var i = 0; i < i1437.length; i += 2) {
  request.r(i1437[i + 0], i1437[i + 1], 1, i1436, '')
  }
  i1432.labItems = i1436
  var i1439 = i1433[51]
  var i1438 = new (System.Collections.Generic.List$1(Bridge.ns('System.Boolean')))
  for(var i = 0; i < i1439.length; i += 1) {
    i1438.add(!!i1439[i + 0]);
  }
  i1432.labIsHeader = i1438
  i1432.sectionHeaderHeight = i1433[52]
  request.r(i1433[53], i1433[54], 0, i1432, 'ctaArea')
  request.r(i1433[55], i1433[56], 0, i1432, 'title')
  request.r(i1433[57], i1433[58], 0, i1432, 'startButton')
  request.r(i1433[59], i1433[60], 0, i1432, 'startLabel')
  request.r(i1433[61], i1433[62], 0, i1432, 'bgmSource')
  request.r(i1433[63], i1433[64], 0, i1432, 'endcard')
  request.r(i1433[65], i1433[66], 0, i1432, 'endcardLogo')
  request.r(i1433[67], i1433[68], 0, i1432, 'endcardTitle')
  request.r(i1433[69], i1433[70], 0, i1432, 'endcardButton')
  request.r(i1433[71], i1433[72], 0, i1432, 'endcardButtonLabel')
  request.r(i1433[73], i1433[74], 0, i1432, 'endcardGroup')
  request.r(i1433[75], i1433[76], 0, i1432, 'safeRoot')
  i1432.minTopPortrait = i1433[77]
  i1432.minBottomPortrait = i1433[78]
  i1432.minSideLandscape = i1433[79]
  i1432.minBottomLandscape = i1433[80]
  i1432.targetCell = i1433[81]
  i1432.targetCellLandscape = i1433[82]
  i1432.gap = i1433[83]
  i1432.pad = i1433[84]
  i1432.nameHeight = i1433[85]
  i1432.minColumns = i1433[86]
  i1432.maxColumns = i1433[87]
  request.r(i1433[88], i1433[89], 0, i1432, 'hand')
  request.r(i1433[90], i1433[91], 0, i1432, 'handImage')
  i1432.handSwipeUp = !!i1433[92]
  i1432.hintDelay = i1433[93]
  i1432.idleRepeat = i1433[94]
  i1432.loopPause = i1433[95]
  i1432.hintDistance = i1433[96]
  var i1441 = i1433[97]
  var i1440 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.AudioSource')))
  for(var i = 0; i < i1441.length; i += 2) {
  request.r(i1441[i + 0], i1441[i + 1], 1, i1440, '')
  }
  i1432.sfxSources = i1440
  request.r(i1433[98], i1433[99], 0, i1432, 'clickSfx')
  request.r(i1433[100], i1433[101], 0, i1432, 'selectSfx')
  i1432.bgmVolume = i1433[102]
  i1432.sfxVolume = i1433[103]
  return i1432
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i1448 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i1449 = data
  i1448.ambientIntensity = i1449[0]
  i1448.reflectionIntensity = i1449[1]
  i1448.ambientMode = i1449[2]
  i1448.ambientLight = new pc.Color(i1449[3], i1449[4], i1449[5], i1449[6])
  i1448.ambientSkyColor = new pc.Color(i1449[7], i1449[8], i1449[9], i1449[10])
  i1448.ambientGroundColor = new pc.Color(i1449[11], i1449[12], i1449[13], i1449[14])
  i1448.ambientEquatorColor = new pc.Color(i1449[15], i1449[16], i1449[17], i1449[18])
  i1448.fogColor = new pc.Color(i1449[19], i1449[20], i1449[21], i1449[22])
  i1448.fogEndDistance = i1449[23]
  i1448.fogStartDistance = i1449[24]
  i1448.fogDensity = i1449[25]
  i1448.fog = !!i1449[26]
  request.r(i1449[27], i1449[28], 0, i1448, 'skybox')
  i1448.fogMode = i1449[29]
  var i1451 = i1449[30]
  var i1450 = []
  for(var i = 0; i < i1451.length; i += 1) {
    i1450.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i1451[i + 0]) );
  }
  i1448.lightmaps = i1450
  i1448.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i1449[31], i1448.lightProbes)
  i1448.lightmapsMode = i1449[32]
  i1448.mixedBakeMode = i1449[33]
  i1448.environmentLightingMode = i1449[34]
  i1448.ambientProbe = new pc.SphericalHarmonicsL2(i1449[35])
  request.r(i1449[36], i1449[37], 0, i1448, 'customReflection')
  request.r(i1449[38], i1449[39], 0, i1448, 'defaultReflection')
  i1448.defaultReflectionMode = i1449[40]
  i1448.defaultReflectionResolution = i1449[41]
  i1448.sunLightObjectId = i1449[42]
  i1448.pixelLightCount = i1449[43]
  i1448.defaultReflectionHDR = !!i1449[44]
  i1448.hasLightDataAsset = !!i1449[45]
  i1448.hasManualGenerate = !!i1449[46]
  return i1448
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i1454 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i1455 = data
  request.r(i1455[0], i1455[1], 0, i1454, 'lightmapColor')
  request.r(i1455[2], i1455[3], 0, i1454, 'lightmapDirection')
  request.r(i1455[4], i1455[5], 0, i1454, 'shadowMask')
  return i1454
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i1456 = root || new UnityEngine.LightProbes()
  var i1457 = data
  return i1456
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i1464 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i1465 = data
  var i1467 = i1465[0]
  var i1466 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i1467.length; i += 1) {
    i1466.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i1467[i + 0]));
  }
  i1464.ShaderCompilationErrors = i1466
  i1464.name = i1465[1]
  i1464.guid = i1465[2]
  var i1469 = i1465[3]
  var i1468 = []
  for(var i = 0; i < i1469.length; i += 1) {
    i1468.push( i1469[i + 0] );
  }
  i1464.shaderDefinedKeywords = i1468
  var i1471 = i1465[4]
  var i1470 = []
  for(var i = 0; i < i1471.length; i += 1) {
    i1470.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i1471[i + 0]) );
  }
  i1464.passes = i1470
  var i1473 = i1465[5]
  var i1472 = []
  for(var i = 0; i < i1473.length; i += 1) {
    i1472.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i1473[i + 0]) );
  }
  i1464.usePasses = i1472
  var i1475 = i1465[6]
  var i1474 = []
  for(var i = 0; i < i1475.length; i += 1) {
    i1474.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i1475[i + 0]) );
  }
  i1464.defaultParameterValues = i1474
  request.r(i1465[7], i1465[8], 0, i1464, 'unityFallbackShader')
  i1464.readDepth = !!i1465[9]
  i1464.hasDepthOnlyPass = !!i1465[10]
  i1464.isCreatedByShaderGraph = !!i1465[11]
  i1464.disableBatching = !!i1465[12]
  i1464.compiled = !!i1465[13]
  return i1464
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i1478 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i1479 = data
  i1478.shaderName = i1479[0]
  i1478.errorMessage = i1479[1]
  return i1478
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i1484 = root || new pc.UnityShaderPass()
  var i1485 = data
  i1484.id = i1485[0]
  i1484.subShaderIndex = i1485[1]
  i1484.name = i1485[2]
  i1484.passType = i1485[3]
  i1484.grabPassTextureName = i1485[4]
  i1484.usePass = !!i1485[5]
  i1484.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1485[6], i1484.zTest)
  i1484.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1485[7], i1484.zWrite)
  i1484.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1485[8], i1484.culling)
  i1484.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1485[9], i1484.blending)
  i1484.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1485[10], i1484.alphaBlending)
  i1484.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1485[11], i1484.colorWriteMask)
  i1484.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1485[12], i1484.offsetUnits)
  i1484.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1485[13], i1484.offsetFactor)
  i1484.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1485[14], i1484.stencilRef)
  i1484.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1485[15], i1484.stencilReadMask)
  i1484.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1485[16], i1484.stencilWriteMask)
  i1484.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1485[17], i1484.stencilOp)
  i1484.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1485[18], i1484.stencilOpFront)
  i1484.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1485[19], i1484.stencilOpBack)
  var i1487 = i1485[20]
  var i1486 = []
  for(var i = 0; i < i1487.length; i += 1) {
    i1486.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i1487[i + 0]) );
  }
  i1484.tags = i1486
  var i1489 = i1485[21]
  var i1488 = []
  for(var i = 0; i < i1489.length; i += 1) {
    i1488.push( i1489[i + 0] );
  }
  i1484.passDefinedKeywords = i1488
  var i1491 = i1485[22]
  var i1490 = []
  for(var i = 0; i < i1491.length; i += 1) {
    i1490.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i1491[i + 0]) );
  }
  i1484.passDefinedKeywordGroups = i1490
  var i1493 = i1485[23]
  var i1492 = []
  for(var i = 0; i < i1493.length; i += 1) {
    i1492.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1493[i + 0]) );
  }
  i1484.variants = i1492
  var i1495 = i1485[24]
  var i1494 = []
  for(var i = 0; i < i1495.length; i += 1) {
    i1494.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1495[i + 0]) );
  }
  i1484.excludedVariants = i1494
  i1484.hasDepthReader = !!i1485[25]
  return i1484
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i1496 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i1497 = data
  i1496.val = i1497[0]
  i1496.name = i1497[1]
  return i1496
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i1498 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i1499 = data
  i1498.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1499[0], i1498.src)
  i1498.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1499[1], i1498.dst)
  i1498.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1499[2], i1498.op)
  return i1498
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i1500 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i1501 = data
  i1500.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1501[0], i1500.pass)
  i1500.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1501[1], i1500.fail)
  i1500.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1501[2], i1500.zFail)
  i1500.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1501[3], i1500.comp)
  return i1500
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i1504 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i1505 = data
  i1504.name = i1505[0]
  i1504.value = i1505[1]
  return i1504
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i1508 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i1509 = data
  var i1511 = i1509[0]
  var i1510 = []
  for(var i = 0; i < i1511.length; i += 1) {
    i1510.push( i1511[i + 0] );
  }
  i1508.keywords = i1510
  i1508.hasDiscard = !!i1509[1]
  return i1508
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i1514 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i1515 = data
  i1514.passId = i1515[0]
  i1514.subShaderIndex = i1515[1]
  var i1517 = i1515[2]
  var i1516 = []
  for(var i = 0; i < i1517.length; i += 1) {
    i1516.push( i1517[i + 0] );
  }
  i1514.keywords = i1516
  i1514.vertexProgram = i1515[3]
  i1514.fragmentProgram = i1515[4]
  i1514.exportedForWebGl2 = !!i1515[5]
  i1514.readDepth = !!i1515[6]
  return i1514
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i1520 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i1521 = data
  request.r(i1521[0], i1521[1], 0, i1520, 'shader')
  i1520.pass = i1521[2]
  return i1520
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i1524 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i1525 = data
  i1524.name = i1525[0]
  i1524.type = i1525[1]
  i1524.value = new pc.Vec4( i1525[2], i1525[3], i1525[4], i1525[5] )
  i1524.textureValue = i1525[6]
  i1524.shaderPropertyFlag = i1525[7]
  return i1524
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i1526 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i1527 = data
  i1526.name = i1527[0]
  request.r(i1527[1], i1527[2], 0, i1526, 'texture')
  i1526.aabb = i1527[3]
  i1526.vertices = i1527[4]
  i1526.triangles = i1527[5]
  i1526.textureRect = UnityEngine.Rect.MinMaxRect(i1527[6], i1527[7], i1527[8], i1527[9])
  i1526.packedRect = UnityEngine.Rect.MinMaxRect(i1527[10], i1527[11], i1527[12], i1527[13])
  i1526.border = new pc.Vec4( i1527[14], i1527[15], i1527[16], i1527[17] )
  i1526.transparency = i1527[18]
  i1526.bounds = i1527[19]
  i1526.pixelsPerUnit = i1527[20]
  i1526.textureWidth = i1527[21]
  i1526.textureHeight = i1527[22]
  i1526.nativeSize = new pc.Vec2( i1527[23], i1527[24] )
  i1526.pivot = new pc.Vec2( i1527[25], i1527[26] )
  i1526.textureRectOffset = new pc.Vec2( i1527[27], i1527[28] )
  return i1526
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i1528 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i1529 = data
  i1528.name = i1529[0]
  return i1528
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i1530 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i1531 = data
  i1530.name = i1531[0]
  i1530.ascent = i1531[1]
  i1530.originalLineHeight = i1531[2]
  i1530.fontSize = i1531[3]
  var i1533 = i1531[4]
  var i1532 = []
  for(var i = 0; i < i1533.length; i += 1) {
    i1532.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i1533[i + 0]) );
  }
  i1530.characterInfo = i1532
  request.r(i1531[5], i1531[6], 0, i1530, 'texture')
  i1530.originalFontSize = i1531[7]
  return i1530
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i1536 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i1537 = data
  i1536.index = i1537[0]
  i1536.advance = i1537[1]
  i1536.bearing = i1537[2]
  i1536.glyphWidth = i1537[3]
  i1536.glyphHeight = i1537[4]
  i1536.minX = i1537[5]
  i1536.maxX = i1537[6]
  i1536.minY = i1537[7]
  i1536.maxY = i1537[8]
  i1536.uvBottomLeftX = i1537[9]
  i1536.uvBottomLeftY = i1537[10]
  i1536.uvBottomRightX = i1537[11]
  i1536.uvBottomRightY = i1537[12]
  i1536.uvTopLeftX = i1537[13]
  i1536.uvTopLeftY = i1537[14]
  i1536.uvTopRightX = i1537[15]
  i1536.uvTopRightY = i1537[16]
  return i1536
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i1538 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i1539 = data
  i1538.name = i1539[0]
  i1538.bytes64 = i1539[1]
  i1538.data = i1539[2]
  return i1538
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i1540 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i1541 = data
  i1540.normalStyle = i1541[0]
  i1540.normalSpacingOffset = i1541[1]
  i1540.boldStyle = i1541[2]
  i1540.boldSpacing = i1541[3]
  i1540.italicStyle = i1541[4]
  i1540.tabSize = i1541[5]
  request.r(i1541[6], i1541[7], 0, i1540, 'atlas')
  i1540.m_SourceFontFileGUID = i1541[8]
  i1540.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i1541[9], i1540.m_CreationSettings)
  request.r(i1541[10], i1541[11], 0, i1540, 'm_SourceFontFile')
  i1540.m_SourceFontFilePath = i1541[12]
  i1540.m_AtlasPopulationMode = i1541[13]
  i1540.InternalDynamicOS = !!i1541[14]
  var i1543 = i1541[15]
  var i1542 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i1543.length; i += 1) {
    i1542.add(request.d('UnityEngine.TextCore.Glyph', i1543[i + 0]));
  }
  i1540.m_GlyphTable = i1542
  var i1545 = i1541[16]
  var i1544 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i1545.length; i += 1) {
    i1544.add(request.d('TMPro.TMP_Character', i1545[i + 0]));
  }
  i1540.m_CharacterTable = i1544
  var i1547 = i1541[17]
  var i1546 = []
  for(var i = 0; i < i1547.length; i += 2) {
  request.r(i1547[i + 0], i1547[i + 1], 2, i1546, '')
  }
  i1540.m_AtlasTextures = i1546
  i1540.m_AtlasTextureIndex = i1541[18]
  i1540.m_IsMultiAtlasTexturesEnabled = !!i1541[19]
  i1540.m_GetFontFeatures = !!i1541[20]
  i1540.m_ClearDynamicDataOnBuild = !!i1541[21]
  i1540.m_AtlasWidth = i1541[22]
  i1540.m_AtlasHeight = i1541[23]
  i1540.m_AtlasPadding = i1541[24]
  i1540.m_AtlasRenderMode = i1541[25]
  var i1549 = i1541[26]
  var i1548 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1549.length; i += 1) {
    i1548.add(request.d('UnityEngine.TextCore.GlyphRect', i1549[i + 0]));
  }
  i1540.m_UsedGlyphRects = i1548
  var i1551 = i1541[27]
  var i1550 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1551.length; i += 1) {
    i1550.add(request.d('UnityEngine.TextCore.GlyphRect', i1551[i + 0]));
  }
  i1540.m_FreeGlyphRects = i1550
  i1540.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i1541[28], i1540.m_FontFeatureTable)
  i1540.m_ShouldReimportFontFeatures = !!i1541[29]
  var i1553 = i1541[30]
  var i1552 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1553.length; i += 2) {
  request.r(i1553[i + 0], i1553[i + 1], 1, i1552, '')
  }
  i1540.m_FallbackFontAssetTable = i1552
  var i1555 = i1541[31]
  var i1554 = []
  for(var i = 0; i < i1555.length; i += 1) {
    i1554.push( request.d('TMPro.TMP_FontWeightPair', i1555[i + 0]) );
  }
  i1540.m_FontWeightTable = i1554
  var i1557 = i1541[32]
  var i1556 = []
  for(var i = 0; i < i1557.length; i += 1) {
    i1556.push( request.d('TMPro.TMP_FontWeightPair', i1557[i + 0]) );
  }
  i1540.fontWeights = i1556
  i1540.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i1541[33], i1540.m_fontInfo)
  var i1559 = i1541[34]
  var i1558 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i1559.length; i += 1) {
    i1558.add(request.d('TMPro.TMP_Glyph', i1559[i + 0]));
  }
  i1540.m_glyphInfoList = i1558
  i1540.m_KerningTable = request.d('TMPro.KerningTable', i1541[35], i1540.m_KerningTable)
  var i1561 = i1541[36]
  var i1560 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1561.length; i += 2) {
  request.r(i1561[i + 0], i1561[i + 1], 1, i1560, '')
  }
  i1540.fallbackFontAssets = i1560
  i1540.m_Version = i1541[37]
  i1540.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1541[38], i1540.m_FaceInfo)
  request.r(i1541[39], i1541[40], 0, i1540, 'm_Material')
  return i1540
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i1562 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i1563 = data
  i1562.sourceFontFileName = i1563[0]
  i1562.sourceFontFileGUID = i1563[1]
  i1562.faceIndex = i1563[2]
  i1562.pointSizeSamplingMode = i1563[3]
  i1562.pointSize = i1563[4]
  i1562.padding = i1563[5]
  i1562.paddingMode = i1563[6]
  i1562.packingMode = i1563[7]
  i1562.atlasWidth = i1563[8]
  i1562.atlasHeight = i1563[9]
  i1562.characterSetSelectionMode = i1563[10]
  i1562.characterSequence = i1563[11]
  i1562.referencedFontAssetGUID = i1563[12]
  i1562.referencedTextAssetGUID = i1563[13]
  i1562.fontStyle = i1563[14]
  i1562.fontStyleModifier = i1563[15]
  i1562.renderMode = i1563[16]
  i1562.includeFontFeatures = !!i1563[17]
  return i1562
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i1566 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i1567 = data
  i1566.m_Index = i1567[0]
  i1566.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1567[1], i1566.m_Metrics)
  i1566.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1567[2], i1566.m_GlyphRect)
  i1566.m_Scale = i1567[3]
  i1566.m_AtlasIndex = i1567[4]
  i1566.m_ClassDefinitionType = i1567[5]
  return i1566
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i1568 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i1569 = data
  i1568.m_Width = i1569[0]
  i1568.m_Height = i1569[1]
  i1568.m_HorizontalBearingX = i1569[2]
  i1568.m_HorizontalBearingY = i1569[3]
  i1568.m_HorizontalAdvance = i1569[4]
  return i1568
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i1570 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i1571 = data
  i1570.m_X = i1571[0]
  i1570.m_Y = i1571[1]
  i1570.m_Width = i1571[2]
  i1570.m_Height = i1571[3]
  return i1570
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i1574 = root || request.c( 'TMPro.TMP_Character' )
  var i1575 = data
  i1574.m_ElementType = i1575[0]
  i1574.m_Unicode = i1575[1]
  i1574.m_GlyphIndex = i1575[2]
  i1574.m_Scale = i1575[3]
  return i1574
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i1580 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i1581 = data
  var i1583 = i1581[0]
  var i1582 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i1583.length; i += 1) {
    i1582.add(request.d('TMPro.MultipleSubstitutionRecord', i1583[i + 0]));
  }
  i1580.m_MultipleSubstitutionRecords = i1582
  var i1585 = i1581[1]
  var i1584 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i1585.length; i += 1) {
    i1584.add(request.d('TMPro.LigatureSubstitutionRecord', i1585[i + 0]));
  }
  i1580.m_LigatureSubstitutionRecords = i1584
  var i1587 = i1581[2]
  var i1586 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i1587.length; i += 1) {
    i1586.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i1587[i + 0]));
  }
  i1580.m_GlyphPairAdjustmentRecords = i1586
  var i1589 = i1581[3]
  var i1588 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i1589.length; i += 1) {
    i1588.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i1589[i + 0]));
  }
  i1580.m_MarkToBaseAdjustmentRecords = i1588
  var i1591 = i1581[4]
  var i1590 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i1591.length; i += 1) {
    i1590.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i1591[i + 0]));
  }
  i1580.m_MarkToMarkAdjustmentRecords = i1590
  return i1580
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i1594 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i1595 = data
  i1594.m_TargetGlyphID = i1595[0]
  i1594.m_SubstituteGlyphIDs = i1595[1]
  return i1594
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i1598 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i1599 = data
  i1598.m_ComponentGlyphIDs = i1599[0]
  i1598.m_LigatureGlyphID = i1599[1]
  return i1598
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i1602 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i1603 = data
  i1602.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1603[0], i1602.m_FirstAdjustmentRecord)
  i1602.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1603[1], i1602.m_SecondAdjustmentRecord)
  i1602.m_FeatureLookupFlags = i1603[2]
  return i1602
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i1606 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i1607 = data
  i1606.m_BaseGlyphID = i1607[0]
  i1606.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1607[1], i1606.m_BaseGlyphAnchorPoint)
  i1606.m_MarkGlyphID = i1607[2]
  i1606.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1607[3], i1606.m_MarkPositionAdjustment)
  return i1606
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i1610 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i1611 = data
  i1610.m_BaseMarkGlyphID = i1611[0]
  i1610.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1611[1], i1610.m_BaseMarkGlyphAnchorPoint)
  i1610.m_CombiningMarkGlyphID = i1611[2]
  i1610.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1611[3], i1610.m_CombiningMarkPositionAdjustment)
  return i1610
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i1616 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i1617 = data
  request.r(i1617[0], i1617[1], 0, i1616, 'regularTypeface')
  request.r(i1617[2], i1617[3], 0, i1616, 'italicTypeface')
  return i1616
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i1618 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i1619 = data
  i1618.Name = i1619[0]
  i1618.PointSize = i1619[1]
  i1618.Scale = i1619[2]
  i1618.CharacterCount = i1619[3]
  i1618.LineHeight = i1619[4]
  i1618.Baseline = i1619[5]
  i1618.Ascender = i1619[6]
  i1618.CapHeight = i1619[7]
  i1618.Descender = i1619[8]
  i1618.CenterLine = i1619[9]
  i1618.SuperscriptOffset = i1619[10]
  i1618.SubscriptOffset = i1619[11]
  i1618.SubSize = i1619[12]
  i1618.Underline = i1619[13]
  i1618.UnderlineThickness = i1619[14]
  i1618.strikethrough = i1619[15]
  i1618.strikethroughThickness = i1619[16]
  i1618.TabWidth = i1619[17]
  i1618.Padding = i1619[18]
  i1618.AtlasWidth = i1619[19]
  i1618.AtlasHeight = i1619[20]
  return i1618
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i1622 = root || request.c( 'TMPro.TMP_Glyph' )
  var i1623 = data
  i1622.id = i1623[0]
  i1622.x = i1623[1]
  i1622.y = i1623[2]
  i1622.width = i1623[3]
  i1622.height = i1623[4]
  i1622.xOffset = i1623[5]
  i1622.yOffset = i1623[6]
  i1622.xAdvance = i1623[7]
  i1622.scale = i1623[8]
  return i1622
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i1624 = root || request.c( 'TMPro.KerningTable' )
  var i1625 = data
  var i1627 = i1625[0]
  var i1626 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i1627.length; i += 1) {
    i1626.add(request.d('TMPro.KerningPair', i1627[i + 0]));
  }
  i1624.kerningPairs = i1626
  return i1624
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i1630 = root || request.c( 'TMPro.KerningPair' )
  var i1631 = data
  i1630.xOffset = i1631[0]
  i1630.m_FirstGlyph = i1631[1]
  i1630.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1631[2], i1630.m_FirstGlyphAdjustments)
  i1630.m_SecondGlyph = i1631[3]
  i1630.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1631[4], i1630.m_SecondGlyphAdjustments)
  i1630.m_IgnoreSpacingAdjustments = !!i1631[5]
  return i1630
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i1632 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i1633 = data
  i1632.m_FaceIndex = i1633[0]
  i1632.m_FamilyName = i1633[1]
  i1632.m_StyleName = i1633[2]
  i1632.m_PointSize = i1633[3]
  i1632.m_Scale = i1633[4]
  i1632.m_UnitsPerEM = i1633[5]
  i1632.m_LineHeight = i1633[6]
  i1632.m_AscentLine = i1633[7]
  i1632.m_CapLine = i1633[8]
  i1632.m_MeanLine = i1633[9]
  i1632.m_Baseline = i1633[10]
  i1632.m_DescentLine = i1633[11]
  i1632.m_SuperscriptOffset = i1633[12]
  i1632.m_SuperscriptSize = i1633[13]
  i1632.m_SubscriptOffset = i1633[14]
  i1632.m_SubscriptSize = i1633[15]
  i1632.m_UnderlineOffset = i1633[16]
  i1632.m_UnderlineThickness = i1633[17]
  i1632.m_StrikethroughOffset = i1633[18]
  i1632.m_StrikethroughThickness = i1633[19]
  i1632.m_TabWidth = i1633[20]
  return i1632
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i1634 = root || request.c( 'TMPro.TMP_Settings' )
  var i1635 = data
  i1634.assetVersion = i1635[0]
  i1634.m_TextWrappingMode = i1635[1]
  i1634.m_enableKerning = !!i1635[2]
  var i1637 = i1635[3]
  var i1636 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i1637.length; i += 1) {
    i1636.add(i1637[i + 0]);
  }
  i1634.m_ActiveFontFeatures = i1636
  i1634.m_enableExtraPadding = !!i1635[4]
  i1634.m_enableTintAllSprites = !!i1635[5]
  i1634.m_enableParseEscapeCharacters = !!i1635[6]
  i1634.m_EnableRaycastTarget = !!i1635[7]
  i1634.m_GetFontFeaturesAtRuntime = !!i1635[8]
  i1634.m_missingGlyphCharacter = i1635[9]
  i1634.m_ClearDynamicDataOnBuild = !!i1635[10]
  i1634.m_warningsDisabled = !!i1635[11]
  request.r(i1635[12], i1635[13], 0, i1634, 'm_defaultFontAsset')
  i1634.m_defaultFontAssetPath = i1635[14]
  i1634.m_defaultFontSize = i1635[15]
  i1634.m_defaultAutoSizeMinRatio = i1635[16]
  i1634.m_defaultAutoSizeMaxRatio = i1635[17]
  i1634.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i1635[18], i1635[19] )
  i1634.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i1635[20], i1635[21] )
  i1634.m_autoSizeTextContainer = !!i1635[22]
  i1634.m_IsTextObjectScaleStatic = !!i1635[23]
  var i1639 = i1635[24]
  var i1638 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1639.length; i += 2) {
  request.r(i1639[i + 0], i1639[i + 1], 1, i1638, '')
  }
  i1634.m_fallbackFontAssets = i1638
  i1634.m_matchMaterialPreset = !!i1635[25]
  i1634.m_HideSubTextObjects = !!i1635[26]
  request.r(i1635[27], i1635[28], 0, i1634, 'm_defaultSpriteAsset')
  i1634.m_defaultSpriteAssetPath = i1635[29]
  i1634.m_enableEmojiSupport = !!i1635[30]
  i1634.m_MissingCharacterSpriteUnicode = i1635[31]
  var i1641 = i1635[32]
  var i1640 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i1641.length; i += 2) {
  request.r(i1641[i + 0], i1641[i + 1], 1, i1640, '')
  }
  i1634.m_EmojiFallbackTextAssets = i1640
  i1634.m_defaultColorGradientPresetsPath = i1635[33]
  request.r(i1635[34], i1635[35], 0, i1634, 'm_defaultStyleSheet')
  i1634.m_StyleSheetsResourcePath = i1635[36]
  request.r(i1635[37], i1635[38], 0, i1634, 'm_leadingCharacters')
  request.r(i1635[39], i1635[40], 0, i1634, 'm_followingCharacters')
  i1634.m_UseModernHangulLineBreakingRules = !!i1635[41]
  return i1634
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i1644 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i1645 = data
  i1644.m_GlyphIndex = i1645[0]
  i1644.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i1645[1], i1644.m_GlyphValueRecord)
  return i1644
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i1646 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i1647 = data
  i1646.m_XPlacement = i1647[0]
  i1646.m_YPlacement = i1647[1]
  i1646.m_XAdvance = i1647[2]
  i1646.m_YAdvance = i1647[3]
  return i1646
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i1648 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i1649 = data
  request.r(i1649[0], i1649[1], 0, i1648, 'spriteSheet')
  var i1651 = i1649[2]
  var i1650 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i1651.length; i += 1) {
    i1650.add(request.d('TMPro.TMP_Sprite', i1651[i + 0]));
  }
  i1648.spriteInfoList = i1650
  var i1653 = i1649[3]
  var i1652 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i1653.length; i += 2) {
  request.r(i1653[i + 0], i1653[i + 1], 1, i1652, '')
  }
  i1648.fallbackSpriteAssets = i1652
  var i1655 = i1649[4]
  var i1654 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i1655.length; i += 1) {
    i1654.add(request.d('TMPro.TMP_SpriteCharacter', i1655[i + 0]));
  }
  i1648.m_SpriteCharacterTable = i1654
  var i1657 = i1649[5]
  var i1656 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i1657.length; i += 1) {
    i1656.add(request.d('TMPro.TMP_SpriteGlyph', i1657[i + 0]));
  }
  i1648.m_GlyphTable = i1656
  i1648.m_Version = i1649[6]
  i1648.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1649[7], i1648.m_FaceInfo)
  request.r(i1649[8], i1649[9], 0, i1648, 'm_Material')
  return i1648
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i1660 = root || request.c( 'TMPro.TMP_Sprite' )
  var i1661 = data
  i1660.name = i1661[0]
  i1660.hashCode = i1661[1]
  i1660.unicode = i1661[2]
  i1660.pivot = new pc.Vec2( i1661[3], i1661[4] )
  request.r(i1661[5], i1661[6], 0, i1660, 'sprite')
  i1660.id = i1661[7]
  i1660.x = i1661[8]
  i1660.y = i1661[9]
  i1660.width = i1661[10]
  i1660.height = i1661[11]
  i1660.xOffset = i1661[12]
  i1660.yOffset = i1661[13]
  i1660.xAdvance = i1661[14]
  i1660.scale = i1661[15]
  return i1660
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i1666 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i1667 = data
  i1666.m_Name = i1667[0]
  i1666.m_ElementType = i1667[1]
  i1666.m_Unicode = i1667[2]
  i1666.m_GlyphIndex = i1667[3]
  i1666.m_Scale = i1667[4]
  return i1666
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i1670 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i1671 = data
  request.r(i1671[0], i1671[1], 0, i1670, 'sprite')
  i1670.m_Index = i1671[2]
  i1670.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1671[3], i1670.m_Metrics)
  i1670.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1671[4], i1670.m_GlyphRect)
  i1670.m_Scale = i1671[5]
  i1670.m_AtlasIndex = i1671[6]
  i1670.m_ClassDefinitionType = i1671[7]
  return i1670
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i1672 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i1673 = data
  var i1675 = i1673[0]
  var i1674 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i1675.length; i += 1) {
    i1674.add(request.d('TMPro.TMP_Style', i1675[i + 0]));
  }
  i1672.m_StyleList = i1674
  return i1672
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i1678 = root || request.c( 'TMPro.TMP_Style' )
  var i1679 = data
  i1678.m_Name = i1679[0]
  i1678.m_HashCode = i1679[1]
  i1678.m_OpeningDefinition = i1679[2]
  i1678.m_ClosingDefinition = i1679[3]
  i1678.m_OpeningTagArray = i1679[4]
  i1678.m_ClosingTagArray = i1679[5]
  return i1678
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1680 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1681 = data
  var i1683 = i1681[0]
  var i1682 = []
  for(var i = 0; i < i1683.length; i += 1) {
    i1682.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1683[i + 0]) );
  }
  i1680.files = i1682
  i1680.componentToPrefabIds = i1681[1]
  return i1680
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1686 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1687 = data
  i1686.path = i1687[0]
  request.r(i1687[1], i1687[2], 0, i1686, 'unityObject')
  return i1686
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1688 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1689 = data
  var i1691 = i1689[0]
  var i1690 = []
  for(var i = 0; i < i1691.length; i += 1) {
    i1690.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1691[i + 0]) );
  }
  i1688.scriptsExecutionOrder = i1690
  var i1693 = i1689[1]
  var i1692 = []
  for(var i = 0; i < i1693.length; i += 1) {
    i1692.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1693[i + 0]) );
  }
  i1688.sortingLayers = i1692
  var i1695 = i1689[2]
  var i1694 = []
  for(var i = 0; i < i1695.length; i += 1) {
    i1694.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1695[i + 0]) );
  }
  i1688.cullingLayers = i1694
  i1688.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1689[3], i1688.timeSettings)
  i1688.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1689[4], i1688.physicsSettings)
  i1688.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1689[5], i1688.physics2DSettings)
  i1688.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1689[6], i1688.qualitySettings)
  i1688.enableRealtimeShadows = !!i1689[7]
  i1688.enableAutoInstancing = !!i1689[8]
  i1688.enableStaticBatching = !!i1689[9]
  i1688.enableDynamicBatching = !!i1689[10]
  i1688.usePreservativeDynamicBatching = !!i1689[11]
  i1688.lightmapEncodingQuality = i1689[12]
  i1688.desiredColorSpace = i1689[13]
  var i1697 = i1689[14]
  var i1696 = []
  for(var i = 0; i < i1697.length; i += 1) {
    i1696.push( i1697[i + 0] );
  }
  i1688.allTags = i1696
  return i1688
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1700 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1701 = data
  i1700.name = i1701[0]
  i1700.value = i1701[1]
  return i1700
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1704 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1705 = data
  i1704.id = i1705[0]
  i1704.name = i1705[1]
  i1704.value = i1705[2]
  return i1704
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1708 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1709 = data
  i1708.id = i1709[0]
  i1708.name = i1709[1]
  return i1708
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1710 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1711 = data
  i1710.fixedDeltaTime = i1711[0]
  i1710.maximumDeltaTime = i1711[1]
  i1710.timeScale = i1711[2]
  i1710.maximumParticleTimestep = i1711[3]
  return i1710
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1712 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1713 = data
  i1712.gravity = new pc.Vec3( i1713[0], i1713[1], i1713[2] )
  i1712.defaultSolverIterations = i1713[3]
  i1712.bounceThreshold = i1713[4]
  i1712.autoSyncTransforms = !!i1713[5]
  i1712.autoSimulation = !!i1713[6]
  var i1715 = i1713[7]
  var i1714 = []
  for(var i = 0; i < i1715.length; i += 1) {
    i1714.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1715[i + 0]) );
  }
  i1712.collisionMatrix = i1714
  return i1712
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1718 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1719 = data
  i1718.enabled = !!i1719[0]
  i1718.layerId = i1719[1]
  i1718.otherLayerId = i1719[2]
  return i1718
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1720 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1721 = data
  request.r(i1721[0], i1721[1], 0, i1720, 'material')
  i1720.gravity = new pc.Vec2( i1721[2], i1721[3] )
  i1720.positionIterations = i1721[4]
  i1720.velocityIterations = i1721[5]
  i1720.velocityThreshold = i1721[6]
  i1720.maxLinearCorrection = i1721[7]
  i1720.maxAngularCorrection = i1721[8]
  i1720.maxTranslationSpeed = i1721[9]
  i1720.maxRotationSpeed = i1721[10]
  i1720.baumgarteScale = i1721[11]
  i1720.baumgarteTOIScale = i1721[12]
  i1720.timeToSleep = i1721[13]
  i1720.linearSleepTolerance = i1721[14]
  i1720.angularSleepTolerance = i1721[15]
  i1720.defaultContactOffset = i1721[16]
  i1720.autoSimulation = !!i1721[17]
  i1720.queriesHitTriggers = !!i1721[18]
  i1720.queriesStartInColliders = !!i1721[19]
  i1720.callbacksOnDisable = !!i1721[20]
  i1720.reuseCollisionCallbacks = !!i1721[21]
  i1720.autoSyncTransforms = !!i1721[22]
  var i1723 = i1721[23]
  var i1722 = []
  for(var i = 0; i < i1723.length; i += 1) {
    i1722.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1723[i + 0]) );
  }
  i1720.collisionMatrix = i1722
  return i1720
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1726 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1727 = data
  i1726.enabled = !!i1727[0]
  i1726.layerId = i1727[1]
  i1726.otherLayerId = i1727[2]
  return i1726
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1728 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1729 = data
  var i1731 = i1729[0]
  var i1730 = []
  for(var i = 0; i < i1731.length; i += 1) {
    i1730.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1731[i + 0]) );
  }
  i1728.qualityLevels = i1730
  var i1733 = i1729[1]
  var i1732 = []
  for(var i = 0; i < i1733.length; i += 1) {
    i1732.push( i1733[i + 0] );
  }
  i1728.names = i1732
  i1728.shadows = i1729[2]
  i1728.anisotropicFiltering = i1729[3]
  i1728.antiAliasing = i1729[4]
  i1728.lodBias = i1729[5]
  i1728.shadowCascades = i1729[6]
  i1728.shadowDistance = i1729[7]
  i1728.shadowmaskMode = i1729[8]
  i1728.shadowProjection = i1729[9]
  i1728.shadowResolution = i1729[10]
  i1728.softParticles = !!i1729[11]
  i1728.softVegetation = !!i1729[12]
  i1728.activeColorSpace = i1729[13]
  i1728.desiredColorSpace = i1729[14]
  i1728.masterTextureLimit = i1729[15]
  i1728.maxQueuedFrames = i1729[16]
  i1728.particleRaycastBudget = i1729[17]
  i1728.pixelLightCount = i1729[18]
  i1728.realtimeReflectionProbes = !!i1729[19]
  i1728.shadowCascade2Split = i1729[20]
  i1728.shadowCascade4Split = new pc.Vec3( i1729[21], i1729[22], i1729[23] )
  i1728.streamingMipmapsActive = !!i1729[24]
  i1728.vSyncCount = i1729[25]
  i1728.asyncUploadBufferSize = i1729[26]
  i1728.asyncUploadTimeSlice = i1729[27]
  i1728.billboardsFaceCameraPosition = !!i1729[28]
  i1728.shadowNearPlaneOffset = i1729[29]
  i1728.streamingMipmapsMemoryBudget = i1729[30]
  i1728.maximumLODLevel = i1729[31]
  i1728.streamingMipmapsAddAllCameras = !!i1729[32]
  i1728.streamingMipmapsMaxLevelReduction = i1729[33]
  i1728.streamingMipmapsRenderersPerFrame = i1729[34]
  i1728.resolutionScalingFixedDPIFactor = i1729[35]
  i1728.streamingMipmapsMaxFileIORequests = i1729[36]
  i1728.currentQualityLevel = i1729[37]
  return i1728
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i1736 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i1737 = data
  request.r(i1737[0], i1737[1], 0, i1736, 'm_ObjectArgument')
  i1736.m_ObjectArgumentAssemblyTypeName = i1737[2]
  i1736.m_IntArgument = i1737[3]
  i1736.m_FloatArgument = i1737[4]
  i1736.m_StringArgument = i1737[5]
  i1736.m_BoolArgument = !!i1737[6]
  return i1736
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i1738 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i1739 = data
  i1738.m_XCoordinate = i1739[0]
  i1738.m_YCoordinate = i1739[1]
  return i1738
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i1740 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i1741 = data
  i1740.m_XPositionAdjustment = i1741[0]
  i1740.m_YPositionAdjustment = i1741[1]
  return i1740
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i1742 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i1743 = data
  i1742.xPlacement = i1743[0]
  i1742.yPlacement = i1743[1]
  i1742.xAdvance = i1743[2]
  i1742.yAdvance = i1743[3]
  return i1742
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

Deserializers.runtimeAnalysisExcludedMethodsCount = "3754";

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

Deserializers.buildID = "2c67b38a-adbf-49f2-a598-6183d5590aa3";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","InputSystem","InputSystem","RunInitialUpdate"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","InputSystem","Plugins","InputForUI","InputSystemProvider","Bootstrap"],["UnityEngine","InputSystem","UI","InputSystemUIInputModule","ResetDefaultActions"],["UnityEngine","InputSystem","InputSystem","RunInitializeInPlayer"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

