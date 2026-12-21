var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i1236 = root || request.c( 'UnityEngine.JointSpring' )
  var i1237 = data
  i1236.spring = i1237[0]
  i1236.damper = i1237[1]
  i1236.targetPosition = i1237[2]
  return i1236
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i1238 = root || request.c( 'UnityEngine.JointMotor' )
  var i1239 = data
  i1238.m_TargetVelocity = i1239[0]
  i1238.m_Force = i1239[1]
  i1238.m_FreeSpin = i1239[2]
  return i1238
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i1240 = root || request.c( 'UnityEngine.JointLimits' )
  var i1241 = data
  i1240.m_Min = i1241[0]
  i1240.m_Max = i1241[1]
  i1240.m_Bounciness = i1241[2]
  i1240.m_BounceMinVelocity = i1241[3]
  i1240.m_ContactDistance = i1241[4]
  i1240.minBounce = i1241[5]
  i1240.maxBounce = i1241[6]
  return i1240
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i1242 = root || request.c( 'UnityEngine.JointDrive' )
  var i1243 = data
  i1242.m_PositionSpring = i1243[0]
  i1242.m_PositionDamper = i1243[1]
  i1242.m_MaximumForce = i1243[2]
  i1242.m_UseAcceleration = i1243[3]
  return i1242
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i1244 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i1245 = data
  i1244.m_Spring = i1245[0]
  i1244.m_Damper = i1245[1]
  return i1244
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i1246 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i1247 = data
  i1246.m_Limit = i1247[0]
  i1246.m_Bounciness = i1247[1]
  i1246.m_ContactDistance = i1247[2]
  return i1246
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i1248 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i1249 = data
  i1248.m_ExtremumSlip = i1249[0]
  i1248.m_ExtremumValue = i1249[1]
  i1248.m_AsymptoteSlip = i1249[2]
  i1248.m_AsymptoteValue = i1249[3]
  i1248.m_Stiffness = i1249[4]
  return i1248
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i1250 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i1251 = data
  i1250.m_LowerAngle = i1251[0]
  i1250.m_UpperAngle = i1251[1]
  return i1250
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i1252 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i1253 = data
  i1252.m_MotorSpeed = i1253[0]
  i1252.m_MaximumMotorTorque = i1253[1]
  return i1252
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i1254 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i1255 = data
  i1254.m_DampingRatio = i1255[0]
  i1254.m_Frequency = i1255[1]
  i1254.m_Angle = i1255[2]
  return i1254
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i1256 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i1257 = data
  i1256.m_LowerTranslation = i1257[0]
  i1256.m_UpperTranslation = i1257[1]
  return i1256
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i1258 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i1259 = data
  i1258.name = i1259[0]
  i1258.width = i1259[1]
  i1258.height = i1259[2]
  i1258.mipmapCount = i1259[3]
  i1258.anisoLevel = i1259[4]
  i1258.filterMode = i1259[5]
  i1258.hdr = !!i1259[6]
  i1258.format = i1259[7]
  i1258.wrapMode = i1259[8]
  i1258.alphaIsTransparency = !!i1259[9]
  i1258.alphaSource = i1259[10]
  i1258.graphicsFormat = i1259[11]
  i1258.sRGBTexture = !!i1259[12]
  i1258.desiredColorSpace = i1259[13]
  i1258.wrapU = i1259[14]
  i1258.wrapV = i1259[15]
  return i1258
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i1260 = root || new pc.UnityMaterial()
  var i1261 = data
  i1260.name = i1261[0]
  request.r(i1261[1], i1261[2], 0, i1260, 'shader')
  i1260.renderQueue = i1261[3]
  i1260.enableInstancing = !!i1261[4]
  var i1263 = i1261[5]
  var i1262 = []
  for(var i = 0; i < i1263.length; i += 1) {
    i1262.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i1263[i + 0]) );
  }
  i1260.floatParameters = i1262
  var i1265 = i1261[6]
  var i1264 = []
  for(var i = 0; i < i1265.length; i += 1) {
    i1264.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i1265[i + 0]) );
  }
  i1260.colorParameters = i1264
  var i1267 = i1261[7]
  var i1266 = []
  for(var i = 0; i < i1267.length; i += 1) {
    i1266.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i1267[i + 0]) );
  }
  i1260.vectorParameters = i1266
  var i1269 = i1261[8]
  var i1268 = []
  for(var i = 0; i < i1269.length; i += 1) {
    i1268.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i1269[i + 0]) );
  }
  i1260.textureParameters = i1268
  var i1271 = i1261[9]
  var i1270 = []
  for(var i = 0; i < i1271.length; i += 1) {
    i1270.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i1271[i + 0]) );
  }
  i1260.materialFlags = i1270
  return i1260
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i1274 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i1275 = data
  i1274.name = i1275[0]
  i1274.value = i1275[1]
  return i1274
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i1278 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i1279 = data
  i1278.name = i1279[0]
  i1278.value = new pc.Color(i1279[1], i1279[2], i1279[3], i1279[4])
  return i1278
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i1282 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i1283 = data
  i1282.name = i1283[0]
  i1282.value = new pc.Vec4( i1283[1], i1283[2], i1283[3], i1283[4] )
  return i1282
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i1286 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i1287 = data
  i1286.name = i1287[0]
  request.r(i1287[1], i1287[2], 0, i1286, 'value')
  return i1286
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i1290 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i1291 = data
  i1290.name = i1291[0]
  i1290.enabled = !!i1291[1]
  return i1290
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i1292 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i1293 = data
  i1292.name = i1293[0]
  i1292.index = i1293[1]
  i1292.startup = !!i1293[2]
  return i1292
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i1294 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i1295 = data
  i1294.aspect = i1295[0]
  i1294.orthographic = !!i1295[1]
  i1294.orthographicSize = i1295[2]
  i1294.backgroundColor = new pc.Color(i1295[3], i1295[4], i1295[5], i1295[6])
  i1294.nearClipPlane = i1295[7]
  i1294.farClipPlane = i1295[8]
  i1294.fieldOfView = i1295[9]
  i1294.depth = i1295[10]
  i1294.clearFlags = i1295[11]
  i1294.cullingMask = i1295[12]
  i1294.rect = i1295[13]
  request.r(i1295[14], i1295[15], 0, i1294, 'targetTexture')
  i1294.usePhysicalProperties = !!i1295[16]
  i1294.focalLength = i1295[17]
  i1294.sensorSize = new pc.Vec2( i1295[18], i1295[19] )
  i1294.lensShift = new pc.Vec2( i1295[20], i1295[21] )
  i1294.gateFit = i1295[22]
  i1294.commandBufferCount = i1295[23]
  i1294.cameraType = i1295[24]
  i1294.enabled = !!i1295[25]
  return i1294
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i1296 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i1297 = data
  i1296.name = i1297[0]
  i1296.tagId = i1297[1]
  i1296.enabled = !!i1297[2]
  i1296.isStatic = !!i1297[3]
  i1296.layer = i1297[4]
  return i1296
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i1298 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i1299 = data
  request.r(i1299[0], i1299[1], 0, i1298, 'm_FirstSelected')
  i1298.m_sendNavigationEvents = !!i1299[2]
  i1298.m_DragThreshold = i1299[3]
  return i1298
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i1300 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i1301 = data
  i1300.m_HorizontalAxis = i1301[0]
  i1300.m_VerticalAxis = i1301[1]
  i1300.m_SubmitButton = i1301[2]
  i1300.m_CancelButton = i1301[3]
  i1300.m_InputActionsPerSecond = i1301[4]
  i1300.m_RepeatDelay = i1301[5]
  i1300.m_ForceModuleActive = !!i1301[6]
  i1300.m_SendPointerHoverToParent = !!i1301[7]
  return i1300
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i1302 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i1303 = data
  i1302.pivot = new pc.Vec2( i1303[0], i1303[1] )
  i1302.anchorMin = new pc.Vec2( i1303[2], i1303[3] )
  i1302.anchorMax = new pc.Vec2( i1303[4], i1303[5] )
  i1302.sizeDelta = new pc.Vec2( i1303[6], i1303[7] )
  i1302.anchoredPosition3D = new pc.Vec3( i1303[8], i1303[9], i1303[10] )
  i1302.rotation = new pc.Quat(i1303[11], i1303[12], i1303[13], i1303[14])
  i1302.scale = new pc.Vec3( i1303[15], i1303[16], i1303[17] )
  return i1302
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i1304 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i1305 = data
  i1304.planeDistance = i1305[0]
  i1304.referencePixelsPerUnit = i1305[1]
  i1304.isFallbackOverlay = !!i1305[2]
  i1304.renderMode = i1305[3]
  i1304.renderOrder = i1305[4]
  i1304.sortingLayerName = i1305[5]
  i1304.sortingOrder = i1305[6]
  i1304.scaleFactor = i1305[7]
  request.r(i1305[8], i1305[9], 0, i1304, 'worldCamera')
  i1304.overrideSorting = !!i1305[10]
  i1304.pixelPerfect = !!i1305[11]
  i1304.targetDisplay = i1305[12]
  i1304.overridePixelPerfect = !!i1305[13]
  i1304.enabled = !!i1305[14]
  return i1304
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i1306 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i1307 = data
  i1306.m_IgnoreReversedGraphics = !!i1307[0]
  i1306.m_BlockingObjects = i1307[1]
  i1306.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i1307[2] )
  return i1306
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i1308 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i1309 = data
  i1308.m_UiScaleMode = i1309[0]
  i1308.m_ReferencePixelsPerUnit = i1309[1]
  i1308.m_ScaleFactor = i1309[2]
  i1308.m_ReferenceResolution = new pc.Vec2( i1309[3], i1309[4] )
  i1308.m_ScreenMatchMode = i1309[5]
  i1308.m_MatchWidthOrHeight = i1309[6]
  i1308.m_PhysicalUnit = i1309[7]
  i1308.m_FallbackScreenDPI = i1309[8]
  i1308.m_DefaultSpriteDPI = i1309[9]
  i1308.m_DynamicPixelsPerUnit = i1309[10]
  i1308.m_PresetInfoIsWorld = !!i1309[11]
  return i1308
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i1310 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i1311 = data
  i1310.cullTransparentMesh = !!i1311[0]
  return i1310
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i1312 = root || request.c( 'UnityEngine.UI.Image' )
  var i1313 = data
  request.r(i1313[0], i1313[1], 0, i1312, 'm_Sprite')
  i1312.m_Type = i1313[2]
  i1312.m_PreserveAspect = !!i1313[3]
  i1312.m_FillCenter = !!i1313[4]
  i1312.m_FillMethod = i1313[5]
  i1312.m_FillAmount = i1313[6]
  i1312.m_FillClockwise = !!i1313[7]
  i1312.m_FillOrigin = i1313[8]
  i1312.m_UseSpriteMesh = !!i1313[9]
  i1312.m_PixelsPerUnitMultiplier = i1313[10]
  request.r(i1313[11], i1313[12], 0, i1312, 'm_Material')
  i1312.m_Maskable = !!i1313[13]
  i1312.m_Color = new pc.Color(i1313[14], i1313[15], i1313[16], i1313[17])
  i1312.m_RaycastTarget = !!i1313[18]
  i1312.m_RaycastPadding = new pc.Vec4( i1313[19], i1313[20], i1313[21], i1313[22] )
  return i1312
}

Deserializers["ScreenPressListener"] = function (request, data, root) {
  var i1314 = root || request.c( 'ScreenPressListener' )
  var i1315 = data
  request.r(i1315[0], i1315[1], 0, i1314, 'luna')
  return i1314
}

Deserializers["ChristmasGameplayInput"] = function (request, data, root) {
  var i1316 = root || request.c( 'ChristmasGameplayInput' )
  var i1317 = data
  request.r(i1317[0], i1317[1], 0, i1316, 'gameplay')
  return i1316
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i1318 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i1319 = data
  request.r(i1319[0], i1319[1], 0, i1318, 'animatorController')
  request.r(i1319[2], i1319[3], 0, i1318, 'avatar')
  i1318.updateMode = i1319[4]
  i1318.hasTransformHierarchy = !!i1319[5]
  i1318.applyRootMotion = !!i1319[6]
  var i1321 = i1319[7]
  var i1320 = []
  for(var i = 0; i < i1321.length; i += 2) {
  request.r(i1321[i + 0], i1321[i + 1], 2, i1320, '')
  }
  i1318.humanBones = i1320
  i1318.enabled = !!i1319[8]
  return i1318
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i1324 = root || request.c( 'UnityEngine.UI.Button' )
  var i1325 = data
  i1324.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i1325[0], i1324.m_OnClick)
  i1324.m_Navigation = request.d('UnityEngine.UI.Navigation', i1325[1], i1324.m_Navigation)
  i1324.m_Transition = i1325[2]
  i1324.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1325[3], i1324.m_Colors)
  i1324.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1325[4], i1324.m_SpriteState)
  i1324.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1325[5], i1324.m_AnimationTriggers)
  i1324.m_Interactable = !!i1325[6]
  request.r(i1325[7], i1325[8], 0, i1324, 'm_TargetGraphic')
  return i1324
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i1326 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i1327 = data
  i1326.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1327[0], i1326.m_PersistentCalls)
  return i1326
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i1328 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i1329 = data
  var i1331 = i1329[0]
  var i1330 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i1331.length; i += 1) {
    i1330.add(request.d('UnityEngine.Events.PersistentCall', i1331[i + 0]));
  }
  i1328.m_Calls = i1330
  return i1328
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i1334 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i1335 = data
  request.r(i1335[0], i1335[1], 0, i1334, 'm_Target')
  i1334.m_TargetAssemblyTypeName = i1335[2]
  i1334.m_MethodName = i1335[3]
  i1334.m_Mode = i1335[4]
  i1334.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i1335[5], i1334.m_Arguments)
  i1334.m_CallState = i1335[6]
  return i1334
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i1336 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i1337 = data
  i1336.m_Mode = i1337[0]
  i1336.m_WrapAround = !!i1337[1]
  request.r(i1337[2], i1337[3], 0, i1336, 'm_SelectOnUp')
  request.r(i1337[4], i1337[5], 0, i1336, 'm_SelectOnDown')
  request.r(i1337[6], i1337[7], 0, i1336, 'm_SelectOnLeft')
  request.r(i1337[8], i1337[9], 0, i1336, 'm_SelectOnRight')
  return i1336
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i1338 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i1339 = data
  i1338.m_NormalColor = new pc.Color(i1339[0], i1339[1], i1339[2], i1339[3])
  i1338.m_HighlightedColor = new pc.Color(i1339[4], i1339[5], i1339[6], i1339[7])
  i1338.m_PressedColor = new pc.Color(i1339[8], i1339[9], i1339[10], i1339[11])
  i1338.m_SelectedColor = new pc.Color(i1339[12], i1339[13], i1339[14], i1339[15])
  i1338.m_DisabledColor = new pc.Color(i1339[16], i1339[17], i1339[18], i1339[19])
  i1338.m_ColorMultiplier = i1339[20]
  i1338.m_FadeDuration = i1339[21]
  return i1338
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i1340 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i1341 = data
  request.r(i1341[0], i1341[1], 0, i1340, 'm_HighlightedSprite')
  request.r(i1341[2], i1341[3], 0, i1340, 'm_PressedSprite')
  request.r(i1341[4], i1341[5], 0, i1340, 'm_SelectedSprite')
  request.r(i1341[6], i1341[7], 0, i1340, 'm_DisabledSprite')
  return i1340
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i1342 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i1343 = data
  i1342.m_NormalTrigger = i1343[0]
  i1342.m_HighlightedTrigger = i1343[1]
  i1342.m_PressedTrigger = i1343[2]
  i1342.m_SelectedTrigger = i1343[3]
  i1342.m_DisabledTrigger = i1343[4]
  return i1342
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i1344 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i1345 = data
  request.r(i1345[0], i1345[1], 0, i1344, 'm_Texture')
  i1344.m_UVRect = UnityEngine.Rect.MinMaxRect(i1345[2], i1345[3], i1345[4], i1345[5])
  request.r(i1345[6], i1345[7], 0, i1344, 'm_Material')
  i1344.m_Maskable = !!i1345[8]
  i1344.m_Color = new pc.Color(i1345[9], i1345[10], i1345[11], i1345[12])
  i1344.m_RaycastTarget = !!i1345[13]
  i1344.m_RaycastPadding = new pc.Vec4( i1345[14], i1345[15], i1345[16], i1345[17] )
  return i1344
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i1346 = root || request.c( 'LayoutController' )
  var i1347 = data
  request.r(i1347[0], i1347[1], 0, i1346, 'cam')
  request.r(i1347[2], i1347[3], 0, i1346, 'christmasFrame')
  request.r(i1347[4], i1347[5], 0, i1346, 'hud')
  i1346.volcanoLift = i1347[6]
  i1346.icicleOffset = new pc.Vec2( i1347[7], i1347[8] )
  return i1346
}

Deserializers["LunaController"] = function (request, data, root) {
  var i1348 = root || request.c( 'LunaController' )
  var i1349 = data
  i1348.attackerSkin = i1349[0]
  i1348.icicleSkin = i1349[1]
  i1348.lavaSkin = i1349[2]
  i1348.hammerSkin = i1349[3]
  i1348.cardOne = i1349[4]
  i1348.cardTwo = i1349[5]
  i1348.cardThree = i1349[6]
  request.r(i1349[7], i1349[8], 0, i1348, 'BGM')
  i1348.UseTime = !!i1349[9]
  i1348.TimePlay = i1349[10]
  i1348.LimitClick = !!i1349[11]
  i1348.MaxClick = i1349[12]
  request.r(i1349[13], i1349[14], 0, i1348, 'musicSource')
  var i1351 = i1349[15]
  var i1350 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i1351.length; i += 2) {
  request.r(i1351[i + 0], i1351[i + 1], 1, i1350, '')
  }
  i1348.CTA = i1350
  request.r(i1349[16], i1349[17], 0, i1348, 'endCard')
  return i1348
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i1354 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i1355 = data
  request.r(i1355[0], i1355[1], 0, i1354, 'clip')
  request.r(i1355[2], i1355[3], 0, i1354, 'outputAudioMixerGroup')
  i1354.playOnAwake = !!i1355[4]
  i1354.loop = !!i1355[5]
  i1354.time = i1355[6]
  i1354.volume = i1355[7]
  i1354.pitch = i1355[8]
  i1354.enabled = !!i1355[9]
  return i1354
}

Deserializers["ChristmasGameplay"] = function (request, data, root) {
  var i1356 = root || request.c( 'ChristmasGameplay' )
  var i1357 = data
  var i1359 = i1357[0]
  var i1358 = []
  for(var i = 0; i < i1359.length; i += 1) {
    i1358.push( request.d('SPSAppearance', i1359[i + 0]) );
  }
  i1356.characters = i1358
  request.r(i1357[1], i1357[2], 0, i1356, 'attacker')
  request.r(i1357[3], i1357[4], 0, i1356, 'victim')
  request.r(i1357[5], i1357[6], 0, i1356, 'snow')
  request.r(i1357[7], i1357[8], 0, i1356, 'pit')
  request.r(i1357[9], i1357[10], 0, i1356, 'stand')
  request.r(i1357[11], i1357[12], 0, i1356, 'posts')
  request.r(i1357[13], i1357[14], 0, i1356, 'choices')
  request.r(i1357[15], i1357[16], 0, i1356, 'frame')
  request.r(i1357[17], i1357[18], 0, i1356, 'weapon')
  request.r(i1357[19], i1357[20], 0, i1356, 'guide')
  request.r(i1357[21], i1357[22], 0, i1356, 'liquid')
  var i1361 = i1357[23]
  var i1360 = []
  for(var i = 0; i < i1361.length; i += 2) {
  request.r(i1361[i + 0], i1361[i + 1], 2, i1360, '')
  }
  i1356.flakes = i1360
  request.r(i1357[24], i1357[25], 0, i1356, 'tool')
  request.r(i1357[26], i1357[27], 0, i1356, 'liquidFill')
  var i1363 = i1357[28]
  var i1362 = []
  for(var i = 0; i < i1363.length; i += 2) {
  request.r(i1363[i + 0], i1363[i + 1], 2, i1362, '')
  }
  i1356.poolFrames = i1362
  var i1365 = i1357[29]
  var i1364 = []
  for(var i = 0; i < i1365.length; i += 2) {
  request.r(i1365[i + 0], i1365[i + 1], 2, i1364, '')
  }
  i1356.drops = i1364
  request.r(i1357[30], i1357[31], 0, i1356, 'icicle')
  request.r(i1357[32], i1357[33], 0, i1356, 'hammer')
  var i1367 = i1357[34]
  var i1366 = []
  for(var i = 0; i < i1367.length; i += 2) {
  request.r(i1367[i + 0], i1367[i + 1], 2, i1366, '')
  }
  i1356.cards = i1366
  var i1369 = i1357[35]
  var i1368 = []
  for(var i = 0; i < i1369.length; i += 2) {
  request.r(i1369[i + 0], i1369[i + 1], 2, i1368, '')
  }
  i1356.cardPictures = i1368
  var i1371 = i1357[36]
  var i1370 = []
  for(var i = 0; i < i1371.length; i += 2) {
  request.r(i1371[i + 0], i1371[i + 1], 2, i1370, '')
  }
  i1356.cardFaces = i1370
  var i1373 = i1357[37]
  var i1372 = []
  for(var i = 0; i < i1373.length; i += 2) {
  request.r(i1373[i + 0], i1373[i + 1], 2, i1372, '')
  }
  i1356.liquids = i1372
  var i1375 = i1357[38]
  var i1374 = []
  for(var i = 0; i < i1375.length; i += 2) {
  request.r(i1375[i + 0], i1375[i + 1], 2, i1374, '')
  }
  i1356.syringes = i1374
  request.r(i1357[39], i1357[40], 0, i1356, 'cardBack')
  request.r(i1357[41], i1357[42], 0, i1356, 'luna')
  request.r(i1357[43], i1357[44], 0, i1356, 'sound')
  request.r(i1357[45], i1357[46], 0, i1356, 'hit')
  request.r(i1357[47], i1357[48], 0, i1356, 'burn')
  request.r(i1357[49], i1357[50], 0, i1356, 'pick')
  request.r(i1357[51], i1357[52], 0, i1356, 'splash')
  request.r(i1357[53], i1357[54], 0, i1356, 'acid')
  request.r(i1357[55], i1357[56], 0, i1356, 'worldCamera')
  request.r(i1357[57], i1357[58], 0, i1356, 'handAnimation')
  request.r(i1357[59], i1357[60], 0, i1356, 'choiceAnimation')
  request.r(i1357[61], i1357[62], 0, i1356, 'hammerHit')
  return i1356
}

Deserializers["SPSAppearance"] = function (request, data, root) {
  var i1378 = root || request.c( 'SPSAppearance' )
  var i1379 = data
  request.r(i1379[0], i1379[1], 0, i1378, 'foreground')
  request.r(i1379[2], i1379[3], 0, i1378, 'elfPortrait')
  request.r(i1379[4], i1379[5], 0, i1378, 'santaPortrait')
  request.r(i1379[6], i1379[7], 0, i1378, 'head')
  request.r(i1379[8], i1379[9], 0, i1378, 'body')
  request.r(i1379[10], i1379[11], 0, i1378, 'leftArm')
  request.r(i1379[12], i1379[13], 0, i1378, 'rightArm')
  request.r(i1379[14], i1379[15], 0, i1378, 'leftLeg')
  request.r(i1379[16], i1379[17], 0, i1378, 'rightLeg')
  i1378.headInset = i1379[18]
  var i1381 = i1379[19]
  var i1380 = []
  for(var i = 0; i < i1381.length; i += 2) {
  request.r(i1381[i + 0], i1381[i + 1], 2, i1380, '')
  }
  i1378.santaClothing = i1380
  var i1383 = i1379[20]
  var i1382 = []
  for(var i = 0; i < i1383.length; i += 2) {
  request.r(i1383[i + 0], i1383[i + 1], 2, i1382, '')
  }
  i1378.elfClothing = i1382
  i1378.beardAnchor = new pc.Vec2( i1379[21], i1379[22] )
  i1378.beardSize = new pc.Vec2( i1379[23], i1379[24] )
  i1378.brimAnchor = new pc.Vec2( i1379[25], i1379[26] )
  i1378.elfBrimOffsetX = i1379[27]
  i1378.santaBrimDrop = i1379[28]
  i1378.earBounds = new pc.Vec4( i1379[29], i1379[30], i1379[31], i1379[32] )
  var i1385 = i1379[33]
  var i1384 = []
  for(var i = 0; i < i1385.length; i += 4) {
    i1384.push( new pc.Vec4( i1385[i + 0], i1385[i + 1], i1385[i + 2], i1385[i + 3] ) );
  }
  i1378.detailRegions = i1384
  i1378.raisedEyes = new pc.Vec4( i1379[34], i1379[35], i1379[36], i1379[37] )
  i1378.hasRaisedEyes = !!i1379[38]
  return i1378
}

Deserializers["ChristmasWorldSprite"] = function (request, data, root) {
  var i1398 = root || request.c( 'ChristmasWorldSprite' )
  var i1399 = data
  request.r(i1399[0], i1399[1], 0, i1398, 'visual')
  request.r(i1399[2], i1399[3], 0, i1398, 'solid')
  i1398.preserveAspect = !!i1399[4]
  return i1398
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i1400 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i1401 = data
  i1400.color = new pc.Color(i1401[0], i1401[1], i1401[2], i1401[3])
  request.r(i1401[4], i1401[5], 0, i1400, 'sprite')
  i1400.flipX = !!i1401[6]
  i1400.flipY = !!i1401[7]
  i1400.drawMode = i1401[8]
  i1400.size = new pc.Vec2( i1401[9], i1401[10] )
  i1400.tileMode = i1401[11]
  i1400.adaptiveModeThreshold = i1401[12]
  i1400.maskInteraction = i1401[13]
  i1400.spriteSortPoint = i1401[14]
  i1400.enabled = !!i1401[15]
  request.r(i1401[16], i1401[17], 0, i1400, 'sharedMaterial')
  var i1403 = i1401[18]
  var i1402 = []
  for(var i = 0; i < i1403.length; i += 2) {
  request.r(i1403[i + 0], i1403[i + 1], 2, i1402, '')
  }
  i1400.sharedMaterials = i1402
  i1400.receiveShadows = !!i1401[19]
  i1400.shadowCastingMode = i1401[20]
  i1400.sortingLayerID = i1401[21]
  i1400.sortingOrder = i1401[22]
  i1400.lightmapIndex = i1401[23]
  i1400.lightmapSceneIndex = i1401[24]
  i1400.lightmapScaleOffset = new pc.Vec4( i1401[25], i1401[26], i1401[27], i1401[28] )
  i1400.lightProbeUsage = i1401[29]
  i1400.reflectionProbeUsage = i1401[30]
  return i1400
}

Deserializers["ChristmasActor"] = function (request, data, root) {
  var i1406 = root || request.c( 'ChristmasActor' )
  var i1407 = data
  request.r(i1407[0], i1407[1], 0, i1406, 'head')
  request.r(i1407[2], i1407[3], 0, i1406, 'torso')
  var i1409 = i1407[4]
  var i1408 = []
  for(var i = 0; i < i1409.length; i += 2) {
  request.r(i1409[i + 0], i1409[i + 1], 2, i1408, '')
  }
  i1406.arms = i1408
  var i1411 = i1407[5]
  var i1410 = []
  for(var i = 0; i < i1411.length; i += 2) {
  request.r(i1411[i + 0], i1411[i + 1], 2, i1410, '')
  }
  i1406.legs = i1410
  request.r(i1407[6], i1407[7], 0, i1406, 'face')
  request.r(i1407[8], i1407[9], 0, i1406, 'chest')
  var i1413 = i1407[10]
  var i1412 = []
  for(var i = 0; i < i1413.length; i += 2) {
  request.r(i1413[i + 0], i1413[i + 1], 2, i1412, '')
  }
  i1406.limb = i1412
  request.r(i1407[11], i1407[12], 0, i1406, 'santaHead')
  request.r(i1407[13], i1407[14], 0, i1406, 'elfHead')
  request.r(i1407[15], i1407[16], 0, i1406, 'beard')
  var i1415 = i1407[17]
  var i1414 = []
  for(var i = 0; i < i1415.length; i += 2) {
  request.r(i1415[i + 0], i1415[i + 1], 2, i1414, '')
  }
  i1406.skin = i1414
  request.r(i1407[18], i1407[19], 0, i1406, 'santaHat')
  request.r(i1407[20], i1407[21], 0, i1406, 'elfHat')
  request.r(i1407[22], i1407[23], 0, i1406, 'ears')
  request.r(i1407[24], i1407[25], 0, i1406, 'rightWristRope')
  request.r(i1407[26], i1407[27], 0, i1406, 'leftWristRope')
  return i1406
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i1416 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i1417 = data
  i1416.ambientIntensity = i1417[0]
  i1416.reflectionIntensity = i1417[1]
  i1416.ambientMode = i1417[2]
  i1416.ambientLight = new pc.Color(i1417[3], i1417[4], i1417[5], i1417[6])
  i1416.ambientSkyColor = new pc.Color(i1417[7], i1417[8], i1417[9], i1417[10])
  i1416.ambientGroundColor = new pc.Color(i1417[11], i1417[12], i1417[13], i1417[14])
  i1416.ambientEquatorColor = new pc.Color(i1417[15], i1417[16], i1417[17], i1417[18])
  i1416.fogColor = new pc.Color(i1417[19], i1417[20], i1417[21], i1417[22])
  i1416.fogEndDistance = i1417[23]
  i1416.fogStartDistance = i1417[24]
  i1416.fogDensity = i1417[25]
  i1416.fog = !!i1417[26]
  request.r(i1417[27], i1417[28], 0, i1416, 'skybox')
  i1416.fogMode = i1417[29]
  var i1419 = i1417[30]
  var i1418 = []
  for(var i = 0; i < i1419.length; i += 1) {
    i1418.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i1419[i + 0]) );
  }
  i1416.lightmaps = i1418
  i1416.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i1417[31], i1416.lightProbes)
  i1416.lightmapsMode = i1417[32]
  i1416.mixedBakeMode = i1417[33]
  i1416.environmentLightingMode = i1417[34]
  i1416.ambientProbe = new pc.SphericalHarmonicsL2(i1417[35])
  request.r(i1417[36], i1417[37], 0, i1416, 'customReflection')
  request.r(i1417[38], i1417[39], 0, i1416, 'defaultReflection')
  i1416.defaultReflectionMode = i1417[40]
  i1416.defaultReflectionResolution = i1417[41]
  i1416.sunLightObjectId = i1417[42]
  i1416.pixelLightCount = i1417[43]
  i1416.defaultReflectionHDR = !!i1417[44]
  i1416.hasLightDataAsset = !!i1417[45]
  i1416.hasManualGenerate = !!i1417[46]
  return i1416
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i1422 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i1423 = data
  request.r(i1423[0], i1423[1], 0, i1422, 'lightmapColor')
  request.r(i1423[2], i1423[3], 0, i1422, 'lightmapDirection')
  request.r(i1423[4], i1423[5], 0, i1422, 'shadowMask')
  return i1422
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i1424 = root || new UnityEngine.LightProbes()
  var i1425 = data
  return i1424
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i1432 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i1433 = data
  var i1435 = i1433[0]
  var i1434 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i1435.length; i += 1) {
    i1434.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i1435[i + 0]));
  }
  i1432.ShaderCompilationErrors = i1434
  i1432.name = i1433[1]
  i1432.guid = i1433[2]
  var i1437 = i1433[3]
  var i1436 = []
  for(var i = 0; i < i1437.length; i += 1) {
    i1436.push( i1437[i + 0] );
  }
  i1432.shaderDefinedKeywords = i1436
  var i1439 = i1433[4]
  var i1438 = []
  for(var i = 0; i < i1439.length; i += 1) {
    i1438.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i1439[i + 0]) );
  }
  i1432.passes = i1438
  var i1441 = i1433[5]
  var i1440 = []
  for(var i = 0; i < i1441.length; i += 1) {
    i1440.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i1441[i + 0]) );
  }
  i1432.usePasses = i1440
  var i1443 = i1433[6]
  var i1442 = []
  for(var i = 0; i < i1443.length; i += 1) {
    i1442.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i1443[i + 0]) );
  }
  i1432.defaultParameterValues = i1442
  request.r(i1433[7], i1433[8], 0, i1432, 'unityFallbackShader')
  i1432.readDepth = !!i1433[9]
  i1432.hasDepthOnlyPass = !!i1433[10]
  i1432.isCreatedByShaderGraph = !!i1433[11]
  i1432.disableBatching = !!i1433[12]
  i1432.compiled = !!i1433[13]
  return i1432
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i1446 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i1447 = data
  i1446.shaderName = i1447[0]
  i1446.errorMessage = i1447[1]
  return i1446
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i1452 = root || new pc.UnityShaderPass()
  var i1453 = data
  i1452.id = i1453[0]
  i1452.subShaderIndex = i1453[1]
  i1452.name = i1453[2]
  i1452.passType = i1453[3]
  i1452.grabPassTextureName = i1453[4]
  i1452.usePass = !!i1453[5]
  i1452.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1453[6], i1452.zTest)
  i1452.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1453[7], i1452.zWrite)
  i1452.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1453[8], i1452.culling)
  i1452.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1453[9], i1452.blending)
  i1452.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1453[10], i1452.alphaBlending)
  i1452.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1453[11], i1452.colorWriteMask)
  i1452.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1453[12], i1452.offsetUnits)
  i1452.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1453[13], i1452.offsetFactor)
  i1452.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1453[14], i1452.stencilRef)
  i1452.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1453[15], i1452.stencilReadMask)
  i1452.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1453[16], i1452.stencilWriteMask)
  i1452.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1453[17], i1452.stencilOp)
  i1452.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1453[18], i1452.stencilOpFront)
  i1452.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1453[19], i1452.stencilOpBack)
  var i1455 = i1453[20]
  var i1454 = []
  for(var i = 0; i < i1455.length; i += 1) {
    i1454.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i1455[i + 0]) );
  }
  i1452.tags = i1454
  var i1457 = i1453[21]
  var i1456 = []
  for(var i = 0; i < i1457.length; i += 1) {
    i1456.push( i1457[i + 0] );
  }
  i1452.passDefinedKeywords = i1456
  var i1459 = i1453[22]
  var i1458 = []
  for(var i = 0; i < i1459.length; i += 1) {
    i1458.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i1459[i + 0]) );
  }
  i1452.passDefinedKeywordGroups = i1458
  var i1461 = i1453[23]
  var i1460 = []
  for(var i = 0; i < i1461.length; i += 1) {
    i1460.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1461[i + 0]) );
  }
  i1452.variants = i1460
  var i1463 = i1453[24]
  var i1462 = []
  for(var i = 0; i < i1463.length; i += 1) {
    i1462.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1463[i + 0]) );
  }
  i1452.excludedVariants = i1462
  i1452.hasDepthReader = !!i1453[25]
  return i1452
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i1464 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i1465 = data
  i1464.val = i1465[0]
  i1464.name = i1465[1]
  return i1464
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i1466 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i1467 = data
  i1466.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1467[0], i1466.src)
  i1466.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1467[1], i1466.dst)
  i1466.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1467[2], i1466.op)
  return i1466
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i1468 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i1469 = data
  i1468.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1469[0], i1468.pass)
  i1468.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1469[1], i1468.fail)
  i1468.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1469[2], i1468.zFail)
  i1468.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1469[3], i1468.comp)
  return i1468
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i1472 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i1473 = data
  i1472.name = i1473[0]
  i1472.value = i1473[1]
  return i1472
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i1476 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i1477 = data
  var i1479 = i1477[0]
  var i1478 = []
  for(var i = 0; i < i1479.length; i += 1) {
    i1478.push( i1479[i + 0] );
  }
  i1476.keywords = i1478
  i1476.hasDiscard = !!i1477[1]
  return i1476
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i1482 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i1483 = data
  i1482.passId = i1483[0]
  i1482.subShaderIndex = i1483[1]
  var i1485 = i1483[2]
  var i1484 = []
  for(var i = 0; i < i1485.length; i += 1) {
    i1484.push( i1485[i + 0] );
  }
  i1482.keywords = i1484
  i1482.vertexProgram = i1483[3]
  i1482.fragmentProgram = i1483[4]
  i1482.exportedForWebGl2 = !!i1483[5]
  i1482.readDepth = !!i1483[6]
  return i1482
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i1488 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i1489 = data
  request.r(i1489[0], i1489[1], 0, i1488, 'shader')
  i1488.pass = i1489[2]
  return i1488
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i1492 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i1493 = data
  i1492.name = i1493[0]
  i1492.type = i1493[1]
  i1492.value = new pc.Vec4( i1493[2], i1493[3], i1493[4], i1493[5] )
  i1492.textureValue = i1493[6]
  i1492.shaderPropertyFlag = i1493[7]
  return i1492
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i1494 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i1495 = data
  i1494.name = i1495[0]
  request.r(i1495[1], i1495[2], 0, i1494, 'texture')
  i1494.aabb = i1495[3]
  i1494.vertices = i1495[4]
  i1494.triangles = i1495[5]
  i1494.textureRect = UnityEngine.Rect.MinMaxRect(i1495[6], i1495[7], i1495[8], i1495[9])
  i1494.packedRect = UnityEngine.Rect.MinMaxRect(i1495[10], i1495[11], i1495[12], i1495[13])
  i1494.border = new pc.Vec4( i1495[14], i1495[15], i1495[16], i1495[17] )
  i1494.transparency = i1495[18]
  i1494.bounds = i1495[19]
  i1494.pixelsPerUnit = i1495[20]
  i1494.textureWidth = i1495[21]
  i1494.textureHeight = i1495[22]
  i1494.nativeSize = new pc.Vec2( i1495[23], i1495[24] )
  i1494.pivot = new pc.Vec2( i1495[25], i1495[26] )
  i1494.textureRectOffset = new pc.Vec2( i1495[27], i1495[28] )
  return i1494
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i1496 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i1497 = data
  i1496.name = i1497[0]
  return i1496
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i1498 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i1499 = data
  i1498.name = i1499[0]
  i1498.wrapMode = i1499[1]
  i1498.isLooping = !!i1499[2]
  i1498.length = i1499[3]
  var i1501 = i1499[4]
  var i1500 = []
  for(var i = 0; i < i1501.length; i += 1) {
    i1500.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i1501[i + 0]) );
  }
  i1498.curves = i1500
  var i1503 = i1499[5]
  var i1502 = []
  for(var i = 0; i < i1503.length; i += 1) {
    i1502.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i1503[i + 0]) );
  }
  i1498.events = i1502
  i1498.halfPrecision = !!i1499[6]
  i1498._frameRate = i1499[7]
  i1498.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i1499[8], i1498.localBounds)
  i1498.hasMuscleCurves = !!i1499[9]
  var i1505 = i1499[10]
  var i1504 = []
  for(var i = 0; i < i1505.length; i += 1) {
    i1504.push( i1505[i + 0] );
  }
  i1498.clipMuscleConstant = i1504
  i1498.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i1499[11], i1498.clipBindingConstant)
  return i1498
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i1508 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i1509 = data
  i1508.path = i1509[0]
  i1508.hash = i1509[1]
  i1508.componentType = i1509[2]
  i1508.property = i1509[3]
  i1508.keys = i1509[4]
  var i1511 = i1509[5]
  var i1510 = []
  for(var i = 0; i < i1511.length; i += 1) {
    i1510.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i1511[i + 0]) );
  }
  i1508.objectReferenceKeys = i1510
  return i1508
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i1514 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i1515 = data
  i1514.time = i1515[0]
  request.r(i1515[1], i1515[2], 0, i1514, 'value')
  return i1514
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i1518 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i1519 = data
  i1518.functionName = i1519[0]
  i1518.floatParameter = i1519[1]
  i1518.intParameter = i1519[2]
  i1518.stringParameter = i1519[3]
  request.r(i1519[4], i1519[5], 0, i1518, 'objectReferenceParameter')
  i1518.time = i1519[6]
  return i1518
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i1520 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i1521 = data
  i1520.center = new pc.Vec3( i1521[0], i1521[1], i1521[2] )
  i1520.extends = new pc.Vec3( i1521[3], i1521[4], i1521[5] )
  return i1520
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i1524 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i1525 = data
  var i1527 = i1525[0]
  var i1526 = []
  for(var i = 0; i < i1527.length; i += 1) {
    i1526.push( i1527[i + 0] );
  }
  i1524.genericBindings = i1526
  var i1529 = i1525[1]
  var i1528 = []
  for(var i = 0; i < i1529.length; i += 1) {
    i1528.push( i1529[i + 0] );
  }
  i1524.pptrCurveMapping = i1528
  return i1524
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i1530 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i1531 = data
  i1530.name = i1531[0]
  var i1533 = i1531[1]
  var i1532 = []
  for(var i = 0; i < i1533.length; i += 1) {
    i1532.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i1533[i + 0]) );
  }
  i1530.layers = i1532
  var i1535 = i1531[2]
  var i1534 = []
  for(var i = 0; i < i1535.length; i += 1) {
    i1534.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i1535[i + 0]) );
  }
  i1530.parameters = i1534
  i1530.animationClips = i1531[3]
  i1530.avatarUnsupported = i1531[4]
  return i1530
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i1538 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i1539 = data
  i1538.name = i1539[0]
  i1538.defaultWeight = i1539[1]
  i1538.blendingMode = i1539[2]
  i1538.avatarMask = i1539[3]
  i1538.syncedLayerIndex = i1539[4]
  i1538.syncedLayerAffectsTiming = !!i1539[5]
  i1538.syncedLayers = i1539[6]
  i1538.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1539[7], i1538.stateMachine)
  return i1538
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i1540 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i1541 = data
  i1540.id = i1541[0]
  i1540.name = i1541[1]
  i1540.path = i1541[2]
  var i1543 = i1541[3]
  var i1542 = []
  for(var i = 0; i < i1543.length; i += 1) {
    i1542.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i1543[i + 0]) );
  }
  i1540.states = i1542
  var i1545 = i1541[4]
  var i1544 = []
  for(var i = 0; i < i1545.length; i += 1) {
    i1544.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1545[i + 0]) );
  }
  i1540.machines = i1544
  var i1547 = i1541[5]
  var i1546 = []
  for(var i = 0; i < i1547.length; i += 1) {
    i1546.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1547[i + 0]) );
  }
  i1540.entryStateTransitions = i1546
  var i1549 = i1541[6]
  var i1548 = []
  for(var i = 0; i < i1549.length; i += 1) {
    i1548.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1549[i + 0]) );
  }
  i1540.exitStateTransitions = i1548
  var i1551 = i1541[7]
  var i1550 = []
  for(var i = 0; i < i1551.length; i += 1) {
    i1550.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1551[i + 0]) );
  }
  i1540.anyStateTransitions = i1550
  i1540.defaultStateId = i1541[8]
  return i1540
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i1554 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i1555 = data
  i1554.id = i1555[0]
  i1554.name = i1555[1]
  i1554.cycleOffset = i1555[2]
  i1554.cycleOffsetParameter = i1555[3]
  i1554.cycleOffsetParameterActive = !!i1555[4]
  i1554.mirror = !!i1555[5]
  i1554.mirrorParameter = i1555[6]
  i1554.mirrorParameterActive = !!i1555[7]
  i1554.motionId = i1555[8]
  i1554.nameHash = i1555[9]
  i1554.fullPathHash = i1555[10]
  i1554.speed = i1555[11]
  i1554.speedParameter = i1555[12]
  i1554.speedParameterActive = !!i1555[13]
  i1554.tag = i1555[14]
  i1554.tagHash = i1555[15]
  i1554.writeDefaultValues = !!i1555[16]
  var i1557 = i1555[17]
  var i1556 = []
  for(var i = 0; i < i1557.length; i += 2) {
  request.r(i1557[i + 0], i1557[i + 1], 2, i1556, '')
  }
  i1554.behaviours = i1556
  var i1559 = i1555[18]
  var i1558 = []
  for(var i = 0; i < i1559.length; i += 1) {
    i1558.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1559[i + 0]) );
  }
  i1554.transitions = i1558
  return i1554
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i1564 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i1565 = data
  i1564.fullPath = i1565[0]
  i1564.canTransitionToSelf = !!i1565[1]
  i1564.duration = i1565[2]
  i1564.exitTime = i1565[3]
  i1564.hasExitTime = !!i1565[4]
  i1564.hasFixedDuration = !!i1565[5]
  i1564.interruptionSource = i1565[6]
  i1564.offset = i1565[7]
  i1564.orderedInterruption = !!i1565[8]
  i1564.destinationStateId = i1565[9]
  i1564.isExit = !!i1565[10]
  i1564.mute = !!i1565[11]
  i1564.solo = !!i1565[12]
  var i1567 = i1565[13]
  var i1566 = []
  for(var i = 0; i < i1567.length; i += 1) {
    i1566.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1567[i + 0]) );
  }
  i1564.conditions = i1566
  return i1564
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i1572 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i1573 = data
  i1572.destinationStateId = i1573[0]
  i1572.isExit = !!i1573[1]
  i1572.mute = !!i1573[2]
  i1572.solo = !!i1573[3]
  var i1575 = i1573[4]
  var i1574 = []
  for(var i = 0; i < i1575.length; i += 1) {
    i1574.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1575[i + 0]) );
  }
  i1572.conditions = i1574
  return i1572
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i1578 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i1579 = data
  i1578.defaultBool = !!i1579[0]
  i1578.defaultFloat = i1579[1]
  i1578.defaultInt = i1579[2]
  i1578.name = i1579[3]
  i1578.nameHash = i1579[4]
  i1578.type = i1579[5]
  return i1578
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i1580 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i1581 = data
  i1580.useSafeMode = !!i1581[0]
  i1580.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i1581[1], i1580.safeModeOptions)
  i1580.timeScale = i1581[2]
  i1580.unscaledTimeScale = i1581[3]
  i1580.useSmoothDeltaTime = !!i1581[4]
  i1580.maxSmoothUnscaledTime = i1581[5]
  i1580.rewindCallbackMode = i1581[6]
  i1580.showUnityEditorReport = !!i1581[7]
  i1580.logBehaviour = i1581[8]
  i1580.drawGizmos = !!i1581[9]
  i1580.defaultRecyclable = !!i1581[10]
  i1580.defaultAutoPlay = i1581[11]
  i1580.defaultUpdateType = i1581[12]
  i1580.defaultTimeScaleIndependent = !!i1581[13]
  i1580.defaultEaseType = i1581[14]
  i1580.defaultEaseOvershootOrAmplitude = i1581[15]
  i1580.defaultEasePeriod = i1581[16]
  i1580.defaultAutoKill = !!i1581[17]
  i1580.defaultLoopType = i1581[18]
  i1580.debugMode = !!i1581[19]
  i1580.debugStoreTargetId = !!i1581[20]
  i1580.showPreviewPanel = !!i1581[21]
  i1580.storeSettingsLocation = i1581[22]
  i1580.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i1581[23], i1580.modules)
  i1580.createASMDEF = !!i1581[24]
  i1580.showPlayingTweens = !!i1581[25]
  i1580.showPausedTweens = !!i1581[26]
  return i1580
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i1582 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i1583 = data
  i1582.logBehaviour = i1583[0]
  i1582.nestedTweenFailureBehaviour = i1583[1]
  return i1582
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i1584 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i1585 = data
  i1584.showPanel = !!i1585[0]
  i1584.audioEnabled = !!i1585[1]
  i1584.physicsEnabled = !!i1585[2]
  i1584.physics2DEnabled = !!i1585[3]
  i1584.spriteEnabled = !!i1585[4]
  i1584.uiEnabled = !!i1585[5]
  i1584.textMeshProEnabled = !!i1585[6]
  i1584.tk2DEnabled = !!i1585[7]
  i1584.deAudioEnabled = !!i1585[8]
  i1584.deUnityExtendedEnabled = !!i1585[9]
  i1584.epoOutlineEnabled = !!i1585[10]
  return i1584
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1586 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1587 = data
  var i1589 = i1587[0]
  var i1588 = []
  for(var i = 0; i < i1589.length; i += 1) {
    i1588.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1589[i + 0]) );
  }
  i1586.files = i1588
  i1586.componentToPrefabIds = i1587[1]
  return i1586
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1592 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1593 = data
  i1592.path = i1593[0]
  request.r(i1593[1], i1593[2], 0, i1592, 'unityObject')
  return i1592
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1594 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1595 = data
  var i1597 = i1595[0]
  var i1596 = []
  for(var i = 0; i < i1597.length; i += 1) {
    i1596.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1597[i + 0]) );
  }
  i1594.scriptsExecutionOrder = i1596
  var i1599 = i1595[1]
  var i1598 = []
  for(var i = 0; i < i1599.length; i += 1) {
    i1598.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1599[i + 0]) );
  }
  i1594.sortingLayers = i1598
  var i1601 = i1595[2]
  var i1600 = []
  for(var i = 0; i < i1601.length; i += 1) {
    i1600.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1601[i + 0]) );
  }
  i1594.cullingLayers = i1600
  i1594.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1595[3], i1594.timeSettings)
  i1594.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1595[4], i1594.physicsSettings)
  i1594.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1595[5], i1594.physics2DSettings)
  i1594.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1595[6], i1594.qualitySettings)
  i1594.enableRealtimeShadows = !!i1595[7]
  i1594.enableAutoInstancing = !!i1595[8]
  i1594.enableStaticBatching = !!i1595[9]
  i1594.enableDynamicBatching = !!i1595[10]
  i1594.usePreservativeDynamicBatching = !!i1595[11]
  i1594.lightmapEncodingQuality = i1595[12]
  i1594.desiredColorSpace = i1595[13]
  var i1603 = i1595[14]
  var i1602 = []
  for(var i = 0; i < i1603.length; i += 1) {
    i1602.push( i1603[i + 0] );
  }
  i1594.allTags = i1602
  return i1594
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1606 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1607 = data
  i1606.name = i1607[0]
  i1606.value = i1607[1]
  return i1606
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1610 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1611 = data
  i1610.id = i1611[0]
  i1610.name = i1611[1]
  i1610.value = i1611[2]
  return i1610
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1614 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1615 = data
  i1614.id = i1615[0]
  i1614.name = i1615[1]
  return i1614
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1616 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1617 = data
  i1616.fixedDeltaTime = i1617[0]
  i1616.maximumDeltaTime = i1617[1]
  i1616.timeScale = i1617[2]
  i1616.maximumParticleTimestep = i1617[3]
  return i1616
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1618 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1619 = data
  i1618.gravity = new pc.Vec3( i1619[0], i1619[1], i1619[2] )
  i1618.defaultSolverIterations = i1619[3]
  i1618.bounceThreshold = i1619[4]
  i1618.autoSyncTransforms = !!i1619[5]
  i1618.autoSimulation = !!i1619[6]
  var i1621 = i1619[7]
  var i1620 = []
  for(var i = 0; i < i1621.length; i += 1) {
    i1620.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1621[i + 0]) );
  }
  i1618.collisionMatrix = i1620
  return i1618
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1624 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1625 = data
  i1624.enabled = !!i1625[0]
  i1624.layerId = i1625[1]
  i1624.otherLayerId = i1625[2]
  return i1624
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1626 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1627 = data
  request.r(i1627[0], i1627[1], 0, i1626, 'material')
  i1626.gravity = new pc.Vec2( i1627[2], i1627[3] )
  i1626.positionIterations = i1627[4]
  i1626.velocityIterations = i1627[5]
  i1626.velocityThreshold = i1627[6]
  i1626.maxLinearCorrection = i1627[7]
  i1626.maxAngularCorrection = i1627[8]
  i1626.maxTranslationSpeed = i1627[9]
  i1626.maxRotationSpeed = i1627[10]
  i1626.baumgarteScale = i1627[11]
  i1626.baumgarteTOIScale = i1627[12]
  i1626.timeToSleep = i1627[13]
  i1626.linearSleepTolerance = i1627[14]
  i1626.angularSleepTolerance = i1627[15]
  i1626.defaultContactOffset = i1627[16]
  i1626.autoSimulation = !!i1627[17]
  i1626.queriesHitTriggers = !!i1627[18]
  i1626.queriesStartInColliders = !!i1627[19]
  i1626.callbacksOnDisable = !!i1627[20]
  i1626.reuseCollisionCallbacks = !!i1627[21]
  i1626.autoSyncTransforms = !!i1627[22]
  var i1629 = i1627[23]
  var i1628 = []
  for(var i = 0; i < i1629.length; i += 1) {
    i1628.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1629[i + 0]) );
  }
  i1626.collisionMatrix = i1628
  return i1626
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1632 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1633 = data
  i1632.enabled = !!i1633[0]
  i1632.layerId = i1633[1]
  i1632.otherLayerId = i1633[2]
  return i1632
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1634 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1635 = data
  var i1637 = i1635[0]
  var i1636 = []
  for(var i = 0; i < i1637.length; i += 1) {
    i1636.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1637[i + 0]) );
  }
  i1634.qualityLevels = i1636
  var i1639 = i1635[1]
  var i1638 = []
  for(var i = 0; i < i1639.length; i += 1) {
    i1638.push( i1639[i + 0] );
  }
  i1634.names = i1638
  i1634.shadows = i1635[2]
  i1634.anisotropicFiltering = i1635[3]
  i1634.antiAliasing = i1635[4]
  i1634.lodBias = i1635[5]
  i1634.shadowCascades = i1635[6]
  i1634.shadowDistance = i1635[7]
  i1634.shadowmaskMode = i1635[8]
  i1634.shadowProjection = i1635[9]
  i1634.shadowResolution = i1635[10]
  i1634.softParticles = !!i1635[11]
  i1634.softVegetation = !!i1635[12]
  i1634.activeColorSpace = i1635[13]
  i1634.desiredColorSpace = i1635[14]
  i1634.masterTextureLimit = i1635[15]
  i1634.maxQueuedFrames = i1635[16]
  i1634.particleRaycastBudget = i1635[17]
  i1634.pixelLightCount = i1635[18]
  i1634.realtimeReflectionProbes = !!i1635[19]
  i1634.shadowCascade2Split = i1635[20]
  i1634.shadowCascade4Split = new pc.Vec3( i1635[21], i1635[22], i1635[23] )
  i1634.streamingMipmapsActive = !!i1635[24]
  i1634.vSyncCount = i1635[25]
  i1634.asyncUploadBufferSize = i1635[26]
  i1634.asyncUploadTimeSlice = i1635[27]
  i1634.billboardsFaceCameraPosition = !!i1635[28]
  i1634.shadowNearPlaneOffset = i1635[29]
  i1634.streamingMipmapsMemoryBudget = i1635[30]
  i1634.maximumLODLevel = i1635[31]
  i1634.streamingMipmapsAddAllCameras = !!i1635[32]
  i1634.streamingMipmapsMaxLevelReduction = i1635[33]
  i1634.streamingMipmapsRenderersPerFrame = i1635[34]
  i1634.resolutionScalingFixedDPIFactor = i1635[35]
  i1634.streamingMipmapsMaxFileIORequests = i1635[36]
  i1634.currentQualityLevel = i1635[37]
  return i1634
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i1642 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i1643 = data
  request.r(i1643[0], i1643[1], 0, i1642, 'm_ObjectArgument')
  i1642.m_ObjectArgumentAssemblyTypeName = i1643[2]
  i1642.m_IntArgument = i1643[3]
  i1642.m_FloatArgument = i1643[4]
  i1642.m_StringArgument = i1643[5]
  i1642.m_BoolArgument = !!i1643[6]
  return i1642
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i1646 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i1647 = data
  i1646.mode = i1647[0]
  i1646.parameter = i1647[1]
  i1646.threshold = i1647[2]
  return i1646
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

Deserializers.buildID = "1069a46d-4cb9-49dd-b2d5-1051469d70d5";

Deserializers.runtimeInitializeOnLoadInfos = [[["Unity","PerformanceTesting","PerformanceTest","ResetStaticsOnLoad"],["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["Unity","PerformanceTesting","Data","RunSettings","ResetStaticsOnLoad"],["Unity","PerformanceTesting","PlayerCallbacks","ResetStaticsOnLoad"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

