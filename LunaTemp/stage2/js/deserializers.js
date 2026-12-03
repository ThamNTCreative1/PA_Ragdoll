var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i1302 = root || request.c( 'UnityEngine.JointSpring' )
  var i1303 = data
  i1302.spring = i1303[0]
  i1302.damper = i1303[1]
  i1302.targetPosition = i1303[2]
  return i1302
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i1304 = root || request.c( 'UnityEngine.JointMotor' )
  var i1305 = data
  i1304.m_TargetVelocity = i1305[0]
  i1304.m_Force = i1305[1]
  i1304.m_FreeSpin = i1305[2]
  return i1304
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i1306 = root || request.c( 'UnityEngine.JointLimits' )
  var i1307 = data
  i1306.m_Min = i1307[0]
  i1306.m_Max = i1307[1]
  i1306.m_Bounciness = i1307[2]
  i1306.m_BounceMinVelocity = i1307[3]
  i1306.m_ContactDistance = i1307[4]
  i1306.minBounce = i1307[5]
  i1306.maxBounce = i1307[6]
  return i1306
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i1308 = root || request.c( 'UnityEngine.JointDrive' )
  var i1309 = data
  i1308.m_PositionSpring = i1309[0]
  i1308.m_PositionDamper = i1309[1]
  i1308.m_MaximumForce = i1309[2]
  i1308.m_UseAcceleration = i1309[3]
  return i1308
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i1310 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i1311 = data
  i1310.m_Spring = i1311[0]
  i1310.m_Damper = i1311[1]
  return i1310
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i1312 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i1313 = data
  i1312.m_Limit = i1313[0]
  i1312.m_Bounciness = i1313[1]
  i1312.m_ContactDistance = i1313[2]
  return i1312
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i1314 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i1315 = data
  i1314.m_ExtremumSlip = i1315[0]
  i1314.m_ExtremumValue = i1315[1]
  i1314.m_AsymptoteSlip = i1315[2]
  i1314.m_AsymptoteValue = i1315[3]
  i1314.m_Stiffness = i1315[4]
  return i1314
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i1316 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i1317 = data
  i1316.m_LowerAngle = i1317[0]
  i1316.m_UpperAngle = i1317[1]
  return i1316
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i1318 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i1319 = data
  i1318.m_MotorSpeed = i1319[0]
  i1318.m_MaximumMotorTorque = i1319[1]
  return i1318
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i1320 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i1321 = data
  i1320.m_DampingRatio = i1321[0]
  i1320.m_Frequency = i1321[1]
  i1320.m_Angle = i1321[2]
  return i1320
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i1322 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i1323 = data
  i1322.m_LowerTranslation = i1323[0]
  i1322.m_UpperTranslation = i1323[1]
  return i1322
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i1324 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i1325 = data
  i1324.name = i1325[0]
  i1324.width = i1325[1]
  i1324.height = i1325[2]
  i1324.mipmapCount = i1325[3]
  i1324.anisoLevel = i1325[4]
  i1324.filterMode = i1325[5]
  i1324.hdr = !!i1325[6]
  i1324.format = i1325[7]
  i1324.wrapMode = i1325[8]
  i1324.alphaIsTransparency = !!i1325[9]
  i1324.alphaSource = i1325[10]
  i1324.graphicsFormat = i1325[11]
  i1324.sRGBTexture = !!i1325[12]
  i1324.desiredColorSpace = i1325[13]
  i1324.wrapU = i1325[14]
  i1324.wrapV = i1325[15]
  return i1324
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i1326 = root || new pc.UnityMaterial()
  var i1327 = data
  i1326.name = i1327[0]
  request.r(i1327[1], i1327[2], 0, i1326, 'shader')
  i1326.renderQueue = i1327[3]
  i1326.enableInstancing = !!i1327[4]
  var i1329 = i1327[5]
  var i1328 = []
  for(var i = 0; i < i1329.length; i += 1) {
    i1328.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i1329[i + 0]) );
  }
  i1326.floatParameters = i1328
  var i1331 = i1327[6]
  var i1330 = []
  for(var i = 0; i < i1331.length; i += 1) {
    i1330.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i1331[i + 0]) );
  }
  i1326.colorParameters = i1330
  var i1333 = i1327[7]
  var i1332 = []
  for(var i = 0; i < i1333.length; i += 1) {
    i1332.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i1333[i + 0]) );
  }
  i1326.vectorParameters = i1332
  var i1335 = i1327[8]
  var i1334 = []
  for(var i = 0; i < i1335.length; i += 1) {
    i1334.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i1335[i + 0]) );
  }
  i1326.textureParameters = i1334
  var i1337 = i1327[9]
  var i1336 = []
  for(var i = 0; i < i1337.length; i += 1) {
    i1336.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i1337[i + 0]) );
  }
  i1326.materialFlags = i1336
  return i1326
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i1340 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i1341 = data
  i1340.name = i1341[0]
  i1340.value = i1341[1]
  return i1340
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i1344 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i1345 = data
  i1344.name = i1345[0]
  i1344.value = new pc.Color(i1345[1], i1345[2], i1345[3], i1345[4])
  return i1344
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i1348 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i1349 = data
  i1348.name = i1349[0]
  i1348.value = new pc.Vec4( i1349[1], i1349[2], i1349[3], i1349[4] )
  return i1348
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i1352 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i1353 = data
  i1352.name = i1353[0]
  request.r(i1353[1], i1353[2], 0, i1352, 'value')
  return i1352
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i1356 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i1357 = data
  i1356.name = i1357[0]
  i1356.enabled = !!i1357[1]
  return i1356
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i1358 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i1359 = data
  i1358.name = i1359[0]
  i1358.index = i1359[1]
  i1358.startup = !!i1359[2]
  return i1358
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i1360 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i1361 = data
  i1360.aspect = i1361[0]
  i1360.orthographic = !!i1361[1]
  i1360.orthographicSize = i1361[2]
  i1360.backgroundColor = new pc.Color(i1361[3], i1361[4], i1361[5], i1361[6])
  i1360.nearClipPlane = i1361[7]
  i1360.farClipPlane = i1361[8]
  i1360.fieldOfView = i1361[9]
  i1360.depth = i1361[10]
  i1360.clearFlags = i1361[11]
  i1360.cullingMask = i1361[12]
  i1360.rect = i1361[13]
  request.r(i1361[14], i1361[15], 0, i1360, 'targetTexture')
  i1360.usePhysicalProperties = !!i1361[16]
  i1360.focalLength = i1361[17]
  i1360.sensorSize = new pc.Vec2( i1361[18], i1361[19] )
  i1360.lensShift = new pc.Vec2( i1361[20], i1361[21] )
  i1360.gateFit = i1361[22]
  i1360.commandBufferCount = i1361[23]
  i1360.cameraType = i1361[24]
  i1360.enabled = !!i1361[25]
  return i1360
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i1362 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i1363 = data
  i1362.name = i1363[0]
  i1362.tagId = i1363[1]
  i1362.enabled = !!i1363[2]
  i1362.isStatic = !!i1363[3]
  i1362.layer = i1363[4]
  return i1362
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i1364 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i1365 = data
  request.r(i1365[0], i1365[1], 0, i1364, 'm_FirstSelected')
  i1364.m_sendNavigationEvents = !!i1365[2]
  i1364.m_DragThreshold = i1365[3]
  return i1364
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i1366 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i1367 = data
  i1366.m_HorizontalAxis = i1367[0]
  i1366.m_VerticalAxis = i1367[1]
  i1366.m_SubmitButton = i1367[2]
  i1366.m_CancelButton = i1367[3]
  i1366.m_InputActionsPerSecond = i1367[4]
  i1366.m_RepeatDelay = i1367[5]
  i1366.m_ForceModuleActive = !!i1367[6]
  i1366.m_SendPointerHoverToParent = !!i1367[7]
  return i1366
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i1368 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i1369 = data
  i1368.pivot = new pc.Vec2( i1369[0], i1369[1] )
  i1368.anchorMin = new pc.Vec2( i1369[2], i1369[3] )
  i1368.anchorMax = new pc.Vec2( i1369[4], i1369[5] )
  i1368.sizeDelta = new pc.Vec2( i1369[6], i1369[7] )
  i1368.anchoredPosition3D = new pc.Vec3( i1369[8], i1369[9], i1369[10] )
  i1368.rotation = new pc.Quat(i1369[11], i1369[12], i1369[13], i1369[14])
  i1368.scale = new pc.Vec3( i1369[15], i1369[16], i1369[17] )
  return i1368
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i1370 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i1371 = data
  i1370.planeDistance = i1371[0]
  i1370.referencePixelsPerUnit = i1371[1]
  i1370.isFallbackOverlay = !!i1371[2]
  i1370.renderMode = i1371[3]
  i1370.renderOrder = i1371[4]
  i1370.sortingLayerName = i1371[5]
  i1370.sortingOrder = i1371[6]
  i1370.scaleFactor = i1371[7]
  request.r(i1371[8], i1371[9], 0, i1370, 'worldCamera')
  i1370.overrideSorting = !!i1371[10]
  i1370.pixelPerfect = !!i1371[11]
  i1370.targetDisplay = i1371[12]
  i1370.overridePixelPerfect = !!i1371[13]
  i1370.enabled = !!i1371[14]
  return i1370
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i1372 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i1373 = data
  i1372.m_UiScaleMode = i1373[0]
  i1372.m_ReferencePixelsPerUnit = i1373[1]
  i1372.m_ScaleFactor = i1373[2]
  i1372.m_ReferenceResolution = new pc.Vec2( i1373[3], i1373[4] )
  i1372.m_ScreenMatchMode = i1373[5]
  i1372.m_MatchWidthOrHeight = i1373[6]
  i1372.m_PhysicalUnit = i1373[7]
  i1372.m_FallbackScreenDPI = i1373[8]
  i1372.m_DefaultSpriteDPI = i1373[9]
  i1372.m_DynamicPixelsPerUnit = i1373[10]
  i1372.m_PresetInfoIsWorld = !!i1373[11]
  return i1372
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i1374 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i1375 = data
  i1374.m_IgnoreReversedGraphics = !!i1375[0]
  i1374.m_BlockingObjects = i1375[1]
  i1374.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i1375[2] )
  return i1374
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i1376 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i1377 = data
  i1376.cullTransparentMesh = !!i1377[0]
  return i1376
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i1378 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i1379 = data
  request.r(i1379[0], i1379[1], 0, i1378, 'm_Texture')
  i1378.m_UVRect = UnityEngine.Rect.MinMaxRect(i1379[2], i1379[3], i1379[4], i1379[5])
  request.r(i1379[6], i1379[7], 0, i1378, 'm_Material')
  i1378.m_Maskable = !!i1379[8]
  i1378.m_Color = new pc.Color(i1379[9], i1379[10], i1379[11], i1379[12])
  i1378.m_RaycastTarget = !!i1379[13]
  i1378.m_RaycastPadding = new pc.Vec4( i1379[14], i1379[15], i1379[16], i1379[17] )
  return i1378
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i1380 = root || request.c( 'UnityEngine.UI.Image' )
  var i1381 = data
  request.r(i1381[0], i1381[1], 0, i1380, 'm_Sprite')
  i1380.m_Type = i1381[2]
  i1380.m_PreserveAspect = !!i1381[3]
  i1380.m_FillCenter = !!i1381[4]
  i1380.m_FillMethod = i1381[5]
  i1380.m_FillAmount = i1381[6]
  i1380.m_FillClockwise = !!i1381[7]
  i1380.m_FillOrigin = i1381[8]
  i1380.m_UseSpriteMesh = !!i1381[9]
  i1380.m_PixelsPerUnitMultiplier = i1381[10]
  request.r(i1381[11], i1381[12], 0, i1380, 'm_Material')
  i1380.m_Maskable = !!i1381[13]
  i1380.m_Color = new pc.Color(i1381[14], i1381[15], i1381[16], i1381[17])
  i1380.m_RaycastTarget = !!i1381[18]
  i1380.m_RaycastPadding = new pc.Vec4( i1381[19], i1381[20], i1381[21], i1381[22] )
  return i1380
}

Deserializers["UnityEngine.UI.ScrollRect"] = function (request, data, root) {
  var i1382 = root || request.c( 'UnityEngine.UI.ScrollRect' )
  var i1383 = data
  request.r(i1383[0], i1383[1], 0, i1382, 'm_Content')
  i1382.m_Horizontal = !!i1383[2]
  i1382.m_Vertical = !!i1383[3]
  i1382.m_MovementType = i1383[4]
  i1382.m_Elasticity = i1383[5]
  i1382.m_Inertia = !!i1383[6]
  i1382.m_DecelerationRate = i1383[7]
  i1382.m_ScrollSensitivity = i1383[8]
  request.r(i1383[9], i1383[10], 0, i1382, 'm_Viewport')
  request.r(i1383[11], i1383[12], 0, i1382, 'm_HorizontalScrollbar')
  request.r(i1383[13], i1383[14], 0, i1382, 'm_VerticalScrollbar')
  i1382.m_HorizontalScrollbarVisibility = i1383[15]
  i1382.m_VerticalScrollbarVisibility = i1383[16]
  i1382.m_HorizontalScrollbarSpacing = i1383[17]
  i1382.m_VerticalScrollbarSpacing = i1383[18]
  i1382.m_OnValueChanged = request.d('UnityEngine.UI.ScrollRect+ScrollRectEvent', i1383[19], i1382.m_OnValueChanged)
  return i1382
}

Deserializers["UnityEngine.UI.ScrollRect+ScrollRectEvent"] = function (request, data, root) {
  var i1384 = root || request.c( 'UnityEngine.UI.ScrollRect+ScrollRectEvent' )
  var i1385 = data
  i1384.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1385[0], i1384.m_PersistentCalls)
  return i1384
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i1386 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i1387 = data
  var i1389 = i1387[0]
  var i1388 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i1389.length; i += 1) {
    i1388.add(request.d('UnityEngine.Events.PersistentCall', i1389[i + 0]));
  }
  i1386.m_Calls = i1388
  return i1386
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i1392 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i1393 = data
  request.r(i1393[0], i1393[1], 0, i1392, 'm_Target')
  i1392.m_TargetAssemblyTypeName = i1393[2]
  i1392.m_MethodName = i1393[3]
  i1392.m_Mode = i1393[4]
  i1392.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i1393[5], i1392.m_Arguments)
  i1392.m_CallState = i1393[6]
  return i1392
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i1394 = root || request.c( 'UnityEngine.UI.Button' )
  var i1395 = data
  i1394.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i1395[0], i1394.m_OnClick)
  i1394.m_Navigation = request.d('UnityEngine.UI.Navigation', i1395[1], i1394.m_Navigation)
  i1394.m_Transition = i1395[2]
  i1394.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1395[3], i1394.m_Colors)
  i1394.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1395[4], i1394.m_SpriteState)
  i1394.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1395[5], i1394.m_AnimationTriggers)
  i1394.m_Interactable = !!i1395[6]
  request.r(i1395[7], i1395[8], 0, i1394, 'm_TargetGraphic')
  return i1394
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i1396 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i1397 = data
  i1396.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1397[0], i1396.m_PersistentCalls)
  return i1396
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i1398 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i1399 = data
  i1398.m_Mode = i1399[0]
  i1398.m_WrapAround = !!i1399[1]
  request.r(i1399[2], i1399[3], 0, i1398, 'm_SelectOnUp')
  request.r(i1399[4], i1399[5], 0, i1398, 'm_SelectOnDown')
  request.r(i1399[6], i1399[7], 0, i1398, 'm_SelectOnLeft')
  request.r(i1399[8], i1399[9], 0, i1398, 'm_SelectOnRight')
  return i1398
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i1400 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i1401 = data
  i1400.m_NormalColor = new pc.Color(i1401[0], i1401[1], i1401[2], i1401[3])
  i1400.m_HighlightedColor = new pc.Color(i1401[4], i1401[5], i1401[6], i1401[7])
  i1400.m_PressedColor = new pc.Color(i1401[8], i1401[9], i1401[10], i1401[11])
  i1400.m_SelectedColor = new pc.Color(i1401[12], i1401[13], i1401[14], i1401[15])
  i1400.m_DisabledColor = new pc.Color(i1401[16], i1401[17], i1401[18], i1401[19])
  i1400.m_ColorMultiplier = i1401[20]
  i1400.m_FadeDuration = i1401[21]
  return i1400
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i1402 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i1403 = data
  request.r(i1403[0], i1403[1], 0, i1402, 'm_HighlightedSprite')
  request.r(i1403[2], i1403[3], 0, i1402, 'm_PressedSprite')
  request.r(i1403[4], i1403[5], 0, i1402, 'm_SelectedSprite')
  request.r(i1403[6], i1403[7], 0, i1402, 'm_DisabledSprite')
  return i1402
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i1404 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i1405 = data
  i1404.m_NormalTrigger = i1405[0]
  i1404.m_HighlightedTrigger = i1405[1]
  i1404.m_PressedTrigger = i1405[2]
  i1404.m_SelectedTrigger = i1405[3]
  i1404.m_DisabledTrigger = i1405[4]
  return i1404
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i1406 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i1407 = data
  i1406.m_hasFontAssetChanged = !!i1407[0]
  request.r(i1407[1], i1407[2], 0, i1406, 'm_baseMaterial')
  i1406.m_maskOffset = new pc.Vec4( i1407[3], i1407[4], i1407[5], i1407[6] )
  i1406.m_text = i1407[7]
  i1406.m_isRightToLeft = !!i1407[8]
  request.r(i1407[9], i1407[10], 0, i1406, 'm_fontAsset')
  request.r(i1407[11], i1407[12], 0, i1406, 'm_sharedMaterial')
  var i1409 = i1407[13]
  var i1408 = []
  for(var i = 0; i < i1409.length; i += 2) {
  request.r(i1409[i + 0], i1409[i + 1], 2, i1408, '')
  }
  i1406.m_fontSharedMaterials = i1408
  request.r(i1407[14], i1407[15], 0, i1406, 'm_fontMaterial')
  var i1411 = i1407[16]
  var i1410 = []
  for(var i = 0; i < i1411.length; i += 2) {
  request.r(i1411[i + 0], i1411[i + 1], 2, i1410, '')
  }
  i1406.m_fontMaterials = i1410
  i1406.m_fontColor32 = UnityEngine.Color32.ConstructColor(i1407[17], i1407[18], i1407[19], i1407[20])
  i1406.m_fontColor = new pc.Color(i1407[21], i1407[22], i1407[23], i1407[24])
  i1406.m_enableVertexGradient = !!i1407[25]
  i1406.m_colorMode = i1407[26]
  i1406.m_fontColorGradient = request.d('TMPro.VertexGradient', i1407[27], i1406.m_fontColorGradient)
  request.r(i1407[28], i1407[29], 0, i1406, 'm_fontColorGradientPreset')
  request.r(i1407[30], i1407[31], 0, i1406, 'm_spriteAsset')
  i1406.m_tintAllSprites = !!i1407[32]
  request.r(i1407[33], i1407[34], 0, i1406, 'm_StyleSheet')
  i1406.m_TextStyleHashCode = i1407[35]
  i1406.m_overrideHtmlColors = !!i1407[36]
  i1406.m_faceColor = UnityEngine.Color32.ConstructColor(i1407[37], i1407[38], i1407[39], i1407[40])
  i1406.m_fontSize = i1407[41]
  i1406.m_fontSizeBase = i1407[42]
  i1406.m_fontWeight = i1407[43]
  i1406.m_enableAutoSizing = !!i1407[44]
  i1406.m_fontSizeMin = i1407[45]
  i1406.m_fontSizeMax = i1407[46]
  i1406.m_fontStyle = i1407[47]
  i1406.m_HorizontalAlignment = i1407[48]
  i1406.m_VerticalAlignment = i1407[49]
  i1406.m_textAlignment = i1407[50]
  i1406.m_characterSpacing = i1407[51]
  i1406.m_wordSpacing = i1407[52]
  i1406.m_lineSpacing = i1407[53]
  i1406.m_lineSpacingMax = i1407[54]
  i1406.m_paragraphSpacing = i1407[55]
  i1406.m_charWidthMaxAdj = i1407[56]
  i1406.m_TextWrappingMode = i1407[57]
  i1406.m_wordWrappingRatios = i1407[58]
  i1406.m_overflowMode = i1407[59]
  request.r(i1407[60], i1407[61], 0, i1406, 'm_linkedTextComponent')
  request.r(i1407[62], i1407[63], 0, i1406, 'parentLinkedComponent')
  i1406.m_enableKerning = !!i1407[64]
  var i1413 = i1407[65]
  var i1412 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i1413.length; i += 1) {
    i1412.add(i1413[i + 0]);
  }
  i1406.m_ActiveFontFeatures = i1412
  i1406.m_enableExtraPadding = !!i1407[66]
  i1406.checkPaddingRequired = !!i1407[67]
  i1406.m_isRichText = !!i1407[68]
  i1406.m_parseCtrlCharacters = !!i1407[69]
  i1406.m_isOrthographic = !!i1407[70]
  i1406.m_isCullingEnabled = !!i1407[71]
  i1406.m_horizontalMapping = i1407[72]
  i1406.m_verticalMapping = i1407[73]
  i1406.m_uvLineOffset = i1407[74]
  i1406.m_geometrySortingOrder = i1407[75]
  i1406.m_IsTextObjectScaleStatic = !!i1407[76]
  i1406.m_VertexBufferAutoSizeReduction = !!i1407[77]
  i1406.m_useMaxVisibleDescender = !!i1407[78]
  i1406.m_pageToDisplay = i1407[79]
  i1406.m_margin = new pc.Vec4( i1407[80], i1407[81], i1407[82], i1407[83] )
  i1406.m_isUsingLegacyAnimationComponent = !!i1407[84]
  i1406.m_isVolumetricText = !!i1407[85]
  request.r(i1407[86], i1407[87], 0, i1406, 'm_Material')
  i1406.m_EmojiFallbackSupport = !!i1407[88]
  i1406.m_Maskable = !!i1407[89]
  i1406.m_Color = new pc.Color(i1407[90], i1407[91], i1407[92], i1407[93])
  i1406.m_RaycastTarget = !!i1407[94]
  i1406.m_RaycastPadding = new pc.Vec4( i1407[95], i1407[96], i1407[97], i1407[98] )
  return i1406
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i1416 = root || request.c( 'TMPro.VertexGradient' )
  var i1417 = data
  i1416.topLeft = new pc.Color(i1417[0], i1417[1], i1417[2], i1417[3])
  i1416.topRight = new pc.Color(i1417[4], i1417[5], i1417[6], i1417[7])
  i1416.bottomLeft = new pc.Color(i1417[8], i1417[9], i1417[10], i1417[11])
  i1416.bottomRight = new pc.Color(i1417[12], i1417[13], i1417[14], i1417[15])
  return i1416
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i1420 = root || request.c( 'UnityEngine.UI.Mask' )
  var i1421 = data
  i1420.m_ShowMaskGraphic = !!i1421[0]
  return i1420
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i1422 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i1423 = data
  request.r(i1423[0], i1423[1], 0, i1422, 'clip')
  request.r(i1423[2], i1423[3], 0, i1422, 'outputAudioMixerGroup')
  i1422.playOnAwake = !!i1423[4]
  i1422.loop = !!i1423[5]
  i1422.time = i1423[6]
  i1422.volume = i1423[7]
  i1422.pitch = i1423[8]
  i1422.enabled = !!i1423[9]
  return i1422
}

Deserializers["MelonAd.WeaponInventoryPLA"] = function (request, data, root) {
  var i1424 = root || request.c( 'MelonAd.WeaponInventoryPLA' )
  var i1425 = data
  request.r(i1425[0], i1425[1], 0, i1424, 'BGTexture')
  request.r(i1425[2], i1425[3], 0, i1424, 'BGM')
  i1424.EndTime = i1425[4]
  request.r(i1425[5], i1425[6], 0, i1424, 'scaler')
  request.r(i1425[7], i1425[8], 0, i1424, 'background')
  request.r(i1425[9], i1425[10], 0, i1424, 'inventoryPanel')
  request.r(i1425[11], i1425[12], 0, i1424, 'header')
  request.r(i1425[13], i1425[14], 0, i1424, 'scroll')
  request.r(i1425[15], i1425[16], 0, i1424, 'viewport')
  request.r(i1425[17], i1425[18], 0, i1424, 'content')
  var i1427 = i1425[19]
  var i1426 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.RectTransform')))
  for(var i = 0; i < i1427.length; i += 2) {
  request.r(i1427[i + 0], i1427[i + 1], 1, i1426, '')
  }
  i1424.slots = i1426
  request.r(i1425[20], i1425[21], 0, i1424, 'tabInventory')
  request.r(i1425[22], i1425[23], 0, i1424, 'tabLab')
  request.r(i1425[24], i1425[25], 0, i1424, 'tabInventoryBg')
  request.r(i1425[26], i1425[27], 0, i1424, 'tabLabBg')
  request.r(i1425[28], i1425[29], 0, i1424, 'tabInventoryLabel')
  request.r(i1425[30], i1425[31], 0, i1424, 'tabLabLabel')
  request.r(i1425[32], i1425[33], 0, i1424, 'tabOnSprite')
  request.r(i1425[34], i1425[35], 0, i1424, 'tabOffSprite')
  i1424.tabOnText = new pc.Color(i1425[36], i1425[37], i1425[38], i1425[39])
  i1424.tabOffText = new pc.Color(i1425[40], i1425[41], i1425[42], i1425[43])
  i1424.startOnLab = !!i1425[44]
  request.r(i1425[45], i1425[46], 0, i1424, 'selectFrame')
  i1424.selectFrameOutset = i1425[47]
  request.r(i1425[48], i1425[49], 0, i1424, 'labContent')
  var i1429 = i1425[50]
  var i1428 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.RectTransform')))
  for(var i = 0; i < i1429.length; i += 2) {
  request.r(i1429[i + 0], i1429[i + 1], 1, i1428, '')
  }
  i1424.labItems = i1428
  var i1431 = i1425[51]
  var i1430 = new (System.Collections.Generic.List$1(Bridge.ns('System.Boolean')))
  for(var i = 0; i < i1431.length; i += 1) {
    i1430.add(!!i1431[i + 0]);
  }
  i1424.labIsHeader = i1430
  i1424.sectionHeaderHeight = i1425[52]
  request.r(i1425[53], i1425[54], 0, i1424, 'ctaArea')
  request.r(i1425[55], i1425[56], 0, i1424, 'title')
  request.r(i1425[57], i1425[58], 0, i1424, 'startButton')
  request.r(i1425[59], i1425[60], 0, i1424, 'startLabel')
  request.r(i1425[61], i1425[62], 0, i1424, 'bgmSource')
  request.r(i1425[63], i1425[64], 0, i1424, 'safeRoot')
  i1424.minTopPortrait = i1425[65]
  i1424.minBottomPortrait = i1425[66]
  i1424.minSideLandscape = i1425[67]
  i1424.minBottomLandscape = i1425[68]
  i1424.targetCell = i1425[69]
  i1424.targetCellLandscape = i1425[70]
  i1424.gap = i1425[71]
  i1424.pad = i1425[72]
  i1424.nameHeight = i1425[73]
  i1424.minColumns = i1425[74]
  i1424.maxColumns = i1425[75]
  request.r(i1425[76], i1425[77], 0, i1424, 'hand')
  request.r(i1425[78], i1425[79], 0, i1424, 'handImage')
  i1424.handSwipeUp = !!i1425[80]
  i1424.hintDelay = i1425[81]
  i1424.idleRepeat = i1425[82]
  i1424.loopPause = i1425[83]
  i1424.hintDistance = i1425[84]
  var i1433 = i1425[85]
  var i1432 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.AudioSource')))
  for(var i = 0; i < i1433.length; i += 2) {
  request.r(i1433[i + 0], i1433[i + 1], 1, i1432, '')
  }
  i1424.sfxSources = i1432
  request.r(i1425[86], i1425[87], 0, i1424, 'clickSfx')
  request.r(i1425[88], i1425[89], 0, i1424, 'selectSfx')
  i1424.bgmVolume = i1425[90]
  i1424.sfxVolume = i1425[91]
  return i1424
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i1440 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i1441 = data
  i1440.ambientIntensity = i1441[0]
  i1440.reflectionIntensity = i1441[1]
  i1440.ambientMode = i1441[2]
  i1440.ambientLight = new pc.Color(i1441[3], i1441[4], i1441[5], i1441[6])
  i1440.ambientSkyColor = new pc.Color(i1441[7], i1441[8], i1441[9], i1441[10])
  i1440.ambientGroundColor = new pc.Color(i1441[11], i1441[12], i1441[13], i1441[14])
  i1440.ambientEquatorColor = new pc.Color(i1441[15], i1441[16], i1441[17], i1441[18])
  i1440.fogColor = new pc.Color(i1441[19], i1441[20], i1441[21], i1441[22])
  i1440.fogEndDistance = i1441[23]
  i1440.fogStartDistance = i1441[24]
  i1440.fogDensity = i1441[25]
  i1440.fog = !!i1441[26]
  request.r(i1441[27], i1441[28], 0, i1440, 'skybox')
  i1440.fogMode = i1441[29]
  var i1443 = i1441[30]
  var i1442 = []
  for(var i = 0; i < i1443.length; i += 1) {
    i1442.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i1443[i + 0]) );
  }
  i1440.lightmaps = i1442
  i1440.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i1441[31], i1440.lightProbes)
  i1440.lightmapsMode = i1441[32]
  i1440.mixedBakeMode = i1441[33]
  i1440.environmentLightingMode = i1441[34]
  i1440.ambientProbe = new pc.SphericalHarmonicsL2(i1441[35])
  request.r(i1441[36], i1441[37], 0, i1440, 'customReflection')
  request.r(i1441[38], i1441[39], 0, i1440, 'defaultReflection')
  i1440.defaultReflectionMode = i1441[40]
  i1440.defaultReflectionResolution = i1441[41]
  i1440.sunLightObjectId = i1441[42]
  i1440.pixelLightCount = i1441[43]
  i1440.defaultReflectionHDR = !!i1441[44]
  i1440.hasLightDataAsset = !!i1441[45]
  i1440.hasManualGenerate = !!i1441[46]
  return i1440
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i1446 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i1447 = data
  request.r(i1447[0], i1447[1], 0, i1446, 'lightmapColor')
  request.r(i1447[2], i1447[3], 0, i1446, 'lightmapDirection')
  request.r(i1447[4], i1447[5], 0, i1446, 'shadowMask')
  return i1446
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i1448 = root || new UnityEngine.LightProbes()
  var i1449 = data
  return i1448
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i1456 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i1457 = data
  var i1459 = i1457[0]
  var i1458 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i1459.length; i += 1) {
    i1458.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i1459[i + 0]));
  }
  i1456.ShaderCompilationErrors = i1458
  i1456.name = i1457[1]
  i1456.guid = i1457[2]
  var i1461 = i1457[3]
  var i1460 = []
  for(var i = 0; i < i1461.length; i += 1) {
    i1460.push( i1461[i + 0] );
  }
  i1456.shaderDefinedKeywords = i1460
  var i1463 = i1457[4]
  var i1462 = []
  for(var i = 0; i < i1463.length; i += 1) {
    i1462.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i1463[i + 0]) );
  }
  i1456.passes = i1462
  var i1465 = i1457[5]
  var i1464 = []
  for(var i = 0; i < i1465.length; i += 1) {
    i1464.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i1465[i + 0]) );
  }
  i1456.usePasses = i1464
  var i1467 = i1457[6]
  var i1466 = []
  for(var i = 0; i < i1467.length; i += 1) {
    i1466.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i1467[i + 0]) );
  }
  i1456.defaultParameterValues = i1466
  request.r(i1457[7], i1457[8], 0, i1456, 'unityFallbackShader')
  i1456.readDepth = !!i1457[9]
  i1456.hasDepthOnlyPass = !!i1457[10]
  i1456.isCreatedByShaderGraph = !!i1457[11]
  i1456.disableBatching = !!i1457[12]
  i1456.compiled = !!i1457[13]
  return i1456
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i1470 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i1471 = data
  i1470.shaderName = i1471[0]
  i1470.errorMessage = i1471[1]
  return i1470
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i1476 = root || new pc.UnityShaderPass()
  var i1477 = data
  i1476.id = i1477[0]
  i1476.subShaderIndex = i1477[1]
  i1476.name = i1477[2]
  i1476.passType = i1477[3]
  i1476.grabPassTextureName = i1477[4]
  i1476.usePass = !!i1477[5]
  i1476.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1477[6], i1476.zTest)
  i1476.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1477[7], i1476.zWrite)
  i1476.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1477[8], i1476.culling)
  i1476.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1477[9], i1476.blending)
  i1476.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1477[10], i1476.alphaBlending)
  i1476.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1477[11], i1476.colorWriteMask)
  i1476.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1477[12], i1476.offsetUnits)
  i1476.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1477[13], i1476.offsetFactor)
  i1476.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1477[14], i1476.stencilRef)
  i1476.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1477[15], i1476.stencilReadMask)
  i1476.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1477[16], i1476.stencilWriteMask)
  i1476.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1477[17], i1476.stencilOp)
  i1476.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1477[18], i1476.stencilOpFront)
  i1476.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1477[19], i1476.stencilOpBack)
  var i1479 = i1477[20]
  var i1478 = []
  for(var i = 0; i < i1479.length; i += 1) {
    i1478.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i1479[i + 0]) );
  }
  i1476.tags = i1478
  var i1481 = i1477[21]
  var i1480 = []
  for(var i = 0; i < i1481.length; i += 1) {
    i1480.push( i1481[i + 0] );
  }
  i1476.passDefinedKeywords = i1480
  var i1483 = i1477[22]
  var i1482 = []
  for(var i = 0; i < i1483.length; i += 1) {
    i1482.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i1483[i + 0]) );
  }
  i1476.passDefinedKeywordGroups = i1482
  var i1485 = i1477[23]
  var i1484 = []
  for(var i = 0; i < i1485.length; i += 1) {
    i1484.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1485[i + 0]) );
  }
  i1476.variants = i1484
  var i1487 = i1477[24]
  var i1486 = []
  for(var i = 0; i < i1487.length; i += 1) {
    i1486.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1487[i + 0]) );
  }
  i1476.excludedVariants = i1486
  i1476.hasDepthReader = !!i1477[25]
  return i1476
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i1488 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i1489 = data
  i1488.val = i1489[0]
  i1488.name = i1489[1]
  return i1488
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i1490 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i1491 = data
  i1490.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1491[0], i1490.src)
  i1490.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1491[1], i1490.dst)
  i1490.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1491[2], i1490.op)
  return i1490
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i1492 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i1493 = data
  i1492.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1493[0], i1492.pass)
  i1492.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1493[1], i1492.fail)
  i1492.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1493[2], i1492.zFail)
  i1492.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1493[3], i1492.comp)
  return i1492
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i1496 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i1497 = data
  i1496.name = i1497[0]
  i1496.value = i1497[1]
  return i1496
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i1500 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i1501 = data
  var i1503 = i1501[0]
  var i1502 = []
  for(var i = 0; i < i1503.length; i += 1) {
    i1502.push( i1503[i + 0] );
  }
  i1500.keywords = i1502
  i1500.hasDiscard = !!i1501[1]
  return i1500
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i1506 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i1507 = data
  i1506.passId = i1507[0]
  i1506.subShaderIndex = i1507[1]
  var i1509 = i1507[2]
  var i1508 = []
  for(var i = 0; i < i1509.length; i += 1) {
    i1508.push( i1509[i + 0] );
  }
  i1506.keywords = i1508
  i1506.vertexProgram = i1507[3]
  i1506.fragmentProgram = i1507[4]
  i1506.exportedForWebGl2 = !!i1507[5]
  i1506.readDepth = !!i1507[6]
  return i1506
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i1512 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i1513 = data
  request.r(i1513[0], i1513[1], 0, i1512, 'shader')
  i1512.pass = i1513[2]
  return i1512
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i1516 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i1517 = data
  i1516.name = i1517[0]
  i1516.type = i1517[1]
  i1516.value = new pc.Vec4( i1517[2], i1517[3], i1517[4], i1517[5] )
  i1516.textureValue = i1517[6]
  i1516.shaderPropertyFlag = i1517[7]
  return i1516
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i1518 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i1519 = data
  i1518.name = i1519[0]
  request.r(i1519[1], i1519[2], 0, i1518, 'texture')
  i1518.aabb = i1519[3]
  i1518.vertices = i1519[4]
  i1518.triangles = i1519[5]
  i1518.textureRect = UnityEngine.Rect.MinMaxRect(i1519[6], i1519[7], i1519[8], i1519[9])
  i1518.packedRect = UnityEngine.Rect.MinMaxRect(i1519[10], i1519[11], i1519[12], i1519[13])
  i1518.border = new pc.Vec4( i1519[14], i1519[15], i1519[16], i1519[17] )
  i1518.transparency = i1519[18]
  i1518.bounds = i1519[19]
  i1518.pixelsPerUnit = i1519[20]
  i1518.textureWidth = i1519[21]
  i1518.textureHeight = i1519[22]
  i1518.nativeSize = new pc.Vec2( i1519[23], i1519[24] )
  i1518.pivot = new pc.Vec2( i1519[25], i1519[26] )
  i1518.textureRectOffset = new pc.Vec2( i1519[27], i1519[28] )
  return i1518
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i1520 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i1521 = data
  i1520.name = i1521[0]
  return i1520
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i1522 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i1523 = data
  i1522.name = i1523[0]
  i1522.ascent = i1523[1]
  i1522.originalLineHeight = i1523[2]
  i1522.fontSize = i1523[3]
  var i1525 = i1523[4]
  var i1524 = []
  for(var i = 0; i < i1525.length; i += 1) {
    i1524.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i1525[i + 0]) );
  }
  i1522.characterInfo = i1524
  request.r(i1523[5], i1523[6], 0, i1522, 'texture')
  i1522.originalFontSize = i1523[7]
  return i1522
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i1528 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i1529 = data
  i1528.index = i1529[0]
  i1528.advance = i1529[1]
  i1528.bearing = i1529[2]
  i1528.glyphWidth = i1529[3]
  i1528.glyphHeight = i1529[4]
  i1528.minX = i1529[5]
  i1528.maxX = i1529[6]
  i1528.minY = i1529[7]
  i1528.maxY = i1529[8]
  i1528.uvBottomLeftX = i1529[9]
  i1528.uvBottomLeftY = i1529[10]
  i1528.uvBottomRightX = i1529[11]
  i1528.uvBottomRightY = i1529[12]
  i1528.uvTopLeftX = i1529[13]
  i1528.uvTopLeftY = i1529[14]
  i1528.uvTopRightX = i1529[15]
  i1528.uvTopRightY = i1529[16]
  return i1528
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i1530 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i1531 = data
  i1530.name = i1531[0]
  i1530.bytes64 = i1531[1]
  i1530.data = i1531[2]
  return i1530
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i1532 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i1533 = data
  i1532.normalStyle = i1533[0]
  i1532.normalSpacingOffset = i1533[1]
  i1532.boldStyle = i1533[2]
  i1532.boldSpacing = i1533[3]
  i1532.italicStyle = i1533[4]
  i1532.tabSize = i1533[5]
  request.r(i1533[6], i1533[7], 0, i1532, 'atlas')
  i1532.m_SourceFontFileGUID = i1533[8]
  i1532.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i1533[9], i1532.m_CreationSettings)
  request.r(i1533[10], i1533[11], 0, i1532, 'm_SourceFontFile')
  i1532.m_SourceFontFilePath = i1533[12]
  i1532.m_AtlasPopulationMode = i1533[13]
  i1532.InternalDynamicOS = !!i1533[14]
  var i1535 = i1533[15]
  var i1534 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i1535.length; i += 1) {
    i1534.add(request.d('UnityEngine.TextCore.Glyph', i1535[i + 0]));
  }
  i1532.m_GlyphTable = i1534
  var i1537 = i1533[16]
  var i1536 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i1537.length; i += 1) {
    i1536.add(request.d('TMPro.TMP_Character', i1537[i + 0]));
  }
  i1532.m_CharacterTable = i1536
  var i1539 = i1533[17]
  var i1538 = []
  for(var i = 0; i < i1539.length; i += 2) {
  request.r(i1539[i + 0], i1539[i + 1], 2, i1538, '')
  }
  i1532.m_AtlasTextures = i1538
  i1532.m_AtlasTextureIndex = i1533[18]
  i1532.m_IsMultiAtlasTexturesEnabled = !!i1533[19]
  i1532.m_GetFontFeatures = !!i1533[20]
  i1532.m_ClearDynamicDataOnBuild = !!i1533[21]
  i1532.m_AtlasWidth = i1533[22]
  i1532.m_AtlasHeight = i1533[23]
  i1532.m_AtlasPadding = i1533[24]
  i1532.m_AtlasRenderMode = i1533[25]
  var i1541 = i1533[26]
  var i1540 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1541.length; i += 1) {
    i1540.add(request.d('UnityEngine.TextCore.GlyphRect', i1541[i + 0]));
  }
  i1532.m_UsedGlyphRects = i1540
  var i1543 = i1533[27]
  var i1542 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1543.length; i += 1) {
    i1542.add(request.d('UnityEngine.TextCore.GlyphRect', i1543[i + 0]));
  }
  i1532.m_FreeGlyphRects = i1542
  i1532.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i1533[28], i1532.m_FontFeatureTable)
  i1532.m_ShouldReimportFontFeatures = !!i1533[29]
  var i1545 = i1533[30]
  var i1544 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1545.length; i += 2) {
  request.r(i1545[i + 0], i1545[i + 1], 1, i1544, '')
  }
  i1532.m_FallbackFontAssetTable = i1544
  var i1547 = i1533[31]
  var i1546 = []
  for(var i = 0; i < i1547.length; i += 1) {
    i1546.push( request.d('TMPro.TMP_FontWeightPair', i1547[i + 0]) );
  }
  i1532.m_FontWeightTable = i1546
  var i1549 = i1533[32]
  var i1548 = []
  for(var i = 0; i < i1549.length; i += 1) {
    i1548.push( request.d('TMPro.TMP_FontWeightPair', i1549[i + 0]) );
  }
  i1532.fontWeights = i1548
  i1532.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i1533[33], i1532.m_fontInfo)
  var i1551 = i1533[34]
  var i1550 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i1551.length; i += 1) {
    i1550.add(request.d('TMPro.TMP_Glyph', i1551[i + 0]));
  }
  i1532.m_glyphInfoList = i1550
  i1532.m_KerningTable = request.d('TMPro.KerningTable', i1533[35], i1532.m_KerningTable)
  var i1553 = i1533[36]
  var i1552 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1553.length; i += 2) {
  request.r(i1553[i + 0], i1553[i + 1], 1, i1552, '')
  }
  i1532.fallbackFontAssets = i1552
  i1532.m_Version = i1533[37]
  i1532.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1533[38], i1532.m_FaceInfo)
  request.r(i1533[39], i1533[40], 0, i1532, 'm_Material')
  return i1532
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i1554 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i1555 = data
  i1554.sourceFontFileName = i1555[0]
  i1554.sourceFontFileGUID = i1555[1]
  i1554.faceIndex = i1555[2]
  i1554.pointSizeSamplingMode = i1555[3]
  i1554.pointSize = i1555[4]
  i1554.padding = i1555[5]
  i1554.paddingMode = i1555[6]
  i1554.packingMode = i1555[7]
  i1554.atlasWidth = i1555[8]
  i1554.atlasHeight = i1555[9]
  i1554.characterSetSelectionMode = i1555[10]
  i1554.characterSequence = i1555[11]
  i1554.referencedFontAssetGUID = i1555[12]
  i1554.referencedTextAssetGUID = i1555[13]
  i1554.fontStyle = i1555[14]
  i1554.fontStyleModifier = i1555[15]
  i1554.renderMode = i1555[16]
  i1554.includeFontFeatures = !!i1555[17]
  return i1554
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i1558 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i1559 = data
  i1558.m_Index = i1559[0]
  i1558.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1559[1], i1558.m_Metrics)
  i1558.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1559[2], i1558.m_GlyphRect)
  i1558.m_Scale = i1559[3]
  i1558.m_AtlasIndex = i1559[4]
  i1558.m_ClassDefinitionType = i1559[5]
  return i1558
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i1560 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i1561 = data
  i1560.m_Width = i1561[0]
  i1560.m_Height = i1561[1]
  i1560.m_HorizontalBearingX = i1561[2]
  i1560.m_HorizontalBearingY = i1561[3]
  i1560.m_HorizontalAdvance = i1561[4]
  return i1560
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i1562 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i1563 = data
  i1562.m_X = i1563[0]
  i1562.m_Y = i1563[1]
  i1562.m_Width = i1563[2]
  i1562.m_Height = i1563[3]
  return i1562
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i1566 = root || request.c( 'TMPro.TMP_Character' )
  var i1567 = data
  i1566.m_ElementType = i1567[0]
  i1566.m_Unicode = i1567[1]
  i1566.m_GlyphIndex = i1567[2]
  i1566.m_Scale = i1567[3]
  return i1566
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i1572 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i1573 = data
  var i1575 = i1573[0]
  var i1574 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i1575.length; i += 1) {
    i1574.add(request.d('TMPro.MultipleSubstitutionRecord', i1575[i + 0]));
  }
  i1572.m_MultipleSubstitutionRecords = i1574
  var i1577 = i1573[1]
  var i1576 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i1577.length; i += 1) {
    i1576.add(request.d('TMPro.LigatureSubstitutionRecord', i1577[i + 0]));
  }
  i1572.m_LigatureSubstitutionRecords = i1576
  var i1579 = i1573[2]
  var i1578 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i1579.length; i += 1) {
    i1578.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i1579[i + 0]));
  }
  i1572.m_GlyphPairAdjustmentRecords = i1578
  var i1581 = i1573[3]
  var i1580 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i1581.length; i += 1) {
    i1580.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i1581[i + 0]));
  }
  i1572.m_MarkToBaseAdjustmentRecords = i1580
  var i1583 = i1573[4]
  var i1582 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i1583.length; i += 1) {
    i1582.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i1583[i + 0]));
  }
  i1572.m_MarkToMarkAdjustmentRecords = i1582
  return i1572
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i1586 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i1587 = data
  i1586.m_TargetGlyphID = i1587[0]
  i1586.m_SubstituteGlyphIDs = i1587[1]
  return i1586
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i1590 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i1591 = data
  i1590.m_ComponentGlyphIDs = i1591[0]
  i1590.m_LigatureGlyphID = i1591[1]
  return i1590
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i1594 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i1595 = data
  i1594.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1595[0], i1594.m_FirstAdjustmentRecord)
  i1594.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1595[1], i1594.m_SecondAdjustmentRecord)
  i1594.m_FeatureLookupFlags = i1595[2]
  return i1594
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i1598 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i1599 = data
  i1598.m_BaseGlyphID = i1599[0]
  i1598.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1599[1], i1598.m_BaseGlyphAnchorPoint)
  i1598.m_MarkGlyphID = i1599[2]
  i1598.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1599[3], i1598.m_MarkPositionAdjustment)
  return i1598
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i1602 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i1603 = data
  i1602.m_BaseMarkGlyphID = i1603[0]
  i1602.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1603[1], i1602.m_BaseMarkGlyphAnchorPoint)
  i1602.m_CombiningMarkGlyphID = i1603[2]
  i1602.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1603[3], i1602.m_CombiningMarkPositionAdjustment)
  return i1602
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i1608 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i1609 = data
  request.r(i1609[0], i1609[1], 0, i1608, 'regularTypeface')
  request.r(i1609[2], i1609[3], 0, i1608, 'italicTypeface')
  return i1608
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i1610 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i1611 = data
  i1610.Name = i1611[0]
  i1610.PointSize = i1611[1]
  i1610.Scale = i1611[2]
  i1610.CharacterCount = i1611[3]
  i1610.LineHeight = i1611[4]
  i1610.Baseline = i1611[5]
  i1610.Ascender = i1611[6]
  i1610.CapHeight = i1611[7]
  i1610.Descender = i1611[8]
  i1610.CenterLine = i1611[9]
  i1610.SuperscriptOffset = i1611[10]
  i1610.SubscriptOffset = i1611[11]
  i1610.SubSize = i1611[12]
  i1610.Underline = i1611[13]
  i1610.UnderlineThickness = i1611[14]
  i1610.strikethrough = i1611[15]
  i1610.strikethroughThickness = i1611[16]
  i1610.TabWidth = i1611[17]
  i1610.Padding = i1611[18]
  i1610.AtlasWidth = i1611[19]
  i1610.AtlasHeight = i1611[20]
  return i1610
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i1614 = root || request.c( 'TMPro.TMP_Glyph' )
  var i1615 = data
  i1614.id = i1615[0]
  i1614.x = i1615[1]
  i1614.y = i1615[2]
  i1614.width = i1615[3]
  i1614.height = i1615[4]
  i1614.xOffset = i1615[5]
  i1614.yOffset = i1615[6]
  i1614.xAdvance = i1615[7]
  i1614.scale = i1615[8]
  return i1614
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i1616 = root || request.c( 'TMPro.KerningTable' )
  var i1617 = data
  var i1619 = i1617[0]
  var i1618 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i1619.length; i += 1) {
    i1618.add(request.d('TMPro.KerningPair', i1619[i + 0]));
  }
  i1616.kerningPairs = i1618
  return i1616
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i1622 = root || request.c( 'TMPro.KerningPair' )
  var i1623 = data
  i1622.xOffset = i1623[0]
  i1622.m_FirstGlyph = i1623[1]
  i1622.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1623[2], i1622.m_FirstGlyphAdjustments)
  i1622.m_SecondGlyph = i1623[3]
  i1622.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1623[4], i1622.m_SecondGlyphAdjustments)
  i1622.m_IgnoreSpacingAdjustments = !!i1623[5]
  return i1622
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i1624 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i1625 = data
  i1624.m_FaceIndex = i1625[0]
  i1624.m_FamilyName = i1625[1]
  i1624.m_StyleName = i1625[2]
  i1624.m_PointSize = i1625[3]
  i1624.m_Scale = i1625[4]
  i1624.m_UnitsPerEM = i1625[5]
  i1624.m_LineHeight = i1625[6]
  i1624.m_AscentLine = i1625[7]
  i1624.m_CapLine = i1625[8]
  i1624.m_MeanLine = i1625[9]
  i1624.m_Baseline = i1625[10]
  i1624.m_DescentLine = i1625[11]
  i1624.m_SuperscriptOffset = i1625[12]
  i1624.m_SuperscriptSize = i1625[13]
  i1624.m_SubscriptOffset = i1625[14]
  i1624.m_SubscriptSize = i1625[15]
  i1624.m_UnderlineOffset = i1625[16]
  i1624.m_UnderlineThickness = i1625[17]
  i1624.m_StrikethroughOffset = i1625[18]
  i1624.m_StrikethroughThickness = i1625[19]
  i1624.m_TabWidth = i1625[20]
  return i1624
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i1626 = root || request.c( 'TMPro.TMP_Settings' )
  var i1627 = data
  i1626.assetVersion = i1627[0]
  i1626.m_TextWrappingMode = i1627[1]
  i1626.m_enableKerning = !!i1627[2]
  var i1629 = i1627[3]
  var i1628 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i1629.length; i += 1) {
    i1628.add(i1629[i + 0]);
  }
  i1626.m_ActiveFontFeatures = i1628
  i1626.m_enableExtraPadding = !!i1627[4]
  i1626.m_enableTintAllSprites = !!i1627[5]
  i1626.m_enableParseEscapeCharacters = !!i1627[6]
  i1626.m_EnableRaycastTarget = !!i1627[7]
  i1626.m_GetFontFeaturesAtRuntime = !!i1627[8]
  i1626.m_missingGlyphCharacter = i1627[9]
  i1626.m_ClearDynamicDataOnBuild = !!i1627[10]
  i1626.m_warningsDisabled = !!i1627[11]
  request.r(i1627[12], i1627[13], 0, i1626, 'm_defaultFontAsset')
  i1626.m_defaultFontAssetPath = i1627[14]
  i1626.m_defaultFontSize = i1627[15]
  i1626.m_defaultAutoSizeMinRatio = i1627[16]
  i1626.m_defaultAutoSizeMaxRatio = i1627[17]
  i1626.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i1627[18], i1627[19] )
  i1626.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i1627[20], i1627[21] )
  i1626.m_autoSizeTextContainer = !!i1627[22]
  i1626.m_IsTextObjectScaleStatic = !!i1627[23]
  var i1631 = i1627[24]
  var i1630 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1631.length; i += 2) {
  request.r(i1631[i + 0], i1631[i + 1], 1, i1630, '')
  }
  i1626.m_fallbackFontAssets = i1630
  i1626.m_matchMaterialPreset = !!i1627[25]
  i1626.m_HideSubTextObjects = !!i1627[26]
  request.r(i1627[27], i1627[28], 0, i1626, 'm_defaultSpriteAsset')
  i1626.m_defaultSpriteAssetPath = i1627[29]
  i1626.m_enableEmojiSupport = !!i1627[30]
  i1626.m_MissingCharacterSpriteUnicode = i1627[31]
  var i1633 = i1627[32]
  var i1632 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i1633.length; i += 2) {
  request.r(i1633[i + 0], i1633[i + 1], 1, i1632, '')
  }
  i1626.m_EmojiFallbackTextAssets = i1632
  i1626.m_defaultColorGradientPresetsPath = i1627[33]
  request.r(i1627[34], i1627[35], 0, i1626, 'm_defaultStyleSheet')
  i1626.m_StyleSheetsResourcePath = i1627[36]
  request.r(i1627[37], i1627[38], 0, i1626, 'm_leadingCharacters')
  request.r(i1627[39], i1627[40], 0, i1626, 'm_followingCharacters')
  i1626.m_UseModernHangulLineBreakingRules = !!i1627[41]
  return i1626
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i1636 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i1637 = data
  i1636.m_GlyphIndex = i1637[0]
  i1636.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i1637[1], i1636.m_GlyphValueRecord)
  return i1636
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i1638 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i1639 = data
  i1638.m_XPlacement = i1639[0]
  i1638.m_YPlacement = i1639[1]
  i1638.m_XAdvance = i1639[2]
  i1638.m_YAdvance = i1639[3]
  return i1638
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i1640 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i1641 = data
  request.r(i1641[0], i1641[1], 0, i1640, 'spriteSheet')
  var i1643 = i1641[2]
  var i1642 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i1643.length; i += 1) {
    i1642.add(request.d('TMPro.TMP_Sprite', i1643[i + 0]));
  }
  i1640.spriteInfoList = i1642
  var i1645 = i1641[3]
  var i1644 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i1645.length; i += 2) {
  request.r(i1645[i + 0], i1645[i + 1], 1, i1644, '')
  }
  i1640.fallbackSpriteAssets = i1644
  var i1647 = i1641[4]
  var i1646 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i1647.length; i += 1) {
    i1646.add(request.d('TMPro.TMP_SpriteCharacter', i1647[i + 0]));
  }
  i1640.m_SpriteCharacterTable = i1646
  var i1649 = i1641[5]
  var i1648 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i1649.length; i += 1) {
    i1648.add(request.d('TMPro.TMP_SpriteGlyph', i1649[i + 0]));
  }
  i1640.m_GlyphTable = i1648
  i1640.m_Version = i1641[6]
  i1640.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1641[7], i1640.m_FaceInfo)
  request.r(i1641[8], i1641[9], 0, i1640, 'm_Material')
  return i1640
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i1652 = root || request.c( 'TMPro.TMP_Sprite' )
  var i1653 = data
  i1652.name = i1653[0]
  i1652.hashCode = i1653[1]
  i1652.unicode = i1653[2]
  i1652.pivot = new pc.Vec2( i1653[3], i1653[4] )
  request.r(i1653[5], i1653[6], 0, i1652, 'sprite')
  i1652.id = i1653[7]
  i1652.x = i1653[8]
  i1652.y = i1653[9]
  i1652.width = i1653[10]
  i1652.height = i1653[11]
  i1652.xOffset = i1653[12]
  i1652.yOffset = i1653[13]
  i1652.xAdvance = i1653[14]
  i1652.scale = i1653[15]
  return i1652
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i1658 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i1659 = data
  i1658.m_Name = i1659[0]
  i1658.m_ElementType = i1659[1]
  i1658.m_Unicode = i1659[2]
  i1658.m_GlyphIndex = i1659[3]
  i1658.m_Scale = i1659[4]
  return i1658
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i1662 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i1663 = data
  request.r(i1663[0], i1663[1], 0, i1662, 'sprite')
  i1662.m_Index = i1663[2]
  i1662.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1663[3], i1662.m_Metrics)
  i1662.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1663[4], i1662.m_GlyphRect)
  i1662.m_Scale = i1663[5]
  i1662.m_AtlasIndex = i1663[6]
  i1662.m_ClassDefinitionType = i1663[7]
  return i1662
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i1664 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i1665 = data
  var i1667 = i1665[0]
  var i1666 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i1667.length; i += 1) {
    i1666.add(request.d('TMPro.TMP_Style', i1667[i + 0]));
  }
  i1664.m_StyleList = i1666
  return i1664
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i1670 = root || request.c( 'TMPro.TMP_Style' )
  var i1671 = data
  i1670.m_Name = i1671[0]
  i1670.m_HashCode = i1671[1]
  i1670.m_OpeningDefinition = i1671[2]
  i1670.m_ClosingDefinition = i1671[3]
  i1670.m_OpeningTagArray = i1671[4]
  i1670.m_ClosingTagArray = i1671[5]
  return i1670
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1672 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1673 = data
  var i1675 = i1673[0]
  var i1674 = []
  for(var i = 0; i < i1675.length; i += 1) {
    i1674.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1675[i + 0]) );
  }
  i1672.files = i1674
  i1672.componentToPrefabIds = i1673[1]
  return i1672
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1678 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1679 = data
  i1678.path = i1679[0]
  request.r(i1679[1], i1679[2], 0, i1678, 'unityObject')
  return i1678
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1680 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1681 = data
  var i1683 = i1681[0]
  var i1682 = []
  for(var i = 0; i < i1683.length; i += 1) {
    i1682.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1683[i + 0]) );
  }
  i1680.scriptsExecutionOrder = i1682
  var i1685 = i1681[1]
  var i1684 = []
  for(var i = 0; i < i1685.length; i += 1) {
    i1684.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1685[i + 0]) );
  }
  i1680.sortingLayers = i1684
  var i1687 = i1681[2]
  var i1686 = []
  for(var i = 0; i < i1687.length; i += 1) {
    i1686.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1687[i + 0]) );
  }
  i1680.cullingLayers = i1686
  i1680.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1681[3], i1680.timeSettings)
  i1680.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1681[4], i1680.physicsSettings)
  i1680.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1681[5], i1680.physics2DSettings)
  i1680.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1681[6], i1680.qualitySettings)
  i1680.enableRealtimeShadows = !!i1681[7]
  i1680.enableAutoInstancing = !!i1681[8]
  i1680.enableStaticBatching = !!i1681[9]
  i1680.enableDynamicBatching = !!i1681[10]
  i1680.usePreservativeDynamicBatching = !!i1681[11]
  i1680.lightmapEncodingQuality = i1681[12]
  i1680.desiredColorSpace = i1681[13]
  var i1689 = i1681[14]
  var i1688 = []
  for(var i = 0; i < i1689.length; i += 1) {
    i1688.push( i1689[i + 0] );
  }
  i1680.allTags = i1688
  return i1680
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1692 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1693 = data
  i1692.name = i1693[0]
  i1692.value = i1693[1]
  return i1692
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1696 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1697 = data
  i1696.id = i1697[0]
  i1696.name = i1697[1]
  i1696.value = i1697[2]
  return i1696
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1700 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1701 = data
  i1700.id = i1701[0]
  i1700.name = i1701[1]
  return i1700
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1702 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1703 = data
  i1702.fixedDeltaTime = i1703[0]
  i1702.maximumDeltaTime = i1703[1]
  i1702.timeScale = i1703[2]
  i1702.maximumParticleTimestep = i1703[3]
  return i1702
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1704 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1705 = data
  i1704.gravity = new pc.Vec3( i1705[0], i1705[1], i1705[2] )
  i1704.defaultSolverIterations = i1705[3]
  i1704.bounceThreshold = i1705[4]
  i1704.autoSyncTransforms = !!i1705[5]
  i1704.autoSimulation = !!i1705[6]
  var i1707 = i1705[7]
  var i1706 = []
  for(var i = 0; i < i1707.length; i += 1) {
    i1706.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1707[i + 0]) );
  }
  i1704.collisionMatrix = i1706
  return i1704
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1710 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1711 = data
  i1710.enabled = !!i1711[0]
  i1710.layerId = i1711[1]
  i1710.otherLayerId = i1711[2]
  return i1710
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1712 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1713 = data
  request.r(i1713[0], i1713[1], 0, i1712, 'material')
  i1712.gravity = new pc.Vec2( i1713[2], i1713[3] )
  i1712.positionIterations = i1713[4]
  i1712.velocityIterations = i1713[5]
  i1712.velocityThreshold = i1713[6]
  i1712.maxLinearCorrection = i1713[7]
  i1712.maxAngularCorrection = i1713[8]
  i1712.maxTranslationSpeed = i1713[9]
  i1712.maxRotationSpeed = i1713[10]
  i1712.baumgarteScale = i1713[11]
  i1712.baumgarteTOIScale = i1713[12]
  i1712.timeToSleep = i1713[13]
  i1712.linearSleepTolerance = i1713[14]
  i1712.angularSleepTolerance = i1713[15]
  i1712.defaultContactOffset = i1713[16]
  i1712.autoSimulation = !!i1713[17]
  i1712.queriesHitTriggers = !!i1713[18]
  i1712.queriesStartInColliders = !!i1713[19]
  i1712.callbacksOnDisable = !!i1713[20]
  i1712.reuseCollisionCallbacks = !!i1713[21]
  i1712.autoSyncTransforms = !!i1713[22]
  var i1715 = i1713[23]
  var i1714 = []
  for(var i = 0; i < i1715.length; i += 1) {
    i1714.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1715[i + 0]) );
  }
  i1712.collisionMatrix = i1714
  return i1712
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1718 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1719 = data
  i1718.enabled = !!i1719[0]
  i1718.layerId = i1719[1]
  i1718.otherLayerId = i1719[2]
  return i1718
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1720 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1721 = data
  var i1723 = i1721[0]
  var i1722 = []
  for(var i = 0; i < i1723.length; i += 1) {
    i1722.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1723[i + 0]) );
  }
  i1720.qualityLevels = i1722
  var i1725 = i1721[1]
  var i1724 = []
  for(var i = 0; i < i1725.length; i += 1) {
    i1724.push( i1725[i + 0] );
  }
  i1720.names = i1724
  i1720.shadows = i1721[2]
  i1720.anisotropicFiltering = i1721[3]
  i1720.antiAliasing = i1721[4]
  i1720.lodBias = i1721[5]
  i1720.shadowCascades = i1721[6]
  i1720.shadowDistance = i1721[7]
  i1720.shadowmaskMode = i1721[8]
  i1720.shadowProjection = i1721[9]
  i1720.shadowResolution = i1721[10]
  i1720.softParticles = !!i1721[11]
  i1720.softVegetation = !!i1721[12]
  i1720.activeColorSpace = i1721[13]
  i1720.desiredColorSpace = i1721[14]
  i1720.masterTextureLimit = i1721[15]
  i1720.maxQueuedFrames = i1721[16]
  i1720.particleRaycastBudget = i1721[17]
  i1720.pixelLightCount = i1721[18]
  i1720.realtimeReflectionProbes = !!i1721[19]
  i1720.shadowCascade2Split = i1721[20]
  i1720.shadowCascade4Split = new pc.Vec3( i1721[21], i1721[22], i1721[23] )
  i1720.streamingMipmapsActive = !!i1721[24]
  i1720.vSyncCount = i1721[25]
  i1720.asyncUploadBufferSize = i1721[26]
  i1720.asyncUploadTimeSlice = i1721[27]
  i1720.billboardsFaceCameraPosition = !!i1721[28]
  i1720.shadowNearPlaneOffset = i1721[29]
  i1720.streamingMipmapsMemoryBudget = i1721[30]
  i1720.maximumLODLevel = i1721[31]
  i1720.streamingMipmapsAddAllCameras = !!i1721[32]
  i1720.streamingMipmapsMaxLevelReduction = i1721[33]
  i1720.streamingMipmapsRenderersPerFrame = i1721[34]
  i1720.resolutionScalingFixedDPIFactor = i1721[35]
  i1720.streamingMipmapsMaxFileIORequests = i1721[36]
  i1720.currentQualityLevel = i1721[37]
  return i1720
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i1728 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i1729 = data
  request.r(i1729[0], i1729[1], 0, i1728, 'm_ObjectArgument')
  i1728.m_ObjectArgumentAssemblyTypeName = i1729[2]
  i1728.m_IntArgument = i1729[3]
  i1728.m_FloatArgument = i1729[4]
  i1728.m_StringArgument = i1729[5]
  i1728.m_BoolArgument = !!i1729[6]
  return i1728
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i1730 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i1731 = data
  i1730.m_XCoordinate = i1731[0]
  i1730.m_YCoordinate = i1731[1]
  return i1730
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i1732 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i1733 = data
  i1732.m_XPositionAdjustment = i1733[0]
  i1732.m_YPositionAdjustment = i1733[1]
  return i1732
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i1734 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i1735 = data
  i1734.xPlacement = i1735[0]
  i1734.yPlacement = i1735[1]
  i1734.xAdvance = i1735[2]
  i1734.yAdvance = i1735[3]
  return i1734
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"30":[31],"32":[31],"33":[31],"34":[31],"35":[31],"36":[31],"37":[38],"39":[2],"40":[41],"42":[41],"43":[41],"44":[41],"45":[41],"46":[41],"47":[48],"49":[48],"50":[48],"51":[48],"52":[48],"53":[48],"54":[48],"55":[48],"56":[48],"57":[48],"58":[48],"59":[48],"60":[48],"61":[2],"62":[63],"64":[65],"66":[65],"8":[7],"67":[2],"68":[13],"69":[70],"71":[2],"72":[73],"74":[5],"75":[8],"76":[7],"77":[63,7],"17":[7,11],"78":[7],"79":[11,7],"80":[63],"81":[11,7],"82":[7],"83":[84],"85":[84],"86":[84],"87":[7],"88":[7],"10":[8],"13":[11,7],"89":[7],"9":[8],"90":[7],"91":[7],"92":[7],"93":[7],"94":[7],"95":[7],"96":[7],"20":[7],"97":[7],"12":[11,7],"98":[7],"99":[7],"15":[7],"100":[7],"101":[11,7],"102":[7],"103":[5],"104":[5],"6":[5],"105":[5],"106":[2],"107":[2]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.RawImage","UnityEngine.UI.Image","UnityEngine.Sprite","UnityEngine.UI.ScrollRect","UnityEngine.UI.Button","TMPro.TextMeshProUGUI","TMPro.TMP_FontAsset","UnityEngine.Material","UnityEngine.UI.Mask","UnityEngine.AudioSource","UnityEngine.AudioClip","UnityEngine.MonoBehaviour","MelonAd.WeaponInventoryPLA","TMPro.TMP_Settings","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.Font","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","MelonAd.CameraFit","MelonAd.CtaOverlay","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","UnityEngine.InputSystem.UI.InputSystemUIInputModule","UnityEngine.InputSystem.UI.TrackedDeviceRaycaster","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.Scrollbar","UnityEngine.UI.Slider","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.60f1";

Deserializers.productName = "SRP_V05";

Deserializers.lunaInitializationTime = "10/12/2026 09:00:17";

Deserializers.lunaDaysRunning = "52.0";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_HuyNQ_RSNM_V09_YenTTH";

Deserializers.lunaAppID = "42071";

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

Deserializers.buildID = "8042fa7c-aa71-4577-983f-9f1114a475ff";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","InputSystem","InputSystem","RunInitialUpdate"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","InputSystem","Plugins","InputForUI","InputSystemProvider","Bootstrap"],["UnityEngine","InputSystem","UI","InputSystemUIInputModule","ResetDefaultActions"],["UnityEngine","InputSystem","InputSystem","RunInitializeInPlayer"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

