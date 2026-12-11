var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i1216 = root || request.c( 'UnityEngine.JointSpring' )
  var i1217 = data
  i1216.spring = i1217[0]
  i1216.damper = i1217[1]
  i1216.targetPosition = i1217[2]
  return i1216
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i1218 = root || request.c( 'UnityEngine.JointMotor' )
  var i1219 = data
  i1218.m_TargetVelocity = i1219[0]
  i1218.m_Force = i1219[1]
  i1218.m_FreeSpin = i1219[2]
  return i1218
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i1220 = root || request.c( 'UnityEngine.JointLimits' )
  var i1221 = data
  i1220.m_Min = i1221[0]
  i1220.m_Max = i1221[1]
  i1220.m_Bounciness = i1221[2]
  i1220.m_BounceMinVelocity = i1221[3]
  i1220.m_ContactDistance = i1221[4]
  i1220.minBounce = i1221[5]
  i1220.maxBounce = i1221[6]
  return i1220
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i1222 = root || request.c( 'UnityEngine.JointDrive' )
  var i1223 = data
  i1222.m_PositionSpring = i1223[0]
  i1222.m_PositionDamper = i1223[1]
  i1222.m_MaximumForce = i1223[2]
  i1222.m_UseAcceleration = i1223[3]
  return i1222
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i1224 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i1225 = data
  i1224.m_Spring = i1225[0]
  i1224.m_Damper = i1225[1]
  return i1224
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i1226 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i1227 = data
  i1226.m_Limit = i1227[0]
  i1226.m_Bounciness = i1227[1]
  i1226.m_ContactDistance = i1227[2]
  return i1226
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i1228 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i1229 = data
  i1228.m_ExtremumSlip = i1229[0]
  i1228.m_ExtremumValue = i1229[1]
  i1228.m_AsymptoteSlip = i1229[2]
  i1228.m_AsymptoteValue = i1229[3]
  i1228.m_Stiffness = i1229[4]
  return i1228
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i1230 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i1231 = data
  i1230.m_LowerAngle = i1231[0]
  i1230.m_UpperAngle = i1231[1]
  return i1230
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i1232 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i1233 = data
  i1232.m_MotorSpeed = i1233[0]
  i1232.m_MaximumMotorTorque = i1233[1]
  return i1232
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i1234 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i1235 = data
  i1234.m_DampingRatio = i1235[0]
  i1234.m_Frequency = i1235[1]
  i1234.m_Angle = i1235[2]
  return i1234
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i1236 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i1237 = data
  i1236.m_LowerTranslation = i1237[0]
  i1236.m_UpperTranslation = i1237[1]
  return i1236
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i1238 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i1239 = data
  i1238.name = i1239[0]
  i1238.width = i1239[1]
  i1238.height = i1239[2]
  i1238.mipmapCount = i1239[3]
  i1238.anisoLevel = i1239[4]
  i1238.filterMode = i1239[5]
  i1238.hdr = !!i1239[6]
  i1238.format = i1239[7]
  i1238.wrapMode = i1239[8]
  i1238.alphaIsTransparency = !!i1239[9]
  i1238.alphaSource = i1239[10]
  i1238.graphicsFormat = i1239[11]
  i1238.sRGBTexture = !!i1239[12]
  i1238.desiredColorSpace = i1239[13]
  i1238.wrapU = i1239[14]
  i1238.wrapV = i1239[15]
  return i1238
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i1240 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i1241 = data
  i1240.name = i1241[0]
  i1240.index = i1241[1]
  i1240.startup = !!i1241[2]
  return i1240
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i1242 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i1243 = data
  i1242.aspect = i1243[0]
  i1242.orthographic = !!i1243[1]
  i1242.orthographicSize = i1243[2]
  i1242.backgroundColor = new pc.Color(i1243[3], i1243[4], i1243[5], i1243[6])
  i1242.nearClipPlane = i1243[7]
  i1242.farClipPlane = i1243[8]
  i1242.fieldOfView = i1243[9]
  i1242.depth = i1243[10]
  i1242.clearFlags = i1243[11]
  i1242.cullingMask = i1243[12]
  i1242.rect = i1243[13]
  request.r(i1243[14], i1243[15], 0, i1242, 'targetTexture')
  i1242.usePhysicalProperties = !!i1243[16]
  i1242.focalLength = i1243[17]
  i1242.sensorSize = new pc.Vec2( i1243[18], i1243[19] )
  i1242.lensShift = new pc.Vec2( i1243[20], i1243[21] )
  i1242.gateFit = i1243[22]
  i1242.commandBufferCount = i1243[23]
  i1242.cameraType = i1243[24]
  i1242.enabled = !!i1243[25]
  return i1242
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i1244 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i1245 = data
  i1244.name = i1245[0]
  i1244.tagId = i1245[1]
  i1244.enabled = !!i1245[2]
  i1244.isStatic = !!i1245[3]
  i1244.layer = i1245[4]
  return i1244
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i1246 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i1247 = data
  i1246.pivot = new pc.Vec2( i1247[0], i1247[1] )
  i1246.anchorMin = new pc.Vec2( i1247[2], i1247[3] )
  i1246.anchorMax = new pc.Vec2( i1247[4], i1247[5] )
  i1246.sizeDelta = new pc.Vec2( i1247[6], i1247[7] )
  i1246.anchoredPosition3D = new pc.Vec3( i1247[8], i1247[9], i1247[10] )
  i1246.rotation = new pc.Quat(i1247[11], i1247[12], i1247[13], i1247[14])
  i1246.scale = new pc.Vec3( i1247[15], i1247[16], i1247[17] )
  return i1246
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i1248 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i1249 = data
  i1248.planeDistance = i1249[0]
  i1248.referencePixelsPerUnit = i1249[1]
  i1248.isFallbackOverlay = !!i1249[2]
  i1248.renderMode = i1249[3]
  i1248.renderOrder = i1249[4]
  i1248.sortingLayerName = i1249[5]
  i1248.sortingOrder = i1249[6]
  i1248.scaleFactor = i1249[7]
  request.r(i1249[8], i1249[9], 0, i1248, 'worldCamera')
  i1248.overrideSorting = !!i1249[10]
  i1248.pixelPerfect = !!i1249[11]
  i1248.targetDisplay = i1249[12]
  i1248.overridePixelPerfect = !!i1249[13]
  i1248.enabled = !!i1249[14]
  return i1248
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i1250 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i1251 = data
  i1250.m_UiScaleMode = i1251[0]
  i1250.m_ReferencePixelsPerUnit = i1251[1]
  i1250.m_ScaleFactor = i1251[2]
  i1250.m_ReferenceResolution = new pc.Vec2( i1251[3], i1251[4] )
  i1250.m_ScreenMatchMode = i1251[5]
  i1250.m_MatchWidthOrHeight = i1251[6]
  i1250.m_PhysicalUnit = i1251[7]
  i1250.m_FallbackScreenDPI = i1251[8]
  i1250.m_DefaultSpriteDPI = i1251[9]
  i1250.m_DynamicPixelsPerUnit = i1251[10]
  i1250.m_PresetInfoIsWorld = !!i1251[11]
  return i1250
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i1252 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i1253 = data
  i1252.cullTransparentMesh = !!i1253[0]
  return i1252
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i1254 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i1255 = data
  request.r(i1255[0], i1255[1], 0, i1254, 'm_Texture')
  i1254.m_UVRect = UnityEngine.Rect.MinMaxRect(i1255[2], i1255[3], i1255[4], i1255[5])
  request.r(i1255[6], i1255[7], 0, i1254, 'm_Material')
  i1254.m_Maskable = !!i1255[8]
  i1254.m_Color = new pc.Color(i1255[9], i1255[10], i1255[11], i1255[12])
  i1254.m_RaycastTarget = !!i1255[13]
  i1254.m_RaycastPadding = new pc.Vec4( i1255[14], i1255[15], i1255[16], i1255[17] )
  return i1254
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i1256 = root || request.c( 'UnityEngine.UI.Image' )
  var i1257 = data
  request.r(i1257[0], i1257[1], 0, i1256, 'm_Sprite')
  i1256.m_Type = i1257[2]
  i1256.m_PreserveAspect = !!i1257[3]
  i1256.m_FillCenter = !!i1257[4]
  i1256.m_FillMethod = i1257[5]
  i1256.m_FillAmount = i1257[6]
  i1256.m_FillClockwise = !!i1257[7]
  i1256.m_FillOrigin = i1257[8]
  i1256.m_UseSpriteMesh = !!i1257[9]
  i1256.m_PixelsPerUnitMultiplier = i1257[10]
  request.r(i1257[11], i1257[12], 0, i1256, 'm_Material')
  i1256.m_Maskable = !!i1257[13]
  i1256.m_Color = new pc.Color(i1257[14], i1257[15], i1257[16], i1257[17])
  i1256.m_RaycastTarget = !!i1257[18]
  i1256.m_RaycastPadding = new pc.Vec4( i1257[19], i1257[20], i1257[21], i1257[22] )
  return i1256
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i1258 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i1259 = data
  request.r(i1259[0], i1259[1], 0, i1258, 'clip')
  request.r(i1259[2], i1259[3], 0, i1258, 'outputAudioMixerGroup')
  i1258.playOnAwake = !!i1259[4]
  i1258.loop = !!i1259[5]
  i1258.time = i1259[6]
  i1258.volume = i1259[7]
  i1258.pitch = i1259[8]
  i1258.enabled = !!i1259[9]
  return i1258
}

Deserializers["MelonAd.ControlWhalePLA"] = function (request, data, root) {
  var i1260 = root || request.c( 'MelonAd.ControlWhalePLA' )
  var i1261 = data
  request.r(i1261[0], i1261[1], 0, i1260, 'BGM')
  i1260.targetCount = i1261[2]
  i1260.upgradeAt = i1261[3]
  i1260.whaleSpeed = i1261[4]
  i1260.turnSpeed = i1261[5]
  i1260.whaleScale = i1261[6]
  i1260.charScale = i1261[7]
  i1260.EndTime = i1261[8]
  request.r(i1261[9], i1261[10], 0, i1260, 'canvasRect')
  request.r(i1261[11], i1261[12], 0, i1260, 'world')
  request.r(i1261[13], i1261[14], 0, i1260, 'skyStrip')
  request.r(i1261[15], i1261[16], 0, i1260, 'waterStrip')
  request.r(i1261[17], i1261[18], 0, i1260, 'surfaceLine')
  request.r(i1261[19], i1261[20], 0, i1260, 'weedBackRoot')
  request.r(i1261[21], i1261[22], 0, i1260, 'fishRoot')
  request.r(i1261[23], i1261[24], 0, i1260, 'whaleRoot')
  request.r(i1261[25], i1261[26], 0, i1260, 'charRoot')
  request.r(i1261[27], i1261[28], 0, i1260, 'fxRoot')
  request.r(i1261[29], i1261[30], 0, i1260, 'weedFrontRoot')
  request.r(i1261[31], i1261[32], 0, i1260, 'uiRoot')
  request.r(i1261[33], i1261[34], 0, i1260, 'hud')
  request.r(i1261[35], i1261[36], 0, i1260, 'hudIcon')
  request.r(i1261[37], i1261[38], 0, i1260, 'digitTens')
  request.r(i1261[39], i1261[40], 0, i1260, 'digitOnes')
  request.r(i1261[41], i1261[42], 0, i1260, 'hintControl')
  request.r(i1261[43], i1261[44], 0, i1260, 'hintCatch')
  request.r(i1261[45], i1261[46], 0, i1260, 'joyBase')
  request.r(i1261[47], i1261[48], 0, i1260, 'joyKnob')
  request.r(i1261[49], i1261[50], 0, i1260, 'tutRing')
  request.r(i1261[51], i1261[52], 0, i1260, 'tutKnob')
  request.r(i1261[53], i1261[54], 0, i1260, 'tutHand')
  request.r(i1261[55], i1261[56], 0, i1260, 'upgradePanel')
  request.r(i1261[57], i1261[58], 0, i1260, 'upgradeDim')
  request.r(i1261[59], i1261[60], 0, i1260, 'upgradeCard')
  request.r(i1261[61], i1261[62], 0, i1260, 'upgradeFinger')
  request.r(i1261[63], i1261[64], 0, i1260, 'bgmSource')
  var i1263 = i1261[65]
  var i1262 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.AudioSource')))
  for(var i = 0; i < i1263.length; i += 2) {
  request.r(i1263[i + 0], i1263[i + 1], 1, i1262, '')
  }
  i1260.sfxSources = i1262
  var i1265 = i1261[66]
  var i1264 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Sprite')))
  for(var i = 0; i < i1265.length; i += 2) {
  request.r(i1265[i + 0], i1265[i + 1], 1, i1264, '')
  }
  i1260.skinSprites = i1264
  var i1267 = i1261[67]
  var i1266 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Vector4')))
  for(var i = 0; i < i1267.length; i += 4) {
    i1266.add(new pc.Vec4( i1267[i + 0], i1267[i + 1], i1267[i + 2], i1267[i + 3] ));
  }
  i1260.skinRects = i1266
  i1260.melonSkinChance = i1261[68]
  var i1269 = i1261[69]
  var i1268 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Sprite')))
  for(var i = 0; i < i1269.length; i += 2) {
  request.r(i1269[i + 0], i1269[i + 1], 1, i1268, '')
  }
  i1260.whaleSprites = i1268
  var i1271 = i1261[70]
  var i1270 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Vector4')))
  for(var i = 0; i < i1271.length; i += 4) {
    i1270.add(new pc.Vec4( i1271[i + 0], i1271[i + 1], i1271[i + 2], i1271[i + 3] ));
  }
  i1260.whaleRects = i1270
  var i1273 = i1261[71]
  var i1272 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Sprite')))
  for(var i = 0; i < i1273.length; i += 2) {
  request.r(i1273[i + 0], i1273[i + 1], 1, i1272, '')
  }
  i1260.digits = i1272
  request.r(i1261[72], i1261[73], 0, i1260, 'bloodSprite')
  request.r(i1261[74], i1261[75], 0, i1260, 'bloodChunkSprite')
  request.r(i1261[76], i1261[77], 0, i1260, 'bubbleSprite')
  request.r(i1261[78], i1261[79], 0, i1260, 'fishSprite')
  request.r(i1261[80], i1261[81], 0, i1260, 'weedTall')
  request.r(i1261[82], i1261[83], 0, i1260, 'weedSmallA')
  request.r(i1261[84], i1261[85], 0, i1260, 'weedSmallB')
  request.r(i1261[86], i1261[87], 0, i1260, 'clickSfx')
  request.r(i1261[88], i1261[89], 0, i1260, 'hitSfx')
  request.r(i1261[90], i1261[91], 0, i1260, 'upgradeSfx')
  var i1275 = i1261[92]
  var i1274 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.AudioClip')))
  for(var i = 0; i < i1275.length; i += 2) {
  request.r(i1275[i + 0], i1275[i + 1], 1, i1274, '')
  }
  i1260.deathSfx = i1274
  i1260.bgmVolume = i1261[93]
  i1260.sfxVolume = i1261[94]
  i1260.surfaceY = i1261[95]
  i1260.groundY = i1261[96]
  i1260.minWorldHalf = i1261[97]
  i1260.startMelons = i1261[98]
  i1260.minAlive = i1261[99]
  return i1260
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i1284 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i1285 = data
  i1284.ambientIntensity = i1285[0]
  i1284.reflectionIntensity = i1285[1]
  i1284.ambientMode = i1285[2]
  i1284.ambientLight = new pc.Color(i1285[3], i1285[4], i1285[5], i1285[6])
  i1284.ambientSkyColor = new pc.Color(i1285[7], i1285[8], i1285[9], i1285[10])
  i1284.ambientGroundColor = new pc.Color(i1285[11], i1285[12], i1285[13], i1285[14])
  i1284.ambientEquatorColor = new pc.Color(i1285[15], i1285[16], i1285[17], i1285[18])
  i1284.fogColor = new pc.Color(i1285[19], i1285[20], i1285[21], i1285[22])
  i1284.fogEndDistance = i1285[23]
  i1284.fogStartDistance = i1285[24]
  i1284.fogDensity = i1285[25]
  i1284.fog = !!i1285[26]
  request.r(i1285[27], i1285[28], 0, i1284, 'skybox')
  i1284.fogMode = i1285[29]
  var i1287 = i1285[30]
  var i1286 = []
  for(var i = 0; i < i1287.length; i += 1) {
    i1286.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i1287[i + 0]) );
  }
  i1284.lightmaps = i1286
  i1284.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i1285[31], i1284.lightProbes)
  i1284.lightmapsMode = i1285[32]
  i1284.mixedBakeMode = i1285[33]
  i1284.environmentLightingMode = i1285[34]
  i1284.ambientProbe = new pc.SphericalHarmonicsL2(i1285[35])
  request.r(i1285[36], i1285[37], 0, i1284, 'customReflection')
  request.r(i1285[38], i1285[39], 0, i1284, 'defaultReflection')
  i1284.defaultReflectionMode = i1285[40]
  i1284.defaultReflectionResolution = i1285[41]
  i1284.sunLightObjectId = i1285[42]
  i1284.pixelLightCount = i1285[43]
  i1284.defaultReflectionHDR = !!i1285[44]
  i1284.hasLightDataAsset = !!i1285[45]
  i1284.hasManualGenerate = !!i1285[46]
  return i1284
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i1290 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i1291 = data
  request.r(i1291[0], i1291[1], 0, i1290, 'lightmapColor')
  request.r(i1291[2], i1291[3], 0, i1290, 'lightmapDirection')
  request.r(i1291[4], i1291[5], 0, i1290, 'shadowMask')
  return i1290
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i1292 = root || new UnityEngine.LightProbes()
  var i1293 = data
  return i1292
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i1300 = root || new pc.UnityMaterial()
  var i1301 = data
  i1300.name = i1301[0]
  request.r(i1301[1], i1301[2], 0, i1300, 'shader')
  i1300.renderQueue = i1301[3]
  i1300.enableInstancing = !!i1301[4]
  var i1303 = i1301[5]
  var i1302 = []
  for(var i = 0; i < i1303.length; i += 1) {
    i1302.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i1303[i + 0]) );
  }
  i1300.floatParameters = i1302
  var i1305 = i1301[6]
  var i1304 = []
  for(var i = 0; i < i1305.length; i += 1) {
    i1304.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i1305[i + 0]) );
  }
  i1300.colorParameters = i1304
  var i1307 = i1301[7]
  var i1306 = []
  for(var i = 0; i < i1307.length; i += 1) {
    i1306.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i1307[i + 0]) );
  }
  i1300.vectorParameters = i1306
  var i1309 = i1301[8]
  var i1308 = []
  for(var i = 0; i < i1309.length; i += 1) {
    i1308.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i1309[i + 0]) );
  }
  i1300.textureParameters = i1308
  var i1311 = i1301[9]
  var i1310 = []
  for(var i = 0; i < i1311.length; i += 1) {
    i1310.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i1311[i + 0]) );
  }
  i1300.materialFlags = i1310
  return i1300
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i1314 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i1315 = data
  i1314.name = i1315[0]
  i1314.value = i1315[1]
  return i1314
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i1318 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i1319 = data
  i1318.name = i1319[0]
  i1318.value = new pc.Color(i1319[1], i1319[2], i1319[3], i1319[4])
  return i1318
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i1322 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i1323 = data
  i1322.name = i1323[0]
  i1322.value = new pc.Vec4( i1323[1], i1323[2], i1323[3], i1323[4] )
  return i1322
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i1326 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i1327 = data
  i1326.name = i1327[0]
  request.r(i1327[1], i1327[2], 0, i1326, 'value')
  return i1326
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i1330 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i1331 = data
  i1330.name = i1331[0]
  i1330.enabled = !!i1331[1]
  return i1330
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i1332 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i1333 = data
  var i1335 = i1333[0]
  var i1334 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i1335.length; i += 1) {
    i1334.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i1335[i + 0]));
  }
  i1332.ShaderCompilationErrors = i1334
  i1332.name = i1333[1]
  i1332.guid = i1333[2]
  var i1337 = i1333[3]
  var i1336 = []
  for(var i = 0; i < i1337.length; i += 1) {
    i1336.push( i1337[i + 0] );
  }
  i1332.shaderDefinedKeywords = i1336
  var i1339 = i1333[4]
  var i1338 = []
  for(var i = 0; i < i1339.length; i += 1) {
    i1338.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i1339[i + 0]) );
  }
  i1332.passes = i1338
  var i1341 = i1333[5]
  var i1340 = []
  for(var i = 0; i < i1341.length; i += 1) {
    i1340.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i1341[i + 0]) );
  }
  i1332.usePasses = i1340
  var i1343 = i1333[6]
  var i1342 = []
  for(var i = 0; i < i1343.length; i += 1) {
    i1342.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i1343[i + 0]) );
  }
  i1332.defaultParameterValues = i1342
  request.r(i1333[7], i1333[8], 0, i1332, 'unityFallbackShader')
  i1332.readDepth = !!i1333[9]
  i1332.hasDepthOnlyPass = !!i1333[10]
  i1332.isCreatedByShaderGraph = !!i1333[11]
  i1332.disableBatching = !!i1333[12]
  i1332.compiled = !!i1333[13]
  return i1332
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i1346 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i1347 = data
  i1346.shaderName = i1347[0]
  i1346.errorMessage = i1347[1]
  return i1346
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i1352 = root || new pc.UnityShaderPass()
  var i1353 = data
  i1352.id = i1353[0]
  i1352.subShaderIndex = i1353[1]
  i1352.name = i1353[2]
  i1352.passType = i1353[3]
  i1352.grabPassTextureName = i1353[4]
  i1352.usePass = !!i1353[5]
  i1352.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1353[6], i1352.zTest)
  i1352.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1353[7], i1352.zWrite)
  i1352.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1353[8], i1352.culling)
  i1352.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1353[9], i1352.blending)
  i1352.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1353[10], i1352.alphaBlending)
  i1352.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1353[11], i1352.colorWriteMask)
  i1352.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1353[12], i1352.offsetUnits)
  i1352.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1353[13], i1352.offsetFactor)
  i1352.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1353[14], i1352.stencilRef)
  i1352.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1353[15], i1352.stencilReadMask)
  i1352.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1353[16], i1352.stencilWriteMask)
  i1352.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1353[17], i1352.stencilOp)
  i1352.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1353[18], i1352.stencilOpFront)
  i1352.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1353[19], i1352.stencilOpBack)
  var i1355 = i1353[20]
  var i1354 = []
  for(var i = 0; i < i1355.length; i += 1) {
    i1354.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i1355[i + 0]) );
  }
  i1352.tags = i1354
  var i1357 = i1353[21]
  var i1356 = []
  for(var i = 0; i < i1357.length; i += 1) {
    i1356.push( i1357[i + 0] );
  }
  i1352.passDefinedKeywords = i1356
  var i1359 = i1353[22]
  var i1358 = []
  for(var i = 0; i < i1359.length; i += 1) {
    i1358.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i1359[i + 0]) );
  }
  i1352.passDefinedKeywordGroups = i1358
  var i1361 = i1353[23]
  var i1360 = []
  for(var i = 0; i < i1361.length; i += 1) {
    i1360.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1361[i + 0]) );
  }
  i1352.variants = i1360
  var i1363 = i1353[24]
  var i1362 = []
  for(var i = 0; i < i1363.length; i += 1) {
    i1362.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1363[i + 0]) );
  }
  i1352.excludedVariants = i1362
  i1352.hasDepthReader = !!i1353[25]
  return i1352
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i1364 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i1365 = data
  i1364.val = i1365[0]
  i1364.name = i1365[1]
  return i1364
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i1366 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i1367 = data
  i1366.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1367[0], i1366.src)
  i1366.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1367[1], i1366.dst)
  i1366.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1367[2], i1366.op)
  return i1366
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i1368 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i1369 = data
  i1368.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1369[0], i1368.pass)
  i1368.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1369[1], i1368.fail)
  i1368.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1369[2], i1368.zFail)
  i1368.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1369[3], i1368.comp)
  return i1368
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i1372 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i1373 = data
  i1372.name = i1373[0]
  i1372.value = i1373[1]
  return i1372
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i1376 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i1377 = data
  var i1379 = i1377[0]
  var i1378 = []
  for(var i = 0; i < i1379.length; i += 1) {
    i1378.push( i1379[i + 0] );
  }
  i1376.keywords = i1378
  i1376.hasDiscard = !!i1377[1]
  return i1376
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i1382 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i1383 = data
  i1382.passId = i1383[0]
  i1382.subShaderIndex = i1383[1]
  var i1385 = i1383[2]
  var i1384 = []
  for(var i = 0; i < i1385.length; i += 1) {
    i1384.push( i1385[i + 0] );
  }
  i1382.keywords = i1384
  i1382.vertexProgram = i1383[3]
  i1382.fragmentProgram = i1383[4]
  i1382.exportedForWebGl2 = !!i1383[5]
  i1382.readDepth = !!i1383[6]
  return i1382
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i1388 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i1389 = data
  request.r(i1389[0], i1389[1], 0, i1388, 'shader')
  i1388.pass = i1389[2]
  return i1388
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i1392 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i1393 = data
  i1392.name = i1393[0]
  i1392.type = i1393[1]
  i1392.value = new pc.Vec4( i1393[2], i1393[3], i1393[4], i1393[5] )
  i1392.textureValue = i1393[6]
  i1392.shaderPropertyFlag = i1393[7]
  return i1392
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i1394 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i1395 = data
  i1394.name = i1395[0]
  request.r(i1395[1], i1395[2], 0, i1394, 'texture')
  i1394.aabb = i1395[3]
  i1394.vertices = i1395[4]
  i1394.triangles = i1395[5]
  i1394.textureRect = UnityEngine.Rect.MinMaxRect(i1395[6], i1395[7], i1395[8], i1395[9])
  i1394.packedRect = UnityEngine.Rect.MinMaxRect(i1395[10], i1395[11], i1395[12], i1395[13])
  i1394.border = new pc.Vec4( i1395[14], i1395[15], i1395[16], i1395[17] )
  i1394.transparency = i1395[18]
  i1394.bounds = i1395[19]
  i1394.pixelsPerUnit = i1395[20]
  i1394.textureWidth = i1395[21]
  i1394.textureHeight = i1395[22]
  i1394.nativeSize = new pc.Vec2( i1395[23], i1395[24] )
  i1394.pivot = new pc.Vec2( i1395[25], i1395[26] )
  i1394.textureRectOffset = new pc.Vec2( i1395[27], i1395[28] )
  return i1394
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i1396 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i1397 = data
  i1396.name = i1397[0]
  return i1396
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i1398 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i1399 = data
  i1398.name = i1399[0]
  i1398.ascent = i1399[1]
  i1398.originalLineHeight = i1399[2]
  i1398.fontSize = i1399[3]
  var i1401 = i1399[4]
  var i1400 = []
  for(var i = 0; i < i1401.length; i += 1) {
    i1400.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i1401[i + 0]) );
  }
  i1398.characterInfo = i1400
  request.r(i1399[5], i1399[6], 0, i1398, 'texture')
  i1398.originalFontSize = i1399[7]
  return i1398
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i1404 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i1405 = data
  i1404.index = i1405[0]
  i1404.advance = i1405[1]
  i1404.bearing = i1405[2]
  i1404.glyphWidth = i1405[3]
  i1404.glyphHeight = i1405[4]
  i1404.minX = i1405[5]
  i1404.maxX = i1405[6]
  i1404.minY = i1405[7]
  i1404.maxY = i1405[8]
  i1404.uvBottomLeftX = i1405[9]
  i1404.uvBottomLeftY = i1405[10]
  i1404.uvBottomRightX = i1405[11]
  i1404.uvBottomRightY = i1405[12]
  i1404.uvTopLeftX = i1405[13]
  i1404.uvTopLeftY = i1405[14]
  i1404.uvTopRightX = i1405[15]
  i1404.uvTopRightY = i1405[16]
  return i1404
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i1406 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i1407 = data
  i1406.name = i1407[0]
  i1406.bytes64 = i1407[1]
  i1406.data = i1407[2]
  return i1406
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i1408 = root || request.c( 'TMPro.TMP_Settings' )
  var i1409 = data
  i1408.assetVersion = i1409[0]
  i1408.m_TextWrappingMode = i1409[1]
  i1408.m_enableKerning = !!i1409[2]
  var i1411 = i1409[3]
  var i1410 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i1411.length; i += 1) {
    i1410.add(i1411[i + 0]);
  }
  i1408.m_ActiveFontFeatures = i1410
  i1408.m_enableExtraPadding = !!i1409[4]
  i1408.m_enableTintAllSprites = !!i1409[5]
  i1408.m_enableParseEscapeCharacters = !!i1409[6]
  i1408.m_EnableRaycastTarget = !!i1409[7]
  i1408.m_GetFontFeaturesAtRuntime = !!i1409[8]
  i1408.m_missingGlyphCharacter = i1409[9]
  i1408.m_ClearDynamicDataOnBuild = !!i1409[10]
  i1408.m_warningsDisabled = !!i1409[11]
  request.r(i1409[12], i1409[13], 0, i1408, 'm_defaultFontAsset')
  i1408.m_defaultFontAssetPath = i1409[14]
  i1408.m_defaultFontSize = i1409[15]
  i1408.m_defaultAutoSizeMinRatio = i1409[16]
  i1408.m_defaultAutoSizeMaxRatio = i1409[17]
  i1408.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i1409[18], i1409[19] )
  i1408.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i1409[20], i1409[21] )
  i1408.m_autoSizeTextContainer = !!i1409[22]
  i1408.m_IsTextObjectScaleStatic = !!i1409[23]
  var i1413 = i1409[24]
  var i1412 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1413.length; i += 2) {
  request.r(i1413[i + 0], i1413[i + 1], 1, i1412, '')
  }
  i1408.m_fallbackFontAssets = i1412
  i1408.m_matchMaterialPreset = !!i1409[25]
  i1408.m_HideSubTextObjects = !!i1409[26]
  request.r(i1409[27], i1409[28], 0, i1408, 'm_defaultSpriteAsset')
  i1408.m_defaultSpriteAssetPath = i1409[29]
  i1408.m_enableEmojiSupport = !!i1409[30]
  i1408.m_MissingCharacterSpriteUnicode = i1409[31]
  var i1415 = i1409[32]
  var i1414 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i1415.length; i += 2) {
  request.r(i1415[i + 0], i1415[i + 1], 1, i1414, '')
  }
  i1408.m_EmojiFallbackTextAssets = i1414
  i1408.m_defaultColorGradientPresetsPath = i1409[33]
  request.r(i1409[34], i1409[35], 0, i1408, 'm_defaultStyleSheet')
  i1408.m_StyleSheetsResourcePath = i1409[36]
  request.r(i1409[37], i1409[38], 0, i1408, 'm_leadingCharacters')
  request.r(i1409[39], i1409[40], 0, i1408, 'm_followingCharacters')
  i1408.m_UseModernHangulLineBreakingRules = !!i1409[41]
  return i1408
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i1422 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i1423 = data
  i1422.normalStyle = i1423[0]
  i1422.normalSpacingOffset = i1423[1]
  i1422.boldStyle = i1423[2]
  i1422.boldSpacing = i1423[3]
  i1422.italicStyle = i1423[4]
  i1422.tabSize = i1423[5]
  request.r(i1423[6], i1423[7], 0, i1422, 'atlas')
  i1422.m_SourceFontFileGUID = i1423[8]
  i1422.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i1423[9], i1422.m_CreationSettings)
  request.r(i1423[10], i1423[11], 0, i1422, 'm_SourceFontFile')
  i1422.m_SourceFontFilePath = i1423[12]
  i1422.m_AtlasPopulationMode = i1423[13]
  i1422.InternalDynamicOS = !!i1423[14]
  var i1425 = i1423[15]
  var i1424 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i1425.length; i += 1) {
    i1424.add(request.d('UnityEngine.TextCore.Glyph', i1425[i + 0]));
  }
  i1422.m_GlyphTable = i1424
  var i1427 = i1423[16]
  var i1426 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i1427.length; i += 1) {
    i1426.add(request.d('TMPro.TMP_Character', i1427[i + 0]));
  }
  i1422.m_CharacterTable = i1426
  var i1429 = i1423[17]
  var i1428 = []
  for(var i = 0; i < i1429.length; i += 2) {
  request.r(i1429[i + 0], i1429[i + 1], 2, i1428, '')
  }
  i1422.m_AtlasTextures = i1428
  i1422.m_AtlasTextureIndex = i1423[18]
  i1422.m_IsMultiAtlasTexturesEnabled = !!i1423[19]
  i1422.m_GetFontFeatures = !!i1423[20]
  i1422.m_ClearDynamicDataOnBuild = !!i1423[21]
  i1422.m_AtlasWidth = i1423[22]
  i1422.m_AtlasHeight = i1423[23]
  i1422.m_AtlasPadding = i1423[24]
  i1422.m_AtlasRenderMode = i1423[25]
  var i1431 = i1423[26]
  var i1430 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1431.length; i += 1) {
    i1430.add(request.d('UnityEngine.TextCore.GlyphRect', i1431[i + 0]));
  }
  i1422.m_UsedGlyphRects = i1430
  var i1433 = i1423[27]
  var i1432 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1433.length; i += 1) {
    i1432.add(request.d('UnityEngine.TextCore.GlyphRect', i1433[i + 0]));
  }
  i1422.m_FreeGlyphRects = i1432
  i1422.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i1423[28], i1422.m_FontFeatureTable)
  i1422.m_ShouldReimportFontFeatures = !!i1423[29]
  var i1435 = i1423[30]
  var i1434 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1435.length; i += 2) {
  request.r(i1435[i + 0], i1435[i + 1], 1, i1434, '')
  }
  i1422.m_FallbackFontAssetTable = i1434
  var i1437 = i1423[31]
  var i1436 = []
  for(var i = 0; i < i1437.length; i += 1) {
    i1436.push( request.d('TMPro.TMP_FontWeightPair', i1437[i + 0]) );
  }
  i1422.m_FontWeightTable = i1436
  var i1439 = i1423[32]
  var i1438 = []
  for(var i = 0; i < i1439.length; i += 1) {
    i1438.push( request.d('TMPro.TMP_FontWeightPair', i1439[i + 0]) );
  }
  i1422.fontWeights = i1438
  i1422.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i1423[33], i1422.m_fontInfo)
  var i1441 = i1423[34]
  var i1440 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i1441.length; i += 1) {
    i1440.add(request.d('TMPro.TMP_Glyph', i1441[i + 0]));
  }
  i1422.m_glyphInfoList = i1440
  i1422.m_KerningTable = request.d('TMPro.KerningTable', i1423[35], i1422.m_KerningTable)
  var i1443 = i1423[36]
  var i1442 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1443.length; i += 2) {
  request.r(i1443[i + 0], i1443[i + 1], 1, i1442, '')
  }
  i1422.fallbackFontAssets = i1442
  i1422.m_Version = i1423[37]
  i1422.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1423[38], i1422.m_FaceInfo)
  request.r(i1423[39], i1423[40], 0, i1422, 'm_Material')
  return i1422
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i1444 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i1445 = data
  i1444.sourceFontFileName = i1445[0]
  i1444.sourceFontFileGUID = i1445[1]
  i1444.faceIndex = i1445[2]
  i1444.pointSizeSamplingMode = i1445[3]
  i1444.pointSize = i1445[4]
  i1444.padding = i1445[5]
  i1444.paddingMode = i1445[6]
  i1444.packingMode = i1445[7]
  i1444.atlasWidth = i1445[8]
  i1444.atlasHeight = i1445[9]
  i1444.characterSetSelectionMode = i1445[10]
  i1444.characterSequence = i1445[11]
  i1444.referencedFontAssetGUID = i1445[12]
  i1444.referencedTextAssetGUID = i1445[13]
  i1444.fontStyle = i1445[14]
  i1444.fontStyleModifier = i1445[15]
  i1444.renderMode = i1445[16]
  i1444.includeFontFeatures = !!i1445[17]
  return i1444
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i1448 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i1449 = data
  i1448.m_Index = i1449[0]
  i1448.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1449[1], i1448.m_Metrics)
  i1448.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1449[2], i1448.m_GlyphRect)
  i1448.m_Scale = i1449[3]
  i1448.m_AtlasIndex = i1449[4]
  i1448.m_ClassDefinitionType = i1449[5]
  return i1448
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i1450 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i1451 = data
  i1450.m_Width = i1451[0]
  i1450.m_Height = i1451[1]
  i1450.m_HorizontalBearingX = i1451[2]
  i1450.m_HorizontalBearingY = i1451[3]
  i1450.m_HorizontalAdvance = i1451[4]
  return i1450
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i1452 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i1453 = data
  i1452.m_X = i1453[0]
  i1452.m_Y = i1453[1]
  i1452.m_Width = i1453[2]
  i1452.m_Height = i1453[3]
  return i1452
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i1456 = root || request.c( 'TMPro.TMP_Character' )
  var i1457 = data
  i1456.m_ElementType = i1457[0]
  i1456.m_Unicode = i1457[1]
  i1456.m_GlyphIndex = i1457[2]
  i1456.m_Scale = i1457[3]
  return i1456
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i1462 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i1463 = data
  var i1465 = i1463[0]
  var i1464 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i1465.length; i += 1) {
    i1464.add(request.d('TMPro.MultipleSubstitutionRecord', i1465[i + 0]));
  }
  i1462.m_MultipleSubstitutionRecords = i1464
  var i1467 = i1463[1]
  var i1466 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i1467.length; i += 1) {
    i1466.add(request.d('TMPro.LigatureSubstitutionRecord', i1467[i + 0]));
  }
  i1462.m_LigatureSubstitutionRecords = i1466
  var i1469 = i1463[2]
  var i1468 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i1469.length; i += 1) {
    i1468.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i1469[i + 0]));
  }
  i1462.m_GlyphPairAdjustmentRecords = i1468
  var i1471 = i1463[3]
  var i1470 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i1471.length; i += 1) {
    i1470.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i1471[i + 0]));
  }
  i1462.m_MarkToBaseAdjustmentRecords = i1470
  var i1473 = i1463[4]
  var i1472 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i1473.length; i += 1) {
    i1472.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i1473[i + 0]));
  }
  i1462.m_MarkToMarkAdjustmentRecords = i1472
  return i1462
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i1476 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i1477 = data
  i1476.m_TargetGlyphID = i1477[0]
  i1476.m_SubstituteGlyphIDs = i1477[1]
  return i1476
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i1480 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i1481 = data
  i1480.m_ComponentGlyphIDs = i1481[0]
  i1480.m_LigatureGlyphID = i1481[1]
  return i1480
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i1484 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i1485 = data
  i1484.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1485[0], i1484.m_FirstAdjustmentRecord)
  i1484.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1485[1], i1484.m_SecondAdjustmentRecord)
  i1484.m_FeatureLookupFlags = i1485[2]
  return i1484
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i1486 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i1487 = data
  i1486.m_GlyphIndex = i1487[0]
  i1486.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i1487[1], i1486.m_GlyphValueRecord)
  return i1486
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i1488 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i1489 = data
  i1488.m_XPlacement = i1489[0]
  i1488.m_YPlacement = i1489[1]
  i1488.m_XAdvance = i1489[2]
  i1488.m_YAdvance = i1489[3]
  return i1488
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i1492 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i1493 = data
  i1492.m_BaseGlyphID = i1493[0]
  i1492.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1493[1], i1492.m_BaseGlyphAnchorPoint)
  i1492.m_MarkGlyphID = i1493[2]
  i1492.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1493[3], i1492.m_MarkPositionAdjustment)
  return i1492
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i1496 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i1497 = data
  i1496.m_BaseMarkGlyphID = i1497[0]
  i1496.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1497[1], i1496.m_BaseMarkGlyphAnchorPoint)
  i1496.m_CombiningMarkGlyphID = i1497[2]
  i1496.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1497[3], i1496.m_CombiningMarkPositionAdjustment)
  return i1496
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i1500 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i1501 = data
  request.r(i1501[0], i1501[1], 0, i1500, 'regularTypeface')
  request.r(i1501[2], i1501[3], 0, i1500, 'italicTypeface')
  return i1500
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i1502 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i1503 = data
  i1502.Name = i1503[0]
  i1502.PointSize = i1503[1]
  i1502.Scale = i1503[2]
  i1502.CharacterCount = i1503[3]
  i1502.LineHeight = i1503[4]
  i1502.Baseline = i1503[5]
  i1502.Ascender = i1503[6]
  i1502.CapHeight = i1503[7]
  i1502.Descender = i1503[8]
  i1502.CenterLine = i1503[9]
  i1502.SuperscriptOffset = i1503[10]
  i1502.SubscriptOffset = i1503[11]
  i1502.SubSize = i1503[12]
  i1502.Underline = i1503[13]
  i1502.UnderlineThickness = i1503[14]
  i1502.strikethrough = i1503[15]
  i1502.strikethroughThickness = i1503[16]
  i1502.TabWidth = i1503[17]
  i1502.Padding = i1503[18]
  i1502.AtlasWidth = i1503[19]
  i1502.AtlasHeight = i1503[20]
  return i1502
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i1506 = root || request.c( 'TMPro.TMP_Glyph' )
  var i1507 = data
  i1506.id = i1507[0]
  i1506.x = i1507[1]
  i1506.y = i1507[2]
  i1506.width = i1507[3]
  i1506.height = i1507[4]
  i1506.xOffset = i1507[5]
  i1506.yOffset = i1507[6]
  i1506.xAdvance = i1507[7]
  i1506.scale = i1507[8]
  return i1506
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i1508 = root || request.c( 'TMPro.KerningTable' )
  var i1509 = data
  var i1511 = i1509[0]
  var i1510 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i1511.length; i += 1) {
    i1510.add(request.d('TMPro.KerningPair', i1511[i + 0]));
  }
  i1508.kerningPairs = i1510
  return i1508
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i1514 = root || request.c( 'TMPro.KerningPair' )
  var i1515 = data
  i1514.xOffset = i1515[0]
  i1514.m_FirstGlyph = i1515[1]
  i1514.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1515[2], i1514.m_FirstGlyphAdjustments)
  i1514.m_SecondGlyph = i1515[3]
  i1514.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1515[4], i1514.m_SecondGlyphAdjustments)
  i1514.m_IgnoreSpacingAdjustments = !!i1515[5]
  return i1514
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i1516 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i1517 = data
  i1516.m_FaceIndex = i1517[0]
  i1516.m_FamilyName = i1517[1]
  i1516.m_StyleName = i1517[2]
  i1516.m_PointSize = i1517[3]
  i1516.m_Scale = i1517[4]
  i1516.m_UnitsPerEM = i1517[5]
  i1516.m_LineHeight = i1517[6]
  i1516.m_AscentLine = i1517[7]
  i1516.m_CapLine = i1517[8]
  i1516.m_MeanLine = i1517[9]
  i1516.m_Baseline = i1517[10]
  i1516.m_DescentLine = i1517[11]
  i1516.m_SuperscriptOffset = i1517[12]
  i1516.m_SuperscriptSize = i1517[13]
  i1516.m_SubscriptOffset = i1517[14]
  i1516.m_SubscriptSize = i1517[15]
  i1516.m_UnderlineOffset = i1517[16]
  i1516.m_UnderlineThickness = i1517[17]
  i1516.m_StrikethroughOffset = i1517[18]
  i1516.m_StrikethroughThickness = i1517[19]
  i1516.m_TabWidth = i1517[20]
  return i1516
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i1518 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i1519 = data
  request.r(i1519[0], i1519[1], 0, i1518, 'spriteSheet')
  var i1521 = i1519[2]
  var i1520 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i1521.length; i += 1) {
    i1520.add(request.d('TMPro.TMP_Sprite', i1521[i + 0]));
  }
  i1518.spriteInfoList = i1520
  var i1523 = i1519[3]
  var i1522 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i1523.length; i += 2) {
  request.r(i1523[i + 0], i1523[i + 1], 1, i1522, '')
  }
  i1518.fallbackSpriteAssets = i1522
  var i1525 = i1519[4]
  var i1524 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i1525.length; i += 1) {
    i1524.add(request.d('TMPro.TMP_SpriteCharacter', i1525[i + 0]));
  }
  i1518.m_SpriteCharacterTable = i1524
  var i1527 = i1519[5]
  var i1526 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i1527.length; i += 1) {
    i1526.add(request.d('TMPro.TMP_SpriteGlyph', i1527[i + 0]));
  }
  i1518.m_GlyphTable = i1526
  i1518.m_Version = i1519[6]
  i1518.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1519[7], i1518.m_FaceInfo)
  request.r(i1519[8], i1519[9], 0, i1518, 'm_Material')
  return i1518
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i1530 = root || request.c( 'TMPro.TMP_Sprite' )
  var i1531 = data
  i1530.name = i1531[0]
  i1530.hashCode = i1531[1]
  i1530.unicode = i1531[2]
  i1530.pivot = new pc.Vec2( i1531[3], i1531[4] )
  request.r(i1531[5], i1531[6], 0, i1530, 'sprite')
  i1530.id = i1531[7]
  i1530.x = i1531[8]
  i1530.y = i1531[9]
  i1530.width = i1531[10]
  i1530.height = i1531[11]
  i1530.xOffset = i1531[12]
  i1530.yOffset = i1531[13]
  i1530.xAdvance = i1531[14]
  i1530.scale = i1531[15]
  return i1530
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i1536 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i1537 = data
  i1536.m_Name = i1537[0]
  i1536.m_ElementType = i1537[1]
  i1536.m_Unicode = i1537[2]
  i1536.m_GlyphIndex = i1537[3]
  i1536.m_Scale = i1537[4]
  return i1536
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i1540 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i1541 = data
  request.r(i1541[0], i1541[1], 0, i1540, 'sprite')
  i1540.m_Index = i1541[2]
  i1540.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1541[3], i1540.m_Metrics)
  i1540.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1541[4], i1540.m_GlyphRect)
  i1540.m_Scale = i1541[5]
  i1540.m_AtlasIndex = i1541[6]
  i1540.m_ClassDefinitionType = i1541[7]
  return i1540
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i1542 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i1543 = data
  var i1545 = i1543[0]
  var i1544 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i1545.length; i += 1) {
    i1544.add(request.d('TMPro.TMP_Style', i1545[i + 0]));
  }
  i1542.m_StyleList = i1544
  return i1542
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i1548 = root || request.c( 'TMPro.TMP_Style' )
  var i1549 = data
  i1548.m_Name = i1549[0]
  i1548.m_HashCode = i1549[1]
  i1548.m_OpeningDefinition = i1549[2]
  i1548.m_ClosingDefinition = i1549[3]
  i1548.m_OpeningTagArray = i1549[4]
  i1548.m_ClosingTagArray = i1549[5]
  return i1548
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1550 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1551 = data
  var i1553 = i1551[0]
  var i1552 = []
  for(var i = 0; i < i1553.length; i += 1) {
    i1552.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1553[i + 0]) );
  }
  i1550.files = i1552
  i1550.componentToPrefabIds = i1551[1]
  return i1550
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1556 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1557 = data
  i1556.path = i1557[0]
  request.r(i1557[1], i1557[2], 0, i1556, 'unityObject')
  return i1556
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1558 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1559 = data
  var i1561 = i1559[0]
  var i1560 = []
  for(var i = 0; i < i1561.length; i += 1) {
    i1560.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1561[i + 0]) );
  }
  i1558.scriptsExecutionOrder = i1560
  var i1563 = i1559[1]
  var i1562 = []
  for(var i = 0; i < i1563.length; i += 1) {
    i1562.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1563[i + 0]) );
  }
  i1558.sortingLayers = i1562
  var i1565 = i1559[2]
  var i1564 = []
  for(var i = 0; i < i1565.length; i += 1) {
    i1564.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1565[i + 0]) );
  }
  i1558.cullingLayers = i1564
  i1558.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1559[3], i1558.timeSettings)
  i1558.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1559[4], i1558.physicsSettings)
  i1558.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1559[5], i1558.physics2DSettings)
  i1558.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1559[6], i1558.qualitySettings)
  i1558.enableRealtimeShadows = !!i1559[7]
  i1558.enableAutoInstancing = !!i1559[8]
  i1558.enableStaticBatching = !!i1559[9]
  i1558.enableDynamicBatching = !!i1559[10]
  i1558.usePreservativeDynamicBatching = !!i1559[11]
  i1558.lightmapEncodingQuality = i1559[12]
  i1558.desiredColorSpace = i1559[13]
  var i1567 = i1559[14]
  var i1566 = []
  for(var i = 0; i < i1567.length; i += 1) {
    i1566.push( i1567[i + 0] );
  }
  i1558.allTags = i1566
  return i1558
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1570 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1571 = data
  i1570.name = i1571[0]
  i1570.value = i1571[1]
  return i1570
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1574 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1575 = data
  i1574.id = i1575[0]
  i1574.name = i1575[1]
  i1574.value = i1575[2]
  return i1574
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1578 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1579 = data
  i1578.id = i1579[0]
  i1578.name = i1579[1]
  return i1578
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1580 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1581 = data
  i1580.fixedDeltaTime = i1581[0]
  i1580.maximumDeltaTime = i1581[1]
  i1580.timeScale = i1581[2]
  i1580.maximumParticleTimestep = i1581[3]
  return i1580
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1582 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1583 = data
  i1582.gravity = new pc.Vec3( i1583[0], i1583[1], i1583[2] )
  i1582.defaultSolverIterations = i1583[3]
  i1582.bounceThreshold = i1583[4]
  i1582.autoSyncTransforms = !!i1583[5]
  i1582.autoSimulation = !!i1583[6]
  var i1585 = i1583[7]
  var i1584 = []
  for(var i = 0; i < i1585.length; i += 1) {
    i1584.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1585[i + 0]) );
  }
  i1582.collisionMatrix = i1584
  return i1582
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1588 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1589 = data
  i1588.enabled = !!i1589[0]
  i1588.layerId = i1589[1]
  i1588.otherLayerId = i1589[2]
  return i1588
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1590 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1591 = data
  request.r(i1591[0], i1591[1], 0, i1590, 'material')
  i1590.gravity = new pc.Vec2( i1591[2], i1591[3] )
  i1590.positionIterations = i1591[4]
  i1590.velocityIterations = i1591[5]
  i1590.velocityThreshold = i1591[6]
  i1590.maxLinearCorrection = i1591[7]
  i1590.maxAngularCorrection = i1591[8]
  i1590.maxTranslationSpeed = i1591[9]
  i1590.maxRotationSpeed = i1591[10]
  i1590.baumgarteScale = i1591[11]
  i1590.baumgarteTOIScale = i1591[12]
  i1590.timeToSleep = i1591[13]
  i1590.linearSleepTolerance = i1591[14]
  i1590.angularSleepTolerance = i1591[15]
  i1590.defaultContactOffset = i1591[16]
  i1590.autoSimulation = !!i1591[17]
  i1590.queriesHitTriggers = !!i1591[18]
  i1590.queriesStartInColliders = !!i1591[19]
  i1590.callbacksOnDisable = !!i1591[20]
  i1590.reuseCollisionCallbacks = !!i1591[21]
  i1590.autoSyncTransforms = !!i1591[22]
  var i1593 = i1591[23]
  var i1592 = []
  for(var i = 0; i < i1593.length; i += 1) {
    i1592.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1593[i + 0]) );
  }
  i1590.collisionMatrix = i1592
  return i1590
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1596 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1597 = data
  i1596.enabled = !!i1597[0]
  i1596.layerId = i1597[1]
  i1596.otherLayerId = i1597[2]
  return i1596
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1598 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1599 = data
  var i1601 = i1599[0]
  var i1600 = []
  for(var i = 0; i < i1601.length; i += 1) {
    i1600.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1601[i + 0]) );
  }
  i1598.qualityLevels = i1600
  var i1603 = i1599[1]
  var i1602 = []
  for(var i = 0; i < i1603.length; i += 1) {
    i1602.push( i1603[i + 0] );
  }
  i1598.names = i1602
  i1598.shadows = i1599[2]
  i1598.anisotropicFiltering = i1599[3]
  i1598.antiAliasing = i1599[4]
  i1598.lodBias = i1599[5]
  i1598.shadowCascades = i1599[6]
  i1598.shadowDistance = i1599[7]
  i1598.shadowmaskMode = i1599[8]
  i1598.shadowProjection = i1599[9]
  i1598.shadowResolution = i1599[10]
  i1598.softParticles = !!i1599[11]
  i1598.softVegetation = !!i1599[12]
  i1598.activeColorSpace = i1599[13]
  i1598.desiredColorSpace = i1599[14]
  i1598.masterTextureLimit = i1599[15]
  i1598.maxQueuedFrames = i1599[16]
  i1598.particleRaycastBudget = i1599[17]
  i1598.pixelLightCount = i1599[18]
  i1598.realtimeReflectionProbes = !!i1599[19]
  i1598.shadowCascade2Split = i1599[20]
  i1598.shadowCascade4Split = new pc.Vec3( i1599[21], i1599[22], i1599[23] )
  i1598.streamingMipmapsActive = !!i1599[24]
  i1598.vSyncCount = i1599[25]
  i1598.asyncUploadBufferSize = i1599[26]
  i1598.asyncUploadTimeSlice = i1599[27]
  i1598.billboardsFaceCameraPosition = !!i1599[28]
  i1598.shadowNearPlaneOffset = i1599[29]
  i1598.streamingMipmapsMemoryBudget = i1599[30]
  i1598.maximumLODLevel = i1599[31]
  i1598.streamingMipmapsAddAllCameras = !!i1599[32]
  i1598.streamingMipmapsMaxLevelReduction = i1599[33]
  i1598.streamingMipmapsRenderersPerFrame = i1599[34]
  i1598.resolutionScalingFixedDPIFactor = i1599[35]
  i1598.streamingMipmapsMaxFileIORequests = i1599[36]
  i1598.currentQualityLevel = i1599[37]
  return i1598
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i1606 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i1607 = data
  i1606.m_XCoordinate = i1607[0]
  i1606.m_YCoordinate = i1607[1]
  return i1606
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i1608 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i1609 = data
  i1608.m_XPositionAdjustment = i1609[0]
  i1608.m_YPositionAdjustment = i1609[1]
  return i1608
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i1610 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i1611 = data
  i1610.xPlacement = i1611[0]
  i1610.yPlacement = i1611[1]
  i1610.xAdvance = i1611[2]
  i1610.yAdvance = i1611[3]
  return i1610
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"24":[25],"26":[25],"27":[25],"28":[25],"29":[25],"30":[25],"31":[32],"33":[0],"34":[35],"36":[35],"37":[35],"38":[35],"39":[35],"40":[35],"41":[42],"43":[42],"44":[42],"45":[42],"46":[42],"47":[42],"48":[42],"49":[42],"50":[42],"51":[42],"52":[42],"53":[42],"54":[42],"55":[0],"56":[57],"58":[59],"60":[59],"3":[2],"61":[0],"62":[2],"63":[9],"64":[65],"66":[0],"67":[68],"69":[70],"71":[3],"72":[2],"73":[57,2],"74":[2,6],"75":[2],"76":[6,2],"77":[57],"78":[6,2],"79":[2],"80":[81],"82":[81],"83":[81],"84":[2],"85":[2],"86":[3],"9":[6,2],"87":[2],"5":[3],"88":[2],"89":[2],"90":[2],"91":[2],"92":[2],"93":[2],"94":[2],"95":[2],"96":[2],"7":[6,2],"97":[2],"98":[2],"99":[2],"100":[2],"101":[6,2],"102":[2],"103":[70],"104":[70],"105":[70],"106":[70],"107":[0],"108":[0]}

Deserializers.types = ["UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.CanvasScaler","UnityEngine.CanvasRenderer","UnityEngine.UI.RawImage","UnityEngine.Texture2D","UnityEngine.UI.Image","UnityEngine.Sprite","UnityEngine.AudioSource","UnityEngine.AudioClip","UnityEngine.MonoBehaviour","MelonAd.ControlWhalePLA","UnityEngine.GameObject","UnityEngine.Shader","TMPro.TMP_Settings","TMPro.TMP_FontAsset","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.Material","UnityEngine.Font","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","MelonAd.CameraFit","MelonAd.BombModelGraphic","MelonAd.CtaOverlay","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","UnityEngine.InputSystem.UI.InputSystemUIInputModule","UnityEngine.EventSystems.EventSystem","UnityEngine.InputSystem.UI.TrackedDeviceRaycaster","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.GraphicRaycaster","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.Mask","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.Scrollbar","UnityEngine.UI.ScrollRect","UnityEngine.UI.Slider","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.60f1";

Deserializers.productName = "SRP_V05";

Deserializers.lunaInitializationTime = "10/12/2026 09:00:17";

Deserializers.lunaDaysRunning = "59.8";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_HuyNQ_OBP_V19_ThuLH";

Deserializers.lunaAppID = "0";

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

Deserializers.runtimeAnalysisExcludedClassesCount = "1691";

Deserializers.runtimeAnalysisExcludedMethodsCount = "3741";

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

Deserializers.buildID = "072f6442-3d47-44dd-9814-ee007b0ba497";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","InputSystem","InputSystem","RunInitialUpdate"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","InputSystem","Plugins","InputForUI","InputSystemProvider","Bootstrap"],["UnityEngine","InputSystem","UI","InputSystemUIInputModule","ResetDefaultActions"],["UnityEngine","InputSystem","InputSystem","RunInitializeInPlayer"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

