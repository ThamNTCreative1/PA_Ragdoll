var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i1230 = root || request.c( 'UnityEngine.JointSpring' )
  var i1231 = data
  i1230.spring = i1231[0]
  i1230.damper = i1231[1]
  i1230.targetPosition = i1231[2]
  return i1230
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i1232 = root || request.c( 'UnityEngine.JointMotor' )
  var i1233 = data
  i1232.m_TargetVelocity = i1233[0]
  i1232.m_Force = i1233[1]
  i1232.m_FreeSpin = i1233[2]
  return i1232
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i1234 = root || request.c( 'UnityEngine.JointLimits' )
  var i1235 = data
  i1234.m_Min = i1235[0]
  i1234.m_Max = i1235[1]
  i1234.m_Bounciness = i1235[2]
  i1234.m_BounceMinVelocity = i1235[3]
  i1234.m_ContactDistance = i1235[4]
  i1234.minBounce = i1235[5]
  i1234.maxBounce = i1235[6]
  return i1234
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i1236 = root || request.c( 'UnityEngine.JointDrive' )
  var i1237 = data
  i1236.m_PositionSpring = i1237[0]
  i1236.m_PositionDamper = i1237[1]
  i1236.m_MaximumForce = i1237[2]
  i1236.m_UseAcceleration = i1237[3]
  return i1236
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i1238 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i1239 = data
  i1238.m_Spring = i1239[0]
  i1238.m_Damper = i1239[1]
  return i1238
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i1240 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i1241 = data
  i1240.m_Limit = i1241[0]
  i1240.m_Bounciness = i1241[1]
  i1240.m_ContactDistance = i1241[2]
  return i1240
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i1242 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i1243 = data
  i1242.m_ExtremumSlip = i1243[0]
  i1242.m_ExtremumValue = i1243[1]
  i1242.m_AsymptoteSlip = i1243[2]
  i1242.m_AsymptoteValue = i1243[3]
  i1242.m_Stiffness = i1243[4]
  return i1242
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i1244 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i1245 = data
  i1244.m_LowerAngle = i1245[0]
  i1244.m_UpperAngle = i1245[1]
  return i1244
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i1246 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i1247 = data
  i1246.m_MotorSpeed = i1247[0]
  i1246.m_MaximumMotorTorque = i1247[1]
  return i1246
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i1248 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i1249 = data
  i1248.m_DampingRatio = i1249[0]
  i1248.m_Frequency = i1249[1]
  i1248.m_Angle = i1249[2]
  return i1248
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i1250 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i1251 = data
  i1250.m_LowerTranslation = i1251[0]
  i1250.m_UpperTranslation = i1251[1]
  return i1250
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i1252 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i1253 = data
  i1252.name = i1253[0]
  i1252.width = i1253[1]
  i1252.height = i1253[2]
  i1252.mipmapCount = i1253[3]
  i1252.anisoLevel = i1253[4]
  i1252.filterMode = i1253[5]
  i1252.hdr = !!i1253[6]
  i1252.format = i1253[7]
  i1252.wrapMode = i1253[8]
  i1252.alphaIsTransparency = !!i1253[9]
  i1252.alphaSource = i1253[10]
  i1252.graphicsFormat = i1253[11]
  i1252.sRGBTexture = !!i1253[12]
  i1252.desiredColorSpace = i1253[13]
  i1252.wrapU = i1253[14]
  i1252.wrapV = i1253[15]
  return i1252
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i1254 = root || new pc.UnityMaterial()
  var i1255 = data
  i1254.name = i1255[0]
  request.r(i1255[1], i1255[2], 0, i1254, 'shader')
  i1254.renderQueue = i1255[3]
  i1254.enableInstancing = !!i1255[4]
  var i1257 = i1255[5]
  var i1256 = []
  for(var i = 0; i < i1257.length; i += 1) {
    i1256.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i1257[i + 0]) );
  }
  i1254.floatParameters = i1256
  var i1259 = i1255[6]
  var i1258 = []
  for(var i = 0; i < i1259.length; i += 1) {
    i1258.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i1259[i + 0]) );
  }
  i1254.colorParameters = i1258
  var i1261 = i1255[7]
  var i1260 = []
  for(var i = 0; i < i1261.length; i += 1) {
    i1260.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i1261[i + 0]) );
  }
  i1254.vectorParameters = i1260
  var i1263 = i1255[8]
  var i1262 = []
  for(var i = 0; i < i1263.length; i += 1) {
    i1262.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i1263[i + 0]) );
  }
  i1254.textureParameters = i1262
  var i1265 = i1255[9]
  var i1264 = []
  for(var i = 0; i < i1265.length; i += 1) {
    i1264.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i1265[i + 0]) );
  }
  i1254.materialFlags = i1264
  return i1254
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i1268 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i1269 = data
  i1268.name = i1269[0]
  i1268.value = i1269[1]
  return i1268
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i1272 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i1273 = data
  i1272.name = i1273[0]
  i1272.value = new pc.Color(i1273[1], i1273[2], i1273[3], i1273[4])
  return i1272
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i1276 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i1277 = data
  i1276.name = i1277[0]
  i1276.value = new pc.Vec4( i1277[1], i1277[2], i1277[3], i1277[4] )
  return i1276
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i1280 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i1281 = data
  i1280.name = i1281[0]
  request.r(i1281[1], i1281[2], 0, i1280, 'value')
  return i1280
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i1284 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i1285 = data
  i1284.name = i1285[0]
  i1284.enabled = !!i1285[1]
  return i1284
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i1286 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i1287 = data
  i1286.name = i1287[0]
  i1286.index = i1287[1]
  i1286.startup = !!i1287[2]
  return i1286
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i1288 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i1289 = data
  i1288.aspect = i1289[0]
  i1288.orthographic = !!i1289[1]
  i1288.orthographicSize = i1289[2]
  i1288.backgroundColor = new pc.Color(i1289[3], i1289[4], i1289[5], i1289[6])
  i1288.nearClipPlane = i1289[7]
  i1288.farClipPlane = i1289[8]
  i1288.fieldOfView = i1289[9]
  i1288.depth = i1289[10]
  i1288.clearFlags = i1289[11]
  i1288.cullingMask = i1289[12]
  i1288.rect = i1289[13]
  request.r(i1289[14], i1289[15], 0, i1288, 'targetTexture')
  i1288.usePhysicalProperties = !!i1289[16]
  i1288.focalLength = i1289[17]
  i1288.sensorSize = new pc.Vec2( i1289[18], i1289[19] )
  i1288.lensShift = new pc.Vec2( i1289[20], i1289[21] )
  i1288.gateFit = i1289[22]
  i1288.commandBufferCount = i1289[23]
  i1288.cameraType = i1289[24]
  i1288.enabled = !!i1289[25]
  return i1288
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i1290 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i1291 = data
  i1290.name = i1291[0]
  i1290.tagId = i1291[1]
  i1290.enabled = !!i1291[2]
  i1290.isStatic = !!i1291[3]
  i1290.layer = i1291[4]
  return i1290
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i1292 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i1293 = data
  i1292.pivot = new pc.Vec2( i1293[0], i1293[1] )
  i1292.anchorMin = new pc.Vec2( i1293[2], i1293[3] )
  i1292.anchorMax = new pc.Vec2( i1293[4], i1293[5] )
  i1292.sizeDelta = new pc.Vec2( i1293[6], i1293[7] )
  i1292.anchoredPosition3D = new pc.Vec3( i1293[8], i1293[9], i1293[10] )
  i1292.rotation = new pc.Quat(i1293[11], i1293[12], i1293[13], i1293[14])
  i1292.scale = new pc.Vec3( i1293[15], i1293[16], i1293[17] )
  return i1292
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i1294 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i1295 = data
  i1294.planeDistance = i1295[0]
  i1294.referencePixelsPerUnit = i1295[1]
  i1294.isFallbackOverlay = !!i1295[2]
  i1294.renderMode = i1295[3]
  i1294.renderOrder = i1295[4]
  i1294.sortingLayerName = i1295[5]
  i1294.sortingOrder = i1295[6]
  i1294.scaleFactor = i1295[7]
  request.r(i1295[8], i1295[9], 0, i1294, 'worldCamera')
  i1294.overrideSorting = !!i1295[10]
  i1294.pixelPerfect = !!i1295[11]
  i1294.targetDisplay = i1295[12]
  i1294.overridePixelPerfect = !!i1295[13]
  i1294.enabled = !!i1295[14]
  return i1294
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i1296 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i1297 = data
  i1296.m_UiScaleMode = i1297[0]
  i1296.m_ReferencePixelsPerUnit = i1297[1]
  i1296.m_ScaleFactor = i1297[2]
  i1296.m_ReferenceResolution = new pc.Vec2( i1297[3], i1297[4] )
  i1296.m_ScreenMatchMode = i1297[5]
  i1296.m_MatchWidthOrHeight = i1297[6]
  i1296.m_PhysicalUnit = i1297[7]
  i1296.m_FallbackScreenDPI = i1297[8]
  i1296.m_DefaultSpriteDPI = i1297[9]
  i1296.m_DynamicPixelsPerUnit = i1297[10]
  i1296.m_PresetInfoIsWorld = !!i1297[11]
  return i1296
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i1298 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i1299 = data
  i1298.cullTransparentMesh = !!i1299[0]
  return i1298
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i1300 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i1301 = data
  request.r(i1301[0], i1301[1], 0, i1300, 'm_Texture')
  i1300.m_UVRect = UnityEngine.Rect.MinMaxRect(i1301[2], i1301[3], i1301[4], i1301[5])
  request.r(i1301[6], i1301[7], 0, i1300, 'm_Material')
  i1300.m_Maskable = !!i1301[8]
  i1300.m_Color = new pc.Color(i1301[9], i1301[10], i1301[11], i1301[12])
  i1300.m_RaycastTarget = !!i1301[13]
  i1300.m_RaycastPadding = new pc.Vec4( i1301[14], i1301[15], i1301[16], i1301[17] )
  return i1300
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i1302 = root || request.c( 'UnityEngine.UI.Image' )
  var i1303 = data
  request.r(i1303[0], i1303[1], 0, i1302, 'm_Sprite')
  i1302.m_Type = i1303[2]
  i1302.m_PreserveAspect = !!i1303[3]
  i1302.m_FillCenter = !!i1303[4]
  i1302.m_FillMethod = i1303[5]
  i1302.m_FillAmount = i1303[6]
  i1302.m_FillClockwise = !!i1303[7]
  i1302.m_FillOrigin = i1303[8]
  i1302.m_UseSpriteMesh = !!i1303[9]
  i1302.m_PixelsPerUnitMultiplier = i1303[10]
  request.r(i1303[11], i1303[12], 0, i1302, 'm_Material')
  i1302.m_Maskable = !!i1303[13]
  i1302.m_Color = new pc.Color(i1303[14], i1303[15], i1303[16], i1303[17])
  i1302.m_RaycastTarget = !!i1303[18]
  i1302.m_RaycastPadding = new pc.Vec4( i1303[19], i1303[20], i1303[21], i1303[22] )
  return i1302
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i1304 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i1305 = data
  i1304.m_hasFontAssetChanged = !!i1305[0]
  request.r(i1305[1], i1305[2], 0, i1304, 'm_baseMaterial')
  i1304.m_maskOffset = new pc.Vec4( i1305[3], i1305[4], i1305[5], i1305[6] )
  i1304.m_text = i1305[7]
  i1304.m_isRightToLeft = !!i1305[8]
  request.r(i1305[9], i1305[10], 0, i1304, 'm_fontAsset')
  request.r(i1305[11], i1305[12], 0, i1304, 'm_sharedMaterial')
  var i1307 = i1305[13]
  var i1306 = []
  for(var i = 0; i < i1307.length; i += 2) {
  request.r(i1307[i + 0], i1307[i + 1], 2, i1306, '')
  }
  i1304.m_fontSharedMaterials = i1306
  request.r(i1305[14], i1305[15], 0, i1304, 'm_fontMaterial')
  var i1309 = i1305[16]
  var i1308 = []
  for(var i = 0; i < i1309.length; i += 2) {
  request.r(i1309[i + 0], i1309[i + 1], 2, i1308, '')
  }
  i1304.m_fontMaterials = i1308
  i1304.m_fontColor32 = UnityEngine.Color32.ConstructColor(i1305[17], i1305[18], i1305[19], i1305[20])
  i1304.m_fontColor = new pc.Color(i1305[21], i1305[22], i1305[23], i1305[24])
  i1304.m_enableVertexGradient = !!i1305[25]
  i1304.m_colorMode = i1305[26]
  i1304.m_fontColorGradient = request.d('TMPro.VertexGradient', i1305[27], i1304.m_fontColorGradient)
  request.r(i1305[28], i1305[29], 0, i1304, 'm_fontColorGradientPreset')
  request.r(i1305[30], i1305[31], 0, i1304, 'm_spriteAsset')
  i1304.m_tintAllSprites = !!i1305[32]
  request.r(i1305[33], i1305[34], 0, i1304, 'm_StyleSheet')
  i1304.m_TextStyleHashCode = i1305[35]
  i1304.m_overrideHtmlColors = !!i1305[36]
  i1304.m_faceColor = UnityEngine.Color32.ConstructColor(i1305[37], i1305[38], i1305[39], i1305[40])
  i1304.m_fontSize = i1305[41]
  i1304.m_fontSizeBase = i1305[42]
  i1304.m_fontWeight = i1305[43]
  i1304.m_enableAutoSizing = !!i1305[44]
  i1304.m_fontSizeMin = i1305[45]
  i1304.m_fontSizeMax = i1305[46]
  i1304.m_fontStyle = i1305[47]
  i1304.m_HorizontalAlignment = i1305[48]
  i1304.m_VerticalAlignment = i1305[49]
  i1304.m_textAlignment = i1305[50]
  i1304.m_characterSpacing = i1305[51]
  i1304.m_wordSpacing = i1305[52]
  i1304.m_lineSpacing = i1305[53]
  i1304.m_lineSpacingMax = i1305[54]
  i1304.m_paragraphSpacing = i1305[55]
  i1304.m_charWidthMaxAdj = i1305[56]
  i1304.m_TextWrappingMode = i1305[57]
  i1304.m_wordWrappingRatios = i1305[58]
  i1304.m_overflowMode = i1305[59]
  request.r(i1305[60], i1305[61], 0, i1304, 'm_linkedTextComponent')
  request.r(i1305[62], i1305[63], 0, i1304, 'parentLinkedComponent')
  i1304.m_enableKerning = !!i1305[64]
  var i1311 = i1305[65]
  var i1310 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i1311.length; i += 1) {
    i1310.add(i1311[i + 0]);
  }
  i1304.m_ActiveFontFeatures = i1310
  i1304.m_enableExtraPadding = !!i1305[66]
  i1304.checkPaddingRequired = !!i1305[67]
  i1304.m_isRichText = !!i1305[68]
  i1304.m_parseCtrlCharacters = !!i1305[69]
  i1304.m_isOrthographic = !!i1305[70]
  i1304.m_isCullingEnabled = !!i1305[71]
  i1304.m_horizontalMapping = i1305[72]
  i1304.m_verticalMapping = i1305[73]
  i1304.m_uvLineOffset = i1305[74]
  i1304.m_geometrySortingOrder = i1305[75]
  i1304.m_IsTextObjectScaleStatic = !!i1305[76]
  i1304.m_VertexBufferAutoSizeReduction = !!i1305[77]
  i1304.m_useMaxVisibleDescender = !!i1305[78]
  i1304.m_pageToDisplay = i1305[79]
  i1304.m_margin = new pc.Vec4( i1305[80], i1305[81], i1305[82], i1305[83] )
  i1304.m_isUsingLegacyAnimationComponent = !!i1305[84]
  i1304.m_isVolumetricText = !!i1305[85]
  request.r(i1305[86], i1305[87], 0, i1304, 'm_Material')
  i1304.m_EmojiFallbackSupport = !!i1305[88]
  i1304.m_Maskable = !!i1305[89]
  i1304.m_Color = new pc.Color(i1305[90], i1305[91], i1305[92], i1305[93])
  i1304.m_RaycastTarget = !!i1305[94]
  i1304.m_RaycastPadding = new pc.Vec4( i1305[95], i1305[96], i1305[97], i1305[98] )
  return i1304
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i1314 = root || request.c( 'TMPro.VertexGradient' )
  var i1315 = data
  i1314.topLeft = new pc.Color(i1315[0], i1315[1], i1315[2], i1315[3])
  i1314.topRight = new pc.Color(i1315[4], i1315[5], i1315[6], i1315[7])
  i1314.bottomLeft = new pc.Color(i1315[8], i1315[9], i1315[10], i1315[11])
  i1314.bottomRight = new pc.Color(i1315[12], i1315[13], i1315[14], i1315[15])
  return i1314
}

Deserializers["MelonAd.PulseScale"] = function (request, data, root) {
  var i1318 = root || request.c( 'MelonAd.PulseScale' )
  var i1319 = data
  i1318.amount = i1319[0]
  i1318.speed = i1319[1]
  return i1318
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i1320 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i1321 = data
  request.r(i1321[0], i1321[1], 0, i1320, 'clip')
  request.r(i1321[2], i1321[3], 0, i1320, 'outputAudioMixerGroup')
  i1320.playOnAwake = !!i1321[4]
  i1320.loop = !!i1321[5]
  i1320.time = i1321[6]
  i1320.volume = i1321[7]
  i1320.pitch = i1321[8]
  i1320.enabled = !!i1321[9]
  return i1320
}

Deserializers["MelonAd.PressToAimPLA"] = function (request, data, root) {
  var i1322 = root || request.c( 'MelonAd.PressToAimPLA' )
  var i1323 = data
  request.r(i1323[0], i1323[1], 0, i1322, 'BGM')
  i1322.aimSensitivity = i1323[2]
  i1322.gunShots = i1323[3]
  i1322.endcardDelay = i1323[4]
  i1322.EndTime = i1323[5]
  i1322.hintString = i1323[6]
  i1322.endcardString = i1323[7]
  request.r(i1323[8], i1323[9], 0, i1322, 'scaler')
  request.r(i1323[10], i1323[11], 0, i1322, 'canvasRect')
  request.r(i1323[12], i1323[13], 0, i1322, 'world')
  request.r(i1323[14], i1323[15], 0, i1322, 'wallTiles')
  request.r(i1323[16], i1323[17], 0, i1322, 'topShade')
  request.r(i1323[18], i1323[19], 0, i1322, 'floorTiles')
  request.r(i1323[20], i1323[21], 0, i1322, 'floorEdge')
  request.r(i1323[22], i1323[23], 0, i1322, 'decalRoot')
  request.r(i1323[24], i1323[25], 0, i1322, 'propRoot')
  request.r(i1323[26], i1323[27], 0, i1322, 'charRoot')
  request.r(i1323[28], i1323[29], 0, i1322, 'fxRoot')
  request.r(i1323[30], i1323[31], 0, i1322, 'uiRoot')
  request.r(i1323[32], i1323[33], 0, i1322, 'hintText')
  request.r(i1323[34], i1323[35], 0, i1322, 'hud')
  request.r(i1323[36], i1323[37], 0, i1322, 'hand')
  request.r(i1323[38], i1323[39], 0, i1322, 'arrowUp')
  request.r(i1323[40], i1323[41], 0, i1322, 'arrowDown')
  request.r(i1323[42], i1323[43], 0, i1322, 'flash')
  request.r(i1323[44], i1323[45], 0, i1322, 'endcard')
  request.r(i1323[46], i1323[47], 0, i1322, 'endcardButton')
  request.r(i1323[48], i1323[49], 0, i1322, 'endcardLabel')
  request.r(i1323[50], i1323[51], 0, i1322, 'bgmSource')
  var i1325 = i1323[52]
  var i1324 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.AudioSource')))
  for(var i = 0; i < i1325.length; i += 2) {
  request.r(i1325[i + 0], i1325[i + 1], 1, i1324, '')
  }
  i1322.sfxSources = i1324
  var i1327 = i1323[53]
  var i1326 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Sprite')))
  for(var i = 0; i < i1327.length; i += 2) {
  request.r(i1327[i + 0], i1327[i + 1], 1, i1326, '')
  }
  i1322.melonParts = i1326
  var i1329 = i1323[54]
  var i1328 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Sprite')))
  for(var i = 0; i < i1329.length; i += 2) {
  request.r(i1329[i + 0], i1329[i + 1], 1, i1328, '')
  }
  i1322.pumpkinParts = i1328
  var i1331 = i1323[55]
  var i1330 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Sprite')))
  for(var i = 0; i < i1331.length; i += 2) {
  request.r(i1331[i + 0], i1331[i + 1], 1, i1330, '')
  }
  i1322.boneParts = i1330
  request.r(i1323[56], i1323[57], 0, i1322, 'postSprite')
  request.r(i1323[58], i1323[59], 0, i1322, 'lockerSprite')
  request.r(i1323[60], i1323[61], 0, i1322, 'lockerBrokenSprite')
  request.r(i1323[62], i1323[63], 0, i1322, 'gunSprite')
  request.r(i1323[64], i1323[65], 0, i1322, 'axeSprite')
  request.r(i1323[66], i1323[67], 0, i1322, 'rocketSprite')
  request.r(i1323[68], i1323[69], 0, i1322, 'appleSprite')
  var i1333 = i1323[70]
  var i1332 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Sprite')))
  for(var i = 0; i < i1333.length; i += 2) {
  request.r(i1333[i + 0], i1333[i + 1], 1, i1332, '')
  }
  i1322.appleShards = i1332
  request.r(i1323[71], i1323[72], 0, i1322, 'bulletSprite')
  request.r(i1323[73], i1323[74], 0, i1322, 'rocketAmmoSprite')
  request.r(i1323[75], i1323[76], 0, i1322, 'dashSprite')
  request.r(i1323[77], i1323[78], 0, i1322, 'glowSprite')
  request.r(i1323[79], i1323[80], 0, i1322, 'smokeSprite')
  request.r(i1323[81], i1323[82], 0, i1322, 'pixelSprite')
  request.r(i1323[83], i1323[84], 0, i1322, 'muzzleSprite')
  request.r(i1323[85], i1323[86], 0, i1322, 'circleSprite')
  var i1335 = i1323[87]
  var i1334 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.AudioClip')))
  for(var i = 0; i < i1335.length; i += 2) {
  request.r(i1335[i + 0], i1335[i + 1], 1, i1334, '')
  }
  i1322.gunShotSfx = i1334
  var i1337 = i1323[88]
  var i1336 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.AudioClip')))
  for(var i = 0; i < i1337.length; i += 2) {
  request.r(i1337[i + 0], i1337[i + 1], 1, i1336, '')
  }
  i1322.appleSmashSfx = i1336
  var i1339 = i1323[89]
  var i1338 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.AudioClip')))
  for(var i = 0; i < i1339.length; i += 2) {
  request.r(i1339[i + 0], i1339[i + 1], 1, i1338, '')
  }
  i1322.goreSfx = i1338
  request.r(i1323[90], i1323[91], 0, i1322, 'whooshSfx')
  request.r(i1323[92], i1323[93], 0, i1322, 'axeHitSfx')
  request.r(i1323[94], i1323[95], 0, i1322, 'effortSfx')
  request.r(i1323[96], i1323[97], 0, i1322, 'explosionSfx')
  request.r(i1323[98], i1323[99], 0, i1322, 'gutsSfx')
  request.r(i1323[100], i1323[101], 0, i1322, 'joySfx')
  i1322.bgmVolume = i1323[102]
  i1322.sfxVolume = i1323[103]
  i1322.pixelScale = i1323[104]
  i1322.groundPortrait = i1323[105]
  i1322.groundLandscape = i1323[106]
  i1322.maxStageWidthLandscape = i1323[107]
  i1322.postX = i1323[108]
  i1322.targetX = i1323[109]
  i1322.lockerX = i1323[110]
  i1322.shooterX = i1323[111]
  i1322.minAim = i1323[112]
  i1322.maxAim = i1323[113]
  i1322.aimLineMax = i1323[114]
  i1322.gravity = i1323[115]
  return i1322
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i1346 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i1347 = data
  i1346.ambientIntensity = i1347[0]
  i1346.reflectionIntensity = i1347[1]
  i1346.ambientMode = i1347[2]
  i1346.ambientLight = new pc.Color(i1347[3], i1347[4], i1347[5], i1347[6])
  i1346.ambientSkyColor = new pc.Color(i1347[7], i1347[8], i1347[9], i1347[10])
  i1346.ambientGroundColor = new pc.Color(i1347[11], i1347[12], i1347[13], i1347[14])
  i1346.ambientEquatorColor = new pc.Color(i1347[15], i1347[16], i1347[17], i1347[18])
  i1346.fogColor = new pc.Color(i1347[19], i1347[20], i1347[21], i1347[22])
  i1346.fogEndDistance = i1347[23]
  i1346.fogStartDistance = i1347[24]
  i1346.fogDensity = i1347[25]
  i1346.fog = !!i1347[26]
  request.r(i1347[27], i1347[28], 0, i1346, 'skybox')
  i1346.fogMode = i1347[29]
  var i1349 = i1347[30]
  var i1348 = []
  for(var i = 0; i < i1349.length; i += 1) {
    i1348.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i1349[i + 0]) );
  }
  i1346.lightmaps = i1348
  i1346.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i1347[31], i1346.lightProbes)
  i1346.lightmapsMode = i1347[32]
  i1346.mixedBakeMode = i1347[33]
  i1346.environmentLightingMode = i1347[34]
  i1346.ambientProbe = new pc.SphericalHarmonicsL2(i1347[35])
  request.r(i1347[36], i1347[37], 0, i1346, 'customReflection')
  request.r(i1347[38], i1347[39], 0, i1346, 'defaultReflection')
  i1346.defaultReflectionMode = i1347[40]
  i1346.defaultReflectionResolution = i1347[41]
  i1346.sunLightObjectId = i1347[42]
  i1346.pixelLightCount = i1347[43]
  i1346.defaultReflectionHDR = !!i1347[44]
  i1346.hasLightDataAsset = !!i1347[45]
  i1346.hasManualGenerate = !!i1347[46]
  return i1346
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i1352 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i1353 = data
  request.r(i1353[0], i1353[1], 0, i1352, 'lightmapColor')
  request.r(i1353[2], i1353[3], 0, i1352, 'lightmapDirection')
  request.r(i1353[4], i1353[5], 0, i1352, 'shadowMask')
  return i1352
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i1354 = root || new UnityEngine.LightProbes()
  var i1355 = data
  return i1354
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i1362 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i1363 = data
  var i1365 = i1363[0]
  var i1364 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i1365.length; i += 1) {
    i1364.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i1365[i + 0]));
  }
  i1362.ShaderCompilationErrors = i1364
  i1362.name = i1363[1]
  i1362.guid = i1363[2]
  var i1367 = i1363[3]
  var i1366 = []
  for(var i = 0; i < i1367.length; i += 1) {
    i1366.push( i1367[i + 0] );
  }
  i1362.shaderDefinedKeywords = i1366
  var i1369 = i1363[4]
  var i1368 = []
  for(var i = 0; i < i1369.length; i += 1) {
    i1368.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i1369[i + 0]) );
  }
  i1362.passes = i1368
  var i1371 = i1363[5]
  var i1370 = []
  for(var i = 0; i < i1371.length; i += 1) {
    i1370.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i1371[i + 0]) );
  }
  i1362.usePasses = i1370
  var i1373 = i1363[6]
  var i1372 = []
  for(var i = 0; i < i1373.length; i += 1) {
    i1372.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i1373[i + 0]) );
  }
  i1362.defaultParameterValues = i1372
  request.r(i1363[7], i1363[8], 0, i1362, 'unityFallbackShader')
  i1362.readDepth = !!i1363[9]
  i1362.hasDepthOnlyPass = !!i1363[10]
  i1362.isCreatedByShaderGraph = !!i1363[11]
  i1362.disableBatching = !!i1363[12]
  i1362.compiled = !!i1363[13]
  return i1362
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i1376 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i1377 = data
  i1376.shaderName = i1377[0]
  i1376.errorMessage = i1377[1]
  return i1376
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i1382 = root || new pc.UnityShaderPass()
  var i1383 = data
  i1382.id = i1383[0]
  i1382.subShaderIndex = i1383[1]
  i1382.name = i1383[2]
  i1382.passType = i1383[3]
  i1382.grabPassTextureName = i1383[4]
  i1382.usePass = !!i1383[5]
  i1382.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1383[6], i1382.zTest)
  i1382.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1383[7], i1382.zWrite)
  i1382.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1383[8], i1382.culling)
  i1382.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1383[9], i1382.blending)
  i1382.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1383[10], i1382.alphaBlending)
  i1382.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1383[11], i1382.colorWriteMask)
  i1382.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1383[12], i1382.offsetUnits)
  i1382.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1383[13], i1382.offsetFactor)
  i1382.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1383[14], i1382.stencilRef)
  i1382.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1383[15], i1382.stencilReadMask)
  i1382.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1383[16], i1382.stencilWriteMask)
  i1382.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1383[17], i1382.stencilOp)
  i1382.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1383[18], i1382.stencilOpFront)
  i1382.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1383[19], i1382.stencilOpBack)
  var i1385 = i1383[20]
  var i1384 = []
  for(var i = 0; i < i1385.length; i += 1) {
    i1384.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i1385[i + 0]) );
  }
  i1382.tags = i1384
  var i1387 = i1383[21]
  var i1386 = []
  for(var i = 0; i < i1387.length; i += 1) {
    i1386.push( i1387[i + 0] );
  }
  i1382.passDefinedKeywords = i1386
  var i1389 = i1383[22]
  var i1388 = []
  for(var i = 0; i < i1389.length; i += 1) {
    i1388.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i1389[i + 0]) );
  }
  i1382.passDefinedKeywordGroups = i1388
  var i1391 = i1383[23]
  var i1390 = []
  for(var i = 0; i < i1391.length; i += 1) {
    i1390.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1391[i + 0]) );
  }
  i1382.variants = i1390
  var i1393 = i1383[24]
  var i1392 = []
  for(var i = 0; i < i1393.length; i += 1) {
    i1392.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1393[i + 0]) );
  }
  i1382.excludedVariants = i1392
  i1382.hasDepthReader = !!i1383[25]
  return i1382
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i1394 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i1395 = data
  i1394.val = i1395[0]
  i1394.name = i1395[1]
  return i1394
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i1396 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i1397 = data
  i1396.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1397[0], i1396.src)
  i1396.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1397[1], i1396.dst)
  i1396.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1397[2], i1396.op)
  return i1396
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i1398 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i1399 = data
  i1398.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1399[0], i1398.pass)
  i1398.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1399[1], i1398.fail)
  i1398.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1399[2], i1398.zFail)
  i1398.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1399[3], i1398.comp)
  return i1398
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i1402 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i1403 = data
  i1402.name = i1403[0]
  i1402.value = i1403[1]
  return i1402
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i1406 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i1407 = data
  var i1409 = i1407[0]
  var i1408 = []
  for(var i = 0; i < i1409.length; i += 1) {
    i1408.push( i1409[i + 0] );
  }
  i1406.keywords = i1408
  i1406.hasDiscard = !!i1407[1]
  return i1406
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i1412 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i1413 = data
  i1412.passId = i1413[0]
  i1412.subShaderIndex = i1413[1]
  var i1415 = i1413[2]
  var i1414 = []
  for(var i = 0; i < i1415.length; i += 1) {
    i1414.push( i1415[i + 0] );
  }
  i1412.keywords = i1414
  i1412.vertexProgram = i1413[3]
  i1412.fragmentProgram = i1413[4]
  i1412.exportedForWebGl2 = !!i1413[5]
  i1412.readDepth = !!i1413[6]
  return i1412
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i1418 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i1419 = data
  request.r(i1419[0], i1419[1], 0, i1418, 'shader')
  i1418.pass = i1419[2]
  return i1418
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i1422 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i1423 = data
  i1422.name = i1423[0]
  i1422.type = i1423[1]
  i1422.value = new pc.Vec4( i1423[2], i1423[3], i1423[4], i1423[5] )
  i1422.textureValue = i1423[6]
  i1422.shaderPropertyFlag = i1423[7]
  return i1422
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i1424 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i1425 = data
  i1424.name = i1425[0]
  request.r(i1425[1], i1425[2], 0, i1424, 'texture')
  i1424.aabb = i1425[3]
  i1424.vertices = i1425[4]
  i1424.triangles = i1425[5]
  i1424.textureRect = UnityEngine.Rect.MinMaxRect(i1425[6], i1425[7], i1425[8], i1425[9])
  i1424.packedRect = UnityEngine.Rect.MinMaxRect(i1425[10], i1425[11], i1425[12], i1425[13])
  i1424.border = new pc.Vec4( i1425[14], i1425[15], i1425[16], i1425[17] )
  i1424.transparency = i1425[18]
  i1424.bounds = i1425[19]
  i1424.pixelsPerUnit = i1425[20]
  i1424.textureWidth = i1425[21]
  i1424.textureHeight = i1425[22]
  i1424.nativeSize = new pc.Vec2( i1425[23], i1425[24] )
  i1424.pivot = new pc.Vec2( i1425[25], i1425[26] )
  i1424.textureRectOffset = new pc.Vec2( i1425[27], i1425[28] )
  return i1424
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i1426 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i1427 = data
  i1426.name = i1427[0]
  return i1426
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i1428 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i1429 = data
  i1428.name = i1429[0]
  i1428.ascent = i1429[1]
  i1428.originalLineHeight = i1429[2]
  i1428.fontSize = i1429[3]
  var i1431 = i1429[4]
  var i1430 = []
  for(var i = 0; i < i1431.length; i += 1) {
    i1430.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i1431[i + 0]) );
  }
  i1428.characterInfo = i1430
  request.r(i1429[5], i1429[6], 0, i1428, 'texture')
  i1428.originalFontSize = i1429[7]
  return i1428
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i1434 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i1435 = data
  i1434.index = i1435[0]
  i1434.advance = i1435[1]
  i1434.bearing = i1435[2]
  i1434.glyphWidth = i1435[3]
  i1434.glyphHeight = i1435[4]
  i1434.minX = i1435[5]
  i1434.maxX = i1435[6]
  i1434.minY = i1435[7]
  i1434.maxY = i1435[8]
  i1434.uvBottomLeftX = i1435[9]
  i1434.uvBottomLeftY = i1435[10]
  i1434.uvBottomRightX = i1435[11]
  i1434.uvBottomRightY = i1435[12]
  i1434.uvTopLeftX = i1435[13]
  i1434.uvTopLeftY = i1435[14]
  i1434.uvTopRightX = i1435[15]
  i1434.uvTopRightY = i1435[16]
  return i1434
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i1436 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i1437 = data
  i1436.name = i1437[0]
  i1436.bytes64 = i1437[1]
  i1436.data = i1437[2]
  return i1436
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i1438 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i1439 = data
  i1438.normalStyle = i1439[0]
  i1438.normalSpacingOffset = i1439[1]
  i1438.boldStyle = i1439[2]
  i1438.boldSpacing = i1439[3]
  i1438.italicStyle = i1439[4]
  i1438.tabSize = i1439[5]
  request.r(i1439[6], i1439[7], 0, i1438, 'atlas')
  i1438.m_SourceFontFileGUID = i1439[8]
  i1438.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i1439[9], i1438.m_CreationSettings)
  request.r(i1439[10], i1439[11], 0, i1438, 'm_SourceFontFile')
  i1438.m_SourceFontFilePath = i1439[12]
  i1438.m_AtlasPopulationMode = i1439[13]
  i1438.InternalDynamicOS = !!i1439[14]
  var i1441 = i1439[15]
  var i1440 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i1441.length; i += 1) {
    i1440.add(request.d('UnityEngine.TextCore.Glyph', i1441[i + 0]));
  }
  i1438.m_GlyphTable = i1440
  var i1443 = i1439[16]
  var i1442 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i1443.length; i += 1) {
    i1442.add(request.d('TMPro.TMP_Character', i1443[i + 0]));
  }
  i1438.m_CharacterTable = i1442
  var i1445 = i1439[17]
  var i1444 = []
  for(var i = 0; i < i1445.length; i += 2) {
  request.r(i1445[i + 0], i1445[i + 1], 2, i1444, '')
  }
  i1438.m_AtlasTextures = i1444
  i1438.m_AtlasTextureIndex = i1439[18]
  i1438.m_IsMultiAtlasTexturesEnabled = !!i1439[19]
  i1438.m_GetFontFeatures = !!i1439[20]
  i1438.m_ClearDynamicDataOnBuild = !!i1439[21]
  i1438.m_AtlasWidth = i1439[22]
  i1438.m_AtlasHeight = i1439[23]
  i1438.m_AtlasPadding = i1439[24]
  i1438.m_AtlasRenderMode = i1439[25]
  var i1447 = i1439[26]
  var i1446 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1447.length; i += 1) {
    i1446.add(request.d('UnityEngine.TextCore.GlyphRect', i1447[i + 0]));
  }
  i1438.m_UsedGlyphRects = i1446
  var i1449 = i1439[27]
  var i1448 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1449.length; i += 1) {
    i1448.add(request.d('UnityEngine.TextCore.GlyphRect', i1449[i + 0]));
  }
  i1438.m_FreeGlyphRects = i1448
  i1438.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i1439[28], i1438.m_FontFeatureTable)
  i1438.m_ShouldReimportFontFeatures = !!i1439[29]
  var i1451 = i1439[30]
  var i1450 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1451.length; i += 2) {
  request.r(i1451[i + 0], i1451[i + 1], 1, i1450, '')
  }
  i1438.m_FallbackFontAssetTable = i1450
  var i1453 = i1439[31]
  var i1452 = []
  for(var i = 0; i < i1453.length; i += 1) {
    i1452.push( request.d('TMPro.TMP_FontWeightPair', i1453[i + 0]) );
  }
  i1438.m_FontWeightTable = i1452
  var i1455 = i1439[32]
  var i1454 = []
  for(var i = 0; i < i1455.length; i += 1) {
    i1454.push( request.d('TMPro.TMP_FontWeightPair', i1455[i + 0]) );
  }
  i1438.fontWeights = i1454
  i1438.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i1439[33], i1438.m_fontInfo)
  var i1457 = i1439[34]
  var i1456 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i1457.length; i += 1) {
    i1456.add(request.d('TMPro.TMP_Glyph', i1457[i + 0]));
  }
  i1438.m_glyphInfoList = i1456
  i1438.m_KerningTable = request.d('TMPro.KerningTable', i1439[35], i1438.m_KerningTable)
  var i1459 = i1439[36]
  var i1458 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1459.length; i += 2) {
  request.r(i1459[i + 0], i1459[i + 1], 1, i1458, '')
  }
  i1438.fallbackFontAssets = i1458
  i1438.m_Version = i1439[37]
  i1438.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1439[38], i1438.m_FaceInfo)
  request.r(i1439[39], i1439[40], 0, i1438, 'm_Material')
  return i1438
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i1460 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i1461 = data
  i1460.sourceFontFileName = i1461[0]
  i1460.sourceFontFileGUID = i1461[1]
  i1460.faceIndex = i1461[2]
  i1460.pointSizeSamplingMode = i1461[3]
  i1460.pointSize = i1461[4]
  i1460.padding = i1461[5]
  i1460.paddingMode = i1461[6]
  i1460.packingMode = i1461[7]
  i1460.atlasWidth = i1461[8]
  i1460.atlasHeight = i1461[9]
  i1460.characterSetSelectionMode = i1461[10]
  i1460.characterSequence = i1461[11]
  i1460.referencedFontAssetGUID = i1461[12]
  i1460.referencedTextAssetGUID = i1461[13]
  i1460.fontStyle = i1461[14]
  i1460.fontStyleModifier = i1461[15]
  i1460.renderMode = i1461[16]
  i1460.includeFontFeatures = !!i1461[17]
  return i1460
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i1464 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i1465 = data
  i1464.m_Index = i1465[0]
  i1464.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1465[1], i1464.m_Metrics)
  i1464.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1465[2], i1464.m_GlyphRect)
  i1464.m_Scale = i1465[3]
  i1464.m_AtlasIndex = i1465[4]
  i1464.m_ClassDefinitionType = i1465[5]
  return i1464
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i1466 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i1467 = data
  i1466.m_Width = i1467[0]
  i1466.m_Height = i1467[1]
  i1466.m_HorizontalBearingX = i1467[2]
  i1466.m_HorizontalBearingY = i1467[3]
  i1466.m_HorizontalAdvance = i1467[4]
  return i1466
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i1468 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i1469 = data
  i1468.m_X = i1469[0]
  i1468.m_Y = i1469[1]
  i1468.m_Width = i1469[2]
  i1468.m_Height = i1469[3]
  return i1468
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i1472 = root || request.c( 'TMPro.TMP_Character' )
  var i1473 = data
  i1472.m_ElementType = i1473[0]
  i1472.m_Unicode = i1473[1]
  i1472.m_GlyphIndex = i1473[2]
  i1472.m_Scale = i1473[3]
  return i1472
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i1478 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i1479 = data
  var i1481 = i1479[0]
  var i1480 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i1481.length; i += 1) {
    i1480.add(request.d('TMPro.MultipleSubstitutionRecord', i1481[i + 0]));
  }
  i1478.m_MultipleSubstitutionRecords = i1480
  var i1483 = i1479[1]
  var i1482 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i1483.length; i += 1) {
    i1482.add(request.d('TMPro.LigatureSubstitutionRecord', i1483[i + 0]));
  }
  i1478.m_LigatureSubstitutionRecords = i1482
  var i1485 = i1479[2]
  var i1484 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i1485.length; i += 1) {
    i1484.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i1485[i + 0]));
  }
  i1478.m_GlyphPairAdjustmentRecords = i1484
  var i1487 = i1479[3]
  var i1486 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i1487.length; i += 1) {
    i1486.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i1487[i + 0]));
  }
  i1478.m_MarkToBaseAdjustmentRecords = i1486
  var i1489 = i1479[4]
  var i1488 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i1489.length; i += 1) {
    i1488.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i1489[i + 0]));
  }
  i1478.m_MarkToMarkAdjustmentRecords = i1488
  return i1478
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i1492 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i1493 = data
  i1492.m_TargetGlyphID = i1493[0]
  i1492.m_SubstituteGlyphIDs = i1493[1]
  return i1492
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i1496 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i1497 = data
  i1496.m_ComponentGlyphIDs = i1497[0]
  i1496.m_LigatureGlyphID = i1497[1]
  return i1496
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i1500 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i1501 = data
  i1500.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1501[0], i1500.m_FirstAdjustmentRecord)
  i1500.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1501[1], i1500.m_SecondAdjustmentRecord)
  i1500.m_FeatureLookupFlags = i1501[2]
  return i1500
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i1504 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i1505 = data
  i1504.m_BaseGlyphID = i1505[0]
  i1504.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1505[1], i1504.m_BaseGlyphAnchorPoint)
  i1504.m_MarkGlyphID = i1505[2]
  i1504.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1505[3], i1504.m_MarkPositionAdjustment)
  return i1504
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i1508 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i1509 = data
  i1508.m_BaseMarkGlyphID = i1509[0]
  i1508.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1509[1], i1508.m_BaseMarkGlyphAnchorPoint)
  i1508.m_CombiningMarkGlyphID = i1509[2]
  i1508.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1509[3], i1508.m_CombiningMarkPositionAdjustment)
  return i1508
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i1514 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i1515 = data
  request.r(i1515[0], i1515[1], 0, i1514, 'regularTypeface')
  request.r(i1515[2], i1515[3], 0, i1514, 'italicTypeface')
  return i1514
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i1516 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i1517 = data
  i1516.Name = i1517[0]
  i1516.PointSize = i1517[1]
  i1516.Scale = i1517[2]
  i1516.CharacterCount = i1517[3]
  i1516.LineHeight = i1517[4]
  i1516.Baseline = i1517[5]
  i1516.Ascender = i1517[6]
  i1516.CapHeight = i1517[7]
  i1516.Descender = i1517[8]
  i1516.CenterLine = i1517[9]
  i1516.SuperscriptOffset = i1517[10]
  i1516.SubscriptOffset = i1517[11]
  i1516.SubSize = i1517[12]
  i1516.Underline = i1517[13]
  i1516.UnderlineThickness = i1517[14]
  i1516.strikethrough = i1517[15]
  i1516.strikethroughThickness = i1517[16]
  i1516.TabWidth = i1517[17]
  i1516.Padding = i1517[18]
  i1516.AtlasWidth = i1517[19]
  i1516.AtlasHeight = i1517[20]
  return i1516
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i1520 = root || request.c( 'TMPro.TMP_Glyph' )
  var i1521 = data
  i1520.id = i1521[0]
  i1520.x = i1521[1]
  i1520.y = i1521[2]
  i1520.width = i1521[3]
  i1520.height = i1521[4]
  i1520.xOffset = i1521[5]
  i1520.yOffset = i1521[6]
  i1520.xAdvance = i1521[7]
  i1520.scale = i1521[8]
  return i1520
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i1522 = root || request.c( 'TMPro.KerningTable' )
  var i1523 = data
  var i1525 = i1523[0]
  var i1524 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i1525.length; i += 1) {
    i1524.add(request.d('TMPro.KerningPair', i1525[i + 0]));
  }
  i1522.kerningPairs = i1524
  return i1522
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i1528 = root || request.c( 'TMPro.KerningPair' )
  var i1529 = data
  i1528.xOffset = i1529[0]
  i1528.m_FirstGlyph = i1529[1]
  i1528.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1529[2], i1528.m_FirstGlyphAdjustments)
  i1528.m_SecondGlyph = i1529[3]
  i1528.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1529[4], i1528.m_SecondGlyphAdjustments)
  i1528.m_IgnoreSpacingAdjustments = !!i1529[5]
  return i1528
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i1530 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i1531 = data
  i1530.m_FaceIndex = i1531[0]
  i1530.m_FamilyName = i1531[1]
  i1530.m_StyleName = i1531[2]
  i1530.m_PointSize = i1531[3]
  i1530.m_Scale = i1531[4]
  i1530.m_UnitsPerEM = i1531[5]
  i1530.m_LineHeight = i1531[6]
  i1530.m_AscentLine = i1531[7]
  i1530.m_CapLine = i1531[8]
  i1530.m_MeanLine = i1531[9]
  i1530.m_Baseline = i1531[10]
  i1530.m_DescentLine = i1531[11]
  i1530.m_SuperscriptOffset = i1531[12]
  i1530.m_SuperscriptSize = i1531[13]
  i1530.m_SubscriptOffset = i1531[14]
  i1530.m_SubscriptSize = i1531[15]
  i1530.m_UnderlineOffset = i1531[16]
  i1530.m_UnderlineThickness = i1531[17]
  i1530.m_StrikethroughOffset = i1531[18]
  i1530.m_StrikethroughThickness = i1531[19]
  i1530.m_TabWidth = i1531[20]
  return i1530
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i1532 = root || request.c( 'TMPro.TMP_Settings' )
  var i1533 = data
  i1532.assetVersion = i1533[0]
  i1532.m_TextWrappingMode = i1533[1]
  i1532.m_enableKerning = !!i1533[2]
  var i1535 = i1533[3]
  var i1534 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i1535.length; i += 1) {
    i1534.add(i1535[i + 0]);
  }
  i1532.m_ActiveFontFeatures = i1534
  i1532.m_enableExtraPadding = !!i1533[4]
  i1532.m_enableTintAllSprites = !!i1533[5]
  i1532.m_enableParseEscapeCharacters = !!i1533[6]
  i1532.m_EnableRaycastTarget = !!i1533[7]
  i1532.m_GetFontFeaturesAtRuntime = !!i1533[8]
  i1532.m_missingGlyphCharacter = i1533[9]
  i1532.m_ClearDynamicDataOnBuild = !!i1533[10]
  i1532.m_warningsDisabled = !!i1533[11]
  request.r(i1533[12], i1533[13], 0, i1532, 'm_defaultFontAsset')
  i1532.m_defaultFontAssetPath = i1533[14]
  i1532.m_defaultFontSize = i1533[15]
  i1532.m_defaultAutoSizeMinRatio = i1533[16]
  i1532.m_defaultAutoSizeMaxRatio = i1533[17]
  i1532.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i1533[18], i1533[19] )
  i1532.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i1533[20], i1533[21] )
  i1532.m_autoSizeTextContainer = !!i1533[22]
  i1532.m_IsTextObjectScaleStatic = !!i1533[23]
  var i1537 = i1533[24]
  var i1536 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1537.length; i += 2) {
  request.r(i1537[i + 0], i1537[i + 1], 1, i1536, '')
  }
  i1532.m_fallbackFontAssets = i1536
  i1532.m_matchMaterialPreset = !!i1533[25]
  i1532.m_HideSubTextObjects = !!i1533[26]
  request.r(i1533[27], i1533[28], 0, i1532, 'm_defaultSpriteAsset')
  i1532.m_defaultSpriteAssetPath = i1533[29]
  i1532.m_enableEmojiSupport = !!i1533[30]
  i1532.m_MissingCharacterSpriteUnicode = i1533[31]
  var i1539 = i1533[32]
  var i1538 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i1539.length; i += 2) {
  request.r(i1539[i + 0], i1539[i + 1], 1, i1538, '')
  }
  i1532.m_EmojiFallbackTextAssets = i1538
  i1532.m_defaultColorGradientPresetsPath = i1533[33]
  request.r(i1533[34], i1533[35], 0, i1532, 'm_defaultStyleSheet')
  i1532.m_StyleSheetsResourcePath = i1533[36]
  request.r(i1533[37], i1533[38], 0, i1532, 'm_leadingCharacters')
  request.r(i1533[39], i1533[40], 0, i1532, 'm_followingCharacters')
  i1532.m_UseModernHangulLineBreakingRules = !!i1533[41]
  return i1532
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i1542 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i1543 = data
  i1542.m_GlyphIndex = i1543[0]
  i1542.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i1543[1], i1542.m_GlyphValueRecord)
  return i1542
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i1544 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i1545 = data
  i1544.m_XPlacement = i1545[0]
  i1544.m_YPlacement = i1545[1]
  i1544.m_XAdvance = i1545[2]
  i1544.m_YAdvance = i1545[3]
  return i1544
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i1546 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i1547 = data
  request.r(i1547[0], i1547[1], 0, i1546, 'spriteSheet')
  var i1549 = i1547[2]
  var i1548 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i1549.length; i += 1) {
    i1548.add(request.d('TMPro.TMP_Sprite', i1549[i + 0]));
  }
  i1546.spriteInfoList = i1548
  var i1551 = i1547[3]
  var i1550 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i1551.length; i += 2) {
  request.r(i1551[i + 0], i1551[i + 1], 1, i1550, '')
  }
  i1546.fallbackSpriteAssets = i1550
  var i1553 = i1547[4]
  var i1552 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i1553.length; i += 1) {
    i1552.add(request.d('TMPro.TMP_SpriteCharacter', i1553[i + 0]));
  }
  i1546.m_SpriteCharacterTable = i1552
  var i1555 = i1547[5]
  var i1554 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i1555.length; i += 1) {
    i1554.add(request.d('TMPro.TMP_SpriteGlyph', i1555[i + 0]));
  }
  i1546.m_GlyphTable = i1554
  i1546.m_Version = i1547[6]
  i1546.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1547[7], i1546.m_FaceInfo)
  request.r(i1547[8], i1547[9], 0, i1546, 'm_Material')
  return i1546
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i1558 = root || request.c( 'TMPro.TMP_Sprite' )
  var i1559 = data
  i1558.name = i1559[0]
  i1558.hashCode = i1559[1]
  i1558.unicode = i1559[2]
  i1558.pivot = new pc.Vec2( i1559[3], i1559[4] )
  request.r(i1559[5], i1559[6], 0, i1558, 'sprite')
  i1558.id = i1559[7]
  i1558.x = i1559[8]
  i1558.y = i1559[9]
  i1558.width = i1559[10]
  i1558.height = i1559[11]
  i1558.xOffset = i1559[12]
  i1558.yOffset = i1559[13]
  i1558.xAdvance = i1559[14]
  i1558.scale = i1559[15]
  return i1558
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i1564 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i1565 = data
  i1564.m_Name = i1565[0]
  i1564.m_ElementType = i1565[1]
  i1564.m_Unicode = i1565[2]
  i1564.m_GlyphIndex = i1565[3]
  i1564.m_Scale = i1565[4]
  return i1564
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i1568 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i1569 = data
  request.r(i1569[0], i1569[1], 0, i1568, 'sprite')
  i1568.m_Index = i1569[2]
  i1568.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1569[3], i1568.m_Metrics)
  i1568.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1569[4], i1568.m_GlyphRect)
  i1568.m_Scale = i1569[5]
  i1568.m_AtlasIndex = i1569[6]
  i1568.m_ClassDefinitionType = i1569[7]
  return i1568
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i1570 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i1571 = data
  var i1573 = i1571[0]
  var i1572 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i1573.length; i += 1) {
    i1572.add(request.d('TMPro.TMP_Style', i1573[i + 0]));
  }
  i1570.m_StyleList = i1572
  return i1570
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i1576 = root || request.c( 'TMPro.TMP_Style' )
  var i1577 = data
  i1576.m_Name = i1577[0]
  i1576.m_HashCode = i1577[1]
  i1576.m_OpeningDefinition = i1577[2]
  i1576.m_ClosingDefinition = i1577[3]
  i1576.m_OpeningTagArray = i1577[4]
  i1576.m_ClosingTagArray = i1577[5]
  return i1576
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1578 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1579 = data
  var i1581 = i1579[0]
  var i1580 = []
  for(var i = 0; i < i1581.length; i += 1) {
    i1580.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1581[i + 0]) );
  }
  i1578.files = i1580
  i1578.componentToPrefabIds = i1579[1]
  return i1578
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1584 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1585 = data
  i1584.path = i1585[0]
  request.r(i1585[1], i1585[2], 0, i1584, 'unityObject')
  return i1584
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1586 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1587 = data
  var i1589 = i1587[0]
  var i1588 = []
  for(var i = 0; i < i1589.length; i += 1) {
    i1588.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1589[i + 0]) );
  }
  i1586.scriptsExecutionOrder = i1588
  var i1591 = i1587[1]
  var i1590 = []
  for(var i = 0; i < i1591.length; i += 1) {
    i1590.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1591[i + 0]) );
  }
  i1586.sortingLayers = i1590
  var i1593 = i1587[2]
  var i1592 = []
  for(var i = 0; i < i1593.length; i += 1) {
    i1592.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1593[i + 0]) );
  }
  i1586.cullingLayers = i1592
  i1586.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1587[3], i1586.timeSettings)
  i1586.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1587[4], i1586.physicsSettings)
  i1586.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1587[5], i1586.physics2DSettings)
  i1586.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1587[6], i1586.qualitySettings)
  i1586.enableRealtimeShadows = !!i1587[7]
  i1586.enableAutoInstancing = !!i1587[8]
  i1586.enableStaticBatching = !!i1587[9]
  i1586.enableDynamicBatching = !!i1587[10]
  i1586.usePreservativeDynamicBatching = !!i1587[11]
  i1586.lightmapEncodingQuality = i1587[12]
  i1586.desiredColorSpace = i1587[13]
  var i1595 = i1587[14]
  var i1594 = []
  for(var i = 0; i < i1595.length; i += 1) {
    i1594.push( i1595[i + 0] );
  }
  i1586.allTags = i1594
  return i1586
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1598 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1599 = data
  i1598.name = i1599[0]
  i1598.value = i1599[1]
  return i1598
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1602 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1603 = data
  i1602.id = i1603[0]
  i1602.name = i1603[1]
  i1602.value = i1603[2]
  return i1602
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1606 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1607 = data
  i1606.id = i1607[0]
  i1606.name = i1607[1]
  return i1606
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1608 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1609 = data
  i1608.fixedDeltaTime = i1609[0]
  i1608.maximumDeltaTime = i1609[1]
  i1608.timeScale = i1609[2]
  i1608.maximumParticleTimestep = i1609[3]
  return i1608
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1610 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1611 = data
  i1610.gravity = new pc.Vec3( i1611[0], i1611[1], i1611[2] )
  i1610.defaultSolverIterations = i1611[3]
  i1610.bounceThreshold = i1611[4]
  i1610.autoSyncTransforms = !!i1611[5]
  i1610.autoSimulation = !!i1611[6]
  var i1613 = i1611[7]
  var i1612 = []
  for(var i = 0; i < i1613.length; i += 1) {
    i1612.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1613[i + 0]) );
  }
  i1610.collisionMatrix = i1612
  return i1610
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1616 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1617 = data
  i1616.enabled = !!i1617[0]
  i1616.layerId = i1617[1]
  i1616.otherLayerId = i1617[2]
  return i1616
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1618 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1619 = data
  request.r(i1619[0], i1619[1], 0, i1618, 'material')
  i1618.gravity = new pc.Vec2( i1619[2], i1619[3] )
  i1618.positionIterations = i1619[4]
  i1618.velocityIterations = i1619[5]
  i1618.velocityThreshold = i1619[6]
  i1618.maxLinearCorrection = i1619[7]
  i1618.maxAngularCorrection = i1619[8]
  i1618.maxTranslationSpeed = i1619[9]
  i1618.maxRotationSpeed = i1619[10]
  i1618.baumgarteScale = i1619[11]
  i1618.baumgarteTOIScale = i1619[12]
  i1618.timeToSleep = i1619[13]
  i1618.linearSleepTolerance = i1619[14]
  i1618.angularSleepTolerance = i1619[15]
  i1618.defaultContactOffset = i1619[16]
  i1618.autoSimulation = !!i1619[17]
  i1618.queriesHitTriggers = !!i1619[18]
  i1618.queriesStartInColliders = !!i1619[19]
  i1618.callbacksOnDisable = !!i1619[20]
  i1618.reuseCollisionCallbacks = !!i1619[21]
  i1618.autoSyncTransforms = !!i1619[22]
  var i1621 = i1619[23]
  var i1620 = []
  for(var i = 0; i < i1621.length; i += 1) {
    i1620.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1621[i + 0]) );
  }
  i1618.collisionMatrix = i1620
  return i1618
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1624 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1625 = data
  i1624.enabled = !!i1625[0]
  i1624.layerId = i1625[1]
  i1624.otherLayerId = i1625[2]
  return i1624
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1626 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1627 = data
  var i1629 = i1627[0]
  var i1628 = []
  for(var i = 0; i < i1629.length; i += 1) {
    i1628.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1629[i + 0]) );
  }
  i1626.qualityLevels = i1628
  var i1631 = i1627[1]
  var i1630 = []
  for(var i = 0; i < i1631.length; i += 1) {
    i1630.push( i1631[i + 0] );
  }
  i1626.names = i1630
  i1626.shadows = i1627[2]
  i1626.anisotropicFiltering = i1627[3]
  i1626.antiAliasing = i1627[4]
  i1626.lodBias = i1627[5]
  i1626.shadowCascades = i1627[6]
  i1626.shadowDistance = i1627[7]
  i1626.shadowmaskMode = i1627[8]
  i1626.shadowProjection = i1627[9]
  i1626.shadowResolution = i1627[10]
  i1626.softParticles = !!i1627[11]
  i1626.softVegetation = !!i1627[12]
  i1626.activeColorSpace = i1627[13]
  i1626.desiredColorSpace = i1627[14]
  i1626.masterTextureLimit = i1627[15]
  i1626.maxQueuedFrames = i1627[16]
  i1626.particleRaycastBudget = i1627[17]
  i1626.pixelLightCount = i1627[18]
  i1626.realtimeReflectionProbes = !!i1627[19]
  i1626.shadowCascade2Split = i1627[20]
  i1626.shadowCascade4Split = new pc.Vec3( i1627[21], i1627[22], i1627[23] )
  i1626.streamingMipmapsActive = !!i1627[24]
  i1626.vSyncCount = i1627[25]
  i1626.asyncUploadBufferSize = i1627[26]
  i1626.asyncUploadTimeSlice = i1627[27]
  i1626.billboardsFaceCameraPosition = !!i1627[28]
  i1626.shadowNearPlaneOffset = i1627[29]
  i1626.streamingMipmapsMemoryBudget = i1627[30]
  i1626.maximumLODLevel = i1627[31]
  i1626.streamingMipmapsAddAllCameras = !!i1627[32]
  i1626.streamingMipmapsMaxLevelReduction = i1627[33]
  i1626.streamingMipmapsRenderersPerFrame = i1627[34]
  i1626.resolutionScalingFixedDPIFactor = i1627[35]
  i1626.streamingMipmapsMaxFileIORequests = i1627[36]
  i1626.currentQualityLevel = i1627[37]
  return i1626
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i1634 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i1635 = data
  i1634.m_XCoordinate = i1635[0]
  i1634.m_YCoordinate = i1635[1]
  return i1634
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i1636 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i1637 = data
  i1636.m_XPositionAdjustment = i1637[0]
  i1636.m_YPositionAdjustment = i1637[1]
  return i1636
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i1638 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i1639 = data
  i1638.xPlacement = i1639[0]
  i1638.yPlacement = i1639[1]
  i1638.xAdvance = i1639[2]
  i1638.yAdvance = i1639[3]
  return i1638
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

Deserializers.creativeName = "C1_2612_HuyNQ_OBP_V19_ThuLH";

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

Deserializers.buildID = "530ac8ff-3130-4b66-bed6-aa674456a5b3";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","InputSystem","InputSystem","RunInitialUpdate"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","InputSystem","Plugins","InputForUI","InputSystemProvider","Bootstrap"],["UnityEngine","InputSystem","UI","InputSystemUIInputModule","ResetDefaultActions"],["UnityEngine","InputSystem","InputSystem","RunInitializeInPlayer"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

