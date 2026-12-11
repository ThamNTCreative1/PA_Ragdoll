var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i396 = root || request.c( 'UnityEngine.JointSpring' )
  var i397 = data
  i396.spring = i397[0]
  i396.damper = i397[1]
  i396.targetPosition = i397[2]
  return i396
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i398 = root || request.c( 'UnityEngine.JointMotor' )
  var i399 = data
  i398.m_TargetVelocity = i399[0]
  i398.m_Force = i399[1]
  i398.m_FreeSpin = i399[2]
  return i398
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i400 = root || request.c( 'UnityEngine.JointLimits' )
  var i401 = data
  i400.m_Min = i401[0]
  i400.m_Max = i401[1]
  i400.m_Bounciness = i401[2]
  i400.m_BounceMinVelocity = i401[3]
  i400.m_ContactDistance = i401[4]
  i400.minBounce = i401[5]
  i400.maxBounce = i401[6]
  return i400
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i402 = root || request.c( 'UnityEngine.JointDrive' )
  var i403 = data
  i402.m_PositionSpring = i403[0]
  i402.m_PositionDamper = i403[1]
  i402.m_MaximumForce = i403[2]
  i402.m_UseAcceleration = i403[3]
  return i402
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i404 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i405 = data
  i404.m_Spring = i405[0]
  i404.m_Damper = i405[1]
  return i404
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i406 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i407 = data
  i406.m_Limit = i407[0]
  i406.m_Bounciness = i407[1]
  i406.m_ContactDistance = i407[2]
  return i406
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i408 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i409 = data
  i408.m_ExtremumSlip = i409[0]
  i408.m_ExtremumValue = i409[1]
  i408.m_AsymptoteSlip = i409[2]
  i408.m_AsymptoteValue = i409[3]
  i408.m_Stiffness = i409[4]
  return i408
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i410 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i411 = data
  i410.m_LowerAngle = i411[0]
  i410.m_UpperAngle = i411[1]
  return i410
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i412 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i413 = data
  i412.m_MotorSpeed = i413[0]
  i412.m_MaximumMotorTorque = i413[1]
  return i412
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i414 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i415 = data
  i414.m_DampingRatio = i415[0]
  i414.m_Frequency = i415[1]
  i414.m_Angle = i415[2]
  return i414
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i416 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i417 = data
  i416.m_LowerTranslation = i417[0]
  i416.m_UpperTranslation = i417[1]
  return i416
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i418 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i419 = data
  i418.name = i419[0]
  i418.width = i419[1]
  i418.height = i419[2]
  i418.mipmapCount = i419[3]
  i418.anisoLevel = i419[4]
  i418.filterMode = i419[5]
  i418.hdr = !!i419[6]
  i418.format = i419[7]
  i418.wrapMode = i419[8]
  i418.alphaIsTransparency = !!i419[9]
  i418.alphaSource = i419[10]
  i418.graphicsFormat = i419[11]
  i418.sRGBTexture = !!i419[12]
  i418.desiredColorSpace = i419[13]
  i418.wrapU = i419[14]
  i418.wrapV = i419[15]
  return i418
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i420 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i421 = data
  i420.name = i421[0]
  i420.index = i421[1]
  i420.startup = !!i421[2]
  return i420
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i422 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i423 = data
  i422.aspect = i423[0]
  i422.orthographic = !!i423[1]
  i422.orthographicSize = i423[2]
  i422.backgroundColor = new pc.Color(i423[3], i423[4], i423[5], i423[6])
  i422.nearClipPlane = i423[7]
  i422.farClipPlane = i423[8]
  i422.fieldOfView = i423[9]
  i422.depth = i423[10]
  i422.clearFlags = i423[11]
  i422.cullingMask = i423[12]
  i422.rect = i423[13]
  request.r(i423[14], i423[15], 0, i422, 'targetTexture')
  i422.usePhysicalProperties = !!i423[16]
  i422.focalLength = i423[17]
  i422.sensorSize = new pc.Vec2( i423[18], i423[19] )
  i422.lensShift = new pc.Vec2( i423[20], i423[21] )
  i422.gateFit = i423[22]
  i422.commandBufferCount = i423[23]
  i422.cameraType = i423[24]
  i422.enabled = !!i423[25]
  return i422
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i424 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i425 = data
  i424.name = i425[0]
  i424.tagId = i425[1]
  i424.enabled = !!i425[2]
  i424.isStatic = !!i425[3]
  i424.layer = i425[4]
  return i424
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i426 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i427 = data
  i426.pivot = new pc.Vec2( i427[0], i427[1] )
  i426.anchorMin = new pc.Vec2( i427[2], i427[3] )
  i426.anchorMax = new pc.Vec2( i427[4], i427[5] )
  i426.sizeDelta = new pc.Vec2( i427[6], i427[7] )
  i426.anchoredPosition3D = new pc.Vec3( i427[8], i427[9], i427[10] )
  i426.rotation = new pc.Quat(i427[11], i427[12], i427[13], i427[14])
  i426.scale = new pc.Vec3( i427[15], i427[16], i427[17] )
  return i426
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i428 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i429 = data
  i428.planeDistance = i429[0]
  i428.referencePixelsPerUnit = i429[1]
  i428.isFallbackOverlay = !!i429[2]
  i428.renderMode = i429[3]
  i428.renderOrder = i429[4]
  i428.sortingLayerName = i429[5]
  i428.sortingOrder = i429[6]
  i428.scaleFactor = i429[7]
  request.r(i429[8], i429[9], 0, i428, 'worldCamera')
  i428.overrideSorting = !!i429[10]
  i428.pixelPerfect = !!i429[11]
  i428.targetDisplay = i429[12]
  i428.overridePixelPerfect = !!i429[13]
  i428.enabled = !!i429[14]
  return i428
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i430 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i431 = data
  i430.m_UiScaleMode = i431[0]
  i430.m_ReferencePixelsPerUnit = i431[1]
  i430.m_ScaleFactor = i431[2]
  i430.m_ReferenceResolution = new pc.Vec2( i431[3], i431[4] )
  i430.m_ScreenMatchMode = i431[5]
  i430.m_MatchWidthOrHeight = i431[6]
  i430.m_PhysicalUnit = i431[7]
  i430.m_FallbackScreenDPI = i431[8]
  i430.m_DefaultSpriteDPI = i431[9]
  i430.m_DynamicPixelsPerUnit = i431[10]
  i430.m_PresetInfoIsWorld = !!i431[11]
  return i430
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i432 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i433 = data
  i432.cullTransparentMesh = !!i433[0]
  return i432
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i434 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i435 = data
  request.r(i435[0], i435[1], 0, i434, 'm_Texture')
  i434.m_UVRect = UnityEngine.Rect.MinMaxRect(i435[2], i435[3], i435[4], i435[5])
  request.r(i435[6], i435[7], 0, i434, 'm_Material')
  i434.m_Maskable = !!i435[8]
  i434.m_Color = new pc.Color(i435[9], i435[10], i435[11], i435[12])
  i434.m_RaycastTarget = !!i435[13]
  i434.m_RaycastPadding = new pc.Vec4( i435[14], i435[15], i435[16], i435[17] )
  return i434
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i436 = root || request.c( 'UnityEngine.UI.Image' )
  var i437 = data
  request.r(i437[0], i437[1], 0, i436, 'm_Sprite')
  i436.m_Type = i437[2]
  i436.m_PreserveAspect = !!i437[3]
  i436.m_FillCenter = !!i437[4]
  i436.m_FillMethod = i437[5]
  i436.m_FillAmount = i437[6]
  i436.m_FillClockwise = !!i437[7]
  i436.m_FillOrigin = i437[8]
  i436.m_UseSpriteMesh = !!i437[9]
  i436.m_PixelsPerUnitMultiplier = i437[10]
  request.r(i437[11], i437[12], 0, i436, 'm_Material')
  i436.m_Maskable = !!i437[13]
  i436.m_Color = new pc.Color(i437[14], i437[15], i437[16], i437[17])
  i436.m_RaycastTarget = !!i437[18]
  i436.m_RaycastPadding = new pc.Vec4( i437[19], i437[20], i437[21], i437[22] )
  return i436
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i438 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i439 = data
  request.r(i439[0], i439[1], 0, i438, 'clip')
  request.r(i439[2], i439[3], 0, i438, 'outputAudioMixerGroup')
  i438.playOnAwake = !!i439[4]
  i438.loop = !!i439[5]
  i438.time = i439[6]
  i438.volume = i439[7]
  i438.pitch = i439[8]
  i438.enabled = !!i439[9]
  return i438
}

Deserializers["MelonAd.ControlWhalePLA"] = function (request, data, root) {
  var i440 = root || request.c( 'MelonAd.ControlWhalePLA' )
  var i441 = data
  request.r(i441[0], i441[1], 0, i440, 'BGM')
  i440.targetCount = i441[2]
  i440.upgradeAt = i441[3]
  i440.whaleSpeed = i441[4]
  i440.turnSpeed = i441[5]
  i440.whaleScale = i441[6]
  i440.charScale = i441[7]
  i440.EndTime = i441[8]
  request.r(i441[9], i441[10], 0, i440, 'canvasRect')
  request.r(i441[11], i441[12], 0, i440, 'world')
  request.r(i441[13], i441[14], 0, i440, 'skyStrip')
  request.r(i441[15], i441[16], 0, i440, 'waterStrip')
  request.r(i441[17], i441[18], 0, i440, 'surfaceLine')
  request.r(i441[19], i441[20], 0, i440, 'weedBackRoot')
  request.r(i441[21], i441[22], 0, i440, 'fishRoot')
  request.r(i441[23], i441[24], 0, i440, 'whaleRoot')
  request.r(i441[25], i441[26], 0, i440, 'charRoot')
  request.r(i441[27], i441[28], 0, i440, 'fxRoot')
  request.r(i441[29], i441[30], 0, i440, 'weedFrontRoot')
  request.r(i441[31], i441[32], 0, i440, 'uiRoot')
  request.r(i441[33], i441[34], 0, i440, 'hud')
  request.r(i441[35], i441[36], 0, i440, 'hudIcon')
  request.r(i441[37], i441[38], 0, i440, 'digitTens')
  request.r(i441[39], i441[40], 0, i440, 'digitOnes')
  request.r(i441[41], i441[42], 0, i440, 'hintControl')
  request.r(i441[43], i441[44], 0, i440, 'hintCatch')
  request.r(i441[45], i441[46], 0, i440, 'joyBase')
  request.r(i441[47], i441[48], 0, i440, 'joyKnob')
  request.r(i441[49], i441[50], 0, i440, 'tutRing')
  request.r(i441[51], i441[52], 0, i440, 'tutKnob')
  request.r(i441[53], i441[54], 0, i440, 'tutHand')
  request.r(i441[55], i441[56], 0, i440, 'upgradePanel')
  request.r(i441[57], i441[58], 0, i440, 'upgradeDim')
  request.r(i441[59], i441[60], 0, i440, 'upgradeCard')
  request.r(i441[61], i441[62], 0, i440, 'upgradeFinger')
  request.r(i441[63], i441[64], 0, i440, 'bgmSource')
  var i443 = i441[65]
  var i442 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.AudioSource')))
  for(var i = 0; i < i443.length; i += 2) {
  request.r(i443[i + 0], i443[i + 1], 1, i442, '')
  }
  i440.sfxSources = i442
  var i445 = i441[66]
  var i444 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Sprite')))
  for(var i = 0; i < i445.length; i += 2) {
  request.r(i445[i + 0], i445[i + 1], 1, i444, '')
  }
  i440.skinSprites = i444
  var i447 = i441[67]
  var i446 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Vector4')))
  for(var i = 0; i < i447.length; i += 4) {
    i446.add(new pc.Vec4( i447[i + 0], i447[i + 1], i447[i + 2], i447[i + 3] ));
  }
  i440.skinRects = i446
  i440.melonSkinChance = i441[68]
  var i449 = i441[69]
  var i448 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Sprite')))
  for(var i = 0; i < i449.length; i += 2) {
  request.r(i449[i + 0], i449[i + 1], 1, i448, '')
  }
  i440.whaleSprites = i448
  var i451 = i441[70]
  var i450 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Vector4')))
  for(var i = 0; i < i451.length; i += 4) {
    i450.add(new pc.Vec4( i451[i + 0], i451[i + 1], i451[i + 2], i451[i + 3] ));
  }
  i440.whaleRects = i450
  var i453 = i441[71]
  var i452 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Sprite')))
  for(var i = 0; i < i453.length; i += 2) {
  request.r(i453[i + 0], i453[i + 1], 1, i452, '')
  }
  i440.digits = i452
  request.r(i441[72], i441[73], 0, i440, 'bloodSprite')
  request.r(i441[74], i441[75], 0, i440, 'bloodChunkSprite')
  request.r(i441[76], i441[77], 0, i440, 'bubbleSprite')
  request.r(i441[78], i441[79], 0, i440, 'fishSprite')
  request.r(i441[80], i441[81], 0, i440, 'weedTall')
  request.r(i441[82], i441[83], 0, i440, 'weedSmallA')
  request.r(i441[84], i441[85], 0, i440, 'weedSmallB')
  request.r(i441[86], i441[87], 0, i440, 'clickSfx')
  request.r(i441[88], i441[89], 0, i440, 'hitSfx')
  request.r(i441[90], i441[91], 0, i440, 'upgradeSfx')
  var i455 = i441[92]
  var i454 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.AudioClip')))
  for(var i = 0; i < i455.length; i += 2) {
  request.r(i455[i + 0], i455[i + 1], 1, i454, '')
  }
  i440.deathSfx = i454
  i440.bgmVolume = i441[93]
  i440.sfxVolume = i441[94]
  i440.surfaceY = i441[95]
  i440.groundY = i441[96]
  i440.minWorldHalf = i441[97]
  i440.startMelons = i441[98]
  i440.minAlive = i441[99]
  return i440
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i464 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i465 = data
  i464.ambientIntensity = i465[0]
  i464.reflectionIntensity = i465[1]
  i464.ambientMode = i465[2]
  i464.ambientLight = new pc.Color(i465[3], i465[4], i465[5], i465[6])
  i464.ambientSkyColor = new pc.Color(i465[7], i465[8], i465[9], i465[10])
  i464.ambientGroundColor = new pc.Color(i465[11], i465[12], i465[13], i465[14])
  i464.ambientEquatorColor = new pc.Color(i465[15], i465[16], i465[17], i465[18])
  i464.fogColor = new pc.Color(i465[19], i465[20], i465[21], i465[22])
  i464.fogEndDistance = i465[23]
  i464.fogStartDistance = i465[24]
  i464.fogDensity = i465[25]
  i464.fog = !!i465[26]
  request.r(i465[27], i465[28], 0, i464, 'skybox')
  i464.fogMode = i465[29]
  var i467 = i465[30]
  var i466 = []
  for(var i = 0; i < i467.length; i += 1) {
    i466.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i467[i + 0]) );
  }
  i464.lightmaps = i466
  i464.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i465[31], i464.lightProbes)
  i464.lightmapsMode = i465[32]
  i464.mixedBakeMode = i465[33]
  i464.environmentLightingMode = i465[34]
  i464.ambientProbe = new pc.SphericalHarmonicsL2(i465[35])
  request.r(i465[36], i465[37], 0, i464, 'customReflection')
  request.r(i465[38], i465[39], 0, i464, 'defaultReflection')
  i464.defaultReflectionMode = i465[40]
  i464.defaultReflectionResolution = i465[41]
  i464.sunLightObjectId = i465[42]
  i464.pixelLightCount = i465[43]
  i464.defaultReflectionHDR = !!i465[44]
  i464.hasLightDataAsset = !!i465[45]
  i464.hasManualGenerate = !!i465[46]
  return i464
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i470 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i471 = data
  request.r(i471[0], i471[1], 0, i470, 'lightmapColor')
  request.r(i471[2], i471[3], 0, i470, 'lightmapDirection')
  request.r(i471[4], i471[5], 0, i470, 'shadowMask')
  return i470
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i472 = root || new UnityEngine.LightProbes()
  var i473 = data
  return i472
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i480 = root || new pc.UnityMaterial()
  var i481 = data
  i480.name = i481[0]
  request.r(i481[1], i481[2], 0, i480, 'shader')
  i480.renderQueue = i481[3]
  i480.enableInstancing = !!i481[4]
  var i483 = i481[5]
  var i482 = []
  for(var i = 0; i < i483.length; i += 1) {
    i482.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i483[i + 0]) );
  }
  i480.floatParameters = i482
  var i485 = i481[6]
  var i484 = []
  for(var i = 0; i < i485.length; i += 1) {
    i484.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i485[i + 0]) );
  }
  i480.colorParameters = i484
  var i487 = i481[7]
  var i486 = []
  for(var i = 0; i < i487.length; i += 1) {
    i486.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i487[i + 0]) );
  }
  i480.vectorParameters = i486
  var i489 = i481[8]
  var i488 = []
  for(var i = 0; i < i489.length; i += 1) {
    i488.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i489[i + 0]) );
  }
  i480.textureParameters = i488
  var i491 = i481[9]
  var i490 = []
  for(var i = 0; i < i491.length; i += 1) {
    i490.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i491[i + 0]) );
  }
  i480.materialFlags = i490
  return i480
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i494 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i495 = data
  i494.name = i495[0]
  i494.value = i495[1]
  return i494
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i498 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i499 = data
  i498.name = i499[0]
  i498.value = new pc.Color(i499[1], i499[2], i499[3], i499[4])
  return i498
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i502 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i503 = data
  i502.name = i503[0]
  i502.value = new pc.Vec4( i503[1], i503[2], i503[3], i503[4] )
  return i502
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i506 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i507 = data
  i506.name = i507[0]
  request.r(i507[1], i507[2], 0, i506, 'value')
  return i506
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i510 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i511 = data
  i510.name = i511[0]
  i510.enabled = !!i511[1]
  return i510
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i512 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i513 = data
  var i515 = i513[0]
  var i514 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i515.length; i += 1) {
    i514.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i515[i + 0]));
  }
  i512.ShaderCompilationErrors = i514
  i512.name = i513[1]
  i512.guid = i513[2]
  var i517 = i513[3]
  var i516 = []
  for(var i = 0; i < i517.length; i += 1) {
    i516.push( i517[i + 0] );
  }
  i512.shaderDefinedKeywords = i516
  var i519 = i513[4]
  var i518 = []
  for(var i = 0; i < i519.length; i += 1) {
    i518.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i519[i + 0]) );
  }
  i512.passes = i518
  var i521 = i513[5]
  var i520 = []
  for(var i = 0; i < i521.length; i += 1) {
    i520.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i521[i + 0]) );
  }
  i512.usePasses = i520
  var i523 = i513[6]
  var i522 = []
  for(var i = 0; i < i523.length; i += 1) {
    i522.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i523[i + 0]) );
  }
  i512.defaultParameterValues = i522
  request.r(i513[7], i513[8], 0, i512, 'unityFallbackShader')
  i512.readDepth = !!i513[9]
  i512.hasDepthOnlyPass = !!i513[10]
  i512.isCreatedByShaderGraph = !!i513[11]
  i512.disableBatching = !!i513[12]
  i512.compiled = !!i513[13]
  return i512
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i526 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i527 = data
  i526.shaderName = i527[0]
  i526.errorMessage = i527[1]
  return i526
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i532 = root || new pc.UnityShaderPass()
  var i533 = data
  i532.id = i533[0]
  i532.subShaderIndex = i533[1]
  i532.name = i533[2]
  i532.passType = i533[3]
  i532.grabPassTextureName = i533[4]
  i532.usePass = !!i533[5]
  i532.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i533[6], i532.zTest)
  i532.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i533[7], i532.zWrite)
  i532.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i533[8], i532.culling)
  i532.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i533[9], i532.blending)
  i532.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i533[10], i532.alphaBlending)
  i532.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i533[11], i532.colorWriteMask)
  i532.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i533[12], i532.offsetUnits)
  i532.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i533[13], i532.offsetFactor)
  i532.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i533[14], i532.stencilRef)
  i532.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i533[15], i532.stencilReadMask)
  i532.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i533[16], i532.stencilWriteMask)
  i532.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i533[17], i532.stencilOp)
  i532.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i533[18], i532.stencilOpFront)
  i532.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i533[19], i532.stencilOpBack)
  var i535 = i533[20]
  var i534 = []
  for(var i = 0; i < i535.length; i += 1) {
    i534.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i535[i + 0]) );
  }
  i532.tags = i534
  var i537 = i533[21]
  var i536 = []
  for(var i = 0; i < i537.length; i += 1) {
    i536.push( i537[i + 0] );
  }
  i532.passDefinedKeywords = i536
  var i539 = i533[22]
  var i538 = []
  for(var i = 0; i < i539.length; i += 1) {
    i538.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i539[i + 0]) );
  }
  i532.passDefinedKeywordGroups = i538
  var i541 = i533[23]
  var i540 = []
  for(var i = 0; i < i541.length; i += 1) {
    i540.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i541[i + 0]) );
  }
  i532.variants = i540
  var i543 = i533[24]
  var i542 = []
  for(var i = 0; i < i543.length; i += 1) {
    i542.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i543[i + 0]) );
  }
  i532.excludedVariants = i542
  i532.hasDepthReader = !!i533[25]
  return i532
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i544 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i545 = data
  i544.val = i545[0]
  i544.name = i545[1]
  return i544
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i546 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i547 = data
  i546.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i547[0], i546.src)
  i546.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i547[1], i546.dst)
  i546.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i547[2], i546.op)
  return i546
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i548 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i549 = data
  i548.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i549[0], i548.pass)
  i548.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i549[1], i548.fail)
  i548.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i549[2], i548.zFail)
  i548.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i549[3], i548.comp)
  return i548
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i552 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i553 = data
  i552.name = i553[0]
  i552.value = i553[1]
  return i552
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i556 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i557 = data
  var i559 = i557[0]
  var i558 = []
  for(var i = 0; i < i559.length; i += 1) {
    i558.push( i559[i + 0] );
  }
  i556.keywords = i558
  i556.hasDiscard = !!i557[1]
  return i556
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i562 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i563 = data
  i562.passId = i563[0]
  i562.subShaderIndex = i563[1]
  var i565 = i563[2]
  var i564 = []
  for(var i = 0; i < i565.length; i += 1) {
    i564.push( i565[i + 0] );
  }
  i562.keywords = i564
  i562.vertexProgram = i563[3]
  i562.fragmentProgram = i563[4]
  i562.exportedForWebGl2 = !!i563[5]
  i562.readDepth = !!i563[6]
  return i562
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i568 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i569 = data
  request.r(i569[0], i569[1], 0, i568, 'shader')
  i568.pass = i569[2]
  return i568
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i572 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i573 = data
  i572.name = i573[0]
  i572.type = i573[1]
  i572.value = new pc.Vec4( i573[2], i573[3], i573[4], i573[5] )
  i572.textureValue = i573[6]
  i572.shaderPropertyFlag = i573[7]
  return i572
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i574 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i575 = data
  i574.name = i575[0]
  request.r(i575[1], i575[2], 0, i574, 'texture')
  i574.aabb = i575[3]
  i574.vertices = i575[4]
  i574.triangles = i575[5]
  i574.textureRect = UnityEngine.Rect.MinMaxRect(i575[6], i575[7], i575[8], i575[9])
  i574.packedRect = UnityEngine.Rect.MinMaxRect(i575[10], i575[11], i575[12], i575[13])
  i574.border = new pc.Vec4( i575[14], i575[15], i575[16], i575[17] )
  i574.transparency = i575[18]
  i574.bounds = i575[19]
  i574.pixelsPerUnit = i575[20]
  i574.textureWidth = i575[21]
  i574.textureHeight = i575[22]
  i574.nativeSize = new pc.Vec2( i575[23], i575[24] )
  i574.pivot = new pc.Vec2( i575[25], i575[26] )
  i574.textureRectOffset = new pc.Vec2( i575[27], i575[28] )
  return i574
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i576 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i577 = data
  i576.name = i577[0]
  return i576
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i578 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i579 = data
  i578.name = i579[0]
  i578.ascent = i579[1]
  i578.originalLineHeight = i579[2]
  i578.fontSize = i579[3]
  var i581 = i579[4]
  var i580 = []
  for(var i = 0; i < i581.length; i += 1) {
    i580.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i581[i + 0]) );
  }
  i578.characterInfo = i580
  request.r(i579[5], i579[6], 0, i578, 'texture')
  i578.originalFontSize = i579[7]
  return i578
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i584 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i585 = data
  i584.index = i585[0]
  i584.advance = i585[1]
  i584.bearing = i585[2]
  i584.glyphWidth = i585[3]
  i584.glyphHeight = i585[4]
  i584.minX = i585[5]
  i584.maxX = i585[6]
  i584.minY = i585[7]
  i584.maxY = i585[8]
  i584.uvBottomLeftX = i585[9]
  i584.uvBottomLeftY = i585[10]
  i584.uvBottomRightX = i585[11]
  i584.uvBottomRightY = i585[12]
  i584.uvTopLeftX = i585[13]
  i584.uvTopLeftY = i585[14]
  i584.uvTopRightX = i585[15]
  i584.uvTopRightY = i585[16]
  return i584
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i586 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i587 = data
  i586.name = i587[0]
  i586.bytes64 = i587[1]
  i586.data = i587[2]
  return i586
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i588 = root || request.c( 'TMPro.TMP_Settings' )
  var i589 = data
  i588.assetVersion = i589[0]
  i588.m_TextWrappingMode = i589[1]
  i588.m_enableKerning = !!i589[2]
  var i591 = i589[3]
  var i590 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i591.length; i += 1) {
    i590.add(i591[i + 0]);
  }
  i588.m_ActiveFontFeatures = i590
  i588.m_enableExtraPadding = !!i589[4]
  i588.m_enableTintAllSprites = !!i589[5]
  i588.m_enableParseEscapeCharacters = !!i589[6]
  i588.m_EnableRaycastTarget = !!i589[7]
  i588.m_GetFontFeaturesAtRuntime = !!i589[8]
  i588.m_missingGlyphCharacter = i589[9]
  i588.m_ClearDynamicDataOnBuild = !!i589[10]
  i588.m_warningsDisabled = !!i589[11]
  request.r(i589[12], i589[13], 0, i588, 'm_defaultFontAsset')
  i588.m_defaultFontAssetPath = i589[14]
  i588.m_defaultFontSize = i589[15]
  i588.m_defaultAutoSizeMinRatio = i589[16]
  i588.m_defaultAutoSizeMaxRatio = i589[17]
  i588.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i589[18], i589[19] )
  i588.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i589[20], i589[21] )
  i588.m_autoSizeTextContainer = !!i589[22]
  i588.m_IsTextObjectScaleStatic = !!i589[23]
  var i593 = i589[24]
  var i592 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i593.length; i += 2) {
  request.r(i593[i + 0], i593[i + 1], 1, i592, '')
  }
  i588.m_fallbackFontAssets = i592
  i588.m_matchMaterialPreset = !!i589[25]
  i588.m_HideSubTextObjects = !!i589[26]
  request.r(i589[27], i589[28], 0, i588, 'm_defaultSpriteAsset')
  i588.m_defaultSpriteAssetPath = i589[29]
  i588.m_enableEmojiSupport = !!i589[30]
  i588.m_MissingCharacterSpriteUnicode = i589[31]
  var i595 = i589[32]
  var i594 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i595.length; i += 2) {
  request.r(i595[i + 0], i595[i + 1], 1, i594, '')
  }
  i588.m_EmojiFallbackTextAssets = i594
  i588.m_defaultColorGradientPresetsPath = i589[33]
  request.r(i589[34], i589[35], 0, i588, 'm_defaultStyleSheet')
  i588.m_StyleSheetsResourcePath = i589[36]
  request.r(i589[37], i589[38], 0, i588, 'm_leadingCharacters')
  request.r(i589[39], i589[40], 0, i588, 'm_followingCharacters')
  i588.m_UseModernHangulLineBreakingRules = !!i589[41]
  return i588
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i602 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i603 = data
  i602.normalStyle = i603[0]
  i602.normalSpacingOffset = i603[1]
  i602.boldStyle = i603[2]
  i602.boldSpacing = i603[3]
  i602.italicStyle = i603[4]
  i602.tabSize = i603[5]
  request.r(i603[6], i603[7], 0, i602, 'atlas')
  i602.m_SourceFontFileGUID = i603[8]
  i602.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i603[9], i602.m_CreationSettings)
  request.r(i603[10], i603[11], 0, i602, 'm_SourceFontFile')
  i602.m_SourceFontFilePath = i603[12]
  i602.m_AtlasPopulationMode = i603[13]
  i602.InternalDynamicOS = !!i603[14]
  var i605 = i603[15]
  var i604 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i605.length; i += 1) {
    i604.add(request.d('UnityEngine.TextCore.Glyph', i605[i + 0]));
  }
  i602.m_GlyphTable = i604
  var i607 = i603[16]
  var i606 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i607.length; i += 1) {
    i606.add(request.d('TMPro.TMP_Character', i607[i + 0]));
  }
  i602.m_CharacterTable = i606
  var i609 = i603[17]
  var i608 = []
  for(var i = 0; i < i609.length; i += 2) {
  request.r(i609[i + 0], i609[i + 1], 2, i608, '')
  }
  i602.m_AtlasTextures = i608
  i602.m_AtlasTextureIndex = i603[18]
  i602.m_IsMultiAtlasTexturesEnabled = !!i603[19]
  i602.m_GetFontFeatures = !!i603[20]
  i602.m_ClearDynamicDataOnBuild = !!i603[21]
  i602.m_AtlasWidth = i603[22]
  i602.m_AtlasHeight = i603[23]
  i602.m_AtlasPadding = i603[24]
  i602.m_AtlasRenderMode = i603[25]
  var i611 = i603[26]
  var i610 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i611.length; i += 1) {
    i610.add(request.d('UnityEngine.TextCore.GlyphRect', i611[i + 0]));
  }
  i602.m_UsedGlyphRects = i610
  var i613 = i603[27]
  var i612 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i613.length; i += 1) {
    i612.add(request.d('UnityEngine.TextCore.GlyphRect', i613[i + 0]));
  }
  i602.m_FreeGlyphRects = i612
  i602.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i603[28], i602.m_FontFeatureTable)
  i602.m_ShouldReimportFontFeatures = !!i603[29]
  var i615 = i603[30]
  var i614 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i615.length; i += 2) {
  request.r(i615[i + 0], i615[i + 1], 1, i614, '')
  }
  i602.m_FallbackFontAssetTable = i614
  var i617 = i603[31]
  var i616 = []
  for(var i = 0; i < i617.length; i += 1) {
    i616.push( request.d('TMPro.TMP_FontWeightPair', i617[i + 0]) );
  }
  i602.m_FontWeightTable = i616
  var i619 = i603[32]
  var i618 = []
  for(var i = 0; i < i619.length; i += 1) {
    i618.push( request.d('TMPro.TMP_FontWeightPair', i619[i + 0]) );
  }
  i602.fontWeights = i618
  i602.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i603[33], i602.m_fontInfo)
  var i621 = i603[34]
  var i620 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i621.length; i += 1) {
    i620.add(request.d('TMPro.TMP_Glyph', i621[i + 0]));
  }
  i602.m_glyphInfoList = i620
  i602.m_KerningTable = request.d('TMPro.KerningTable', i603[35], i602.m_KerningTable)
  var i623 = i603[36]
  var i622 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i623.length; i += 2) {
  request.r(i623[i + 0], i623[i + 1], 1, i622, '')
  }
  i602.fallbackFontAssets = i622
  i602.m_Version = i603[37]
  i602.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i603[38], i602.m_FaceInfo)
  request.r(i603[39], i603[40], 0, i602, 'm_Material')
  return i602
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i624 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i625 = data
  i624.sourceFontFileName = i625[0]
  i624.sourceFontFileGUID = i625[1]
  i624.faceIndex = i625[2]
  i624.pointSizeSamplingMode = i625[3]
  i624.pointSize = i625[4]
  i624.padding = i625[5]
  i624.paddingMode = i625[6]
  i624.packingMode = i625[7]
  i624.atlasWidth = i625[8]
  i624.atlasHeight = i625[9]
  i624.characterSetSelectionMode = i625[10]
  i624.characterSequence = i625[11]
  i624.referencedFontAssetGUID = i625[12]
  i624.referencedTextAssetGUID = i625[13]
  i624.fontStyle = i625[14]
  i624.fontStyleModifier = i625[15]
  i624.renderMode = i625[16]
  i624.includeFontFeatures = !!i625[17]
  return i624
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i628 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i629 = data
  i628.m_Index = i629[0]
  i628.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i629[1], i628.m_Metrics)
  i628.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i629[2], i628.m_GlyphRect)
  i628.m_Scale = i629[3]
  i628.m_AtlasIndex = i629[4]
  i628.m_ClassDefinitionType = i629[5]
  return i628
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i630 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i631 = data
  i630.m_Width = i631[0]
  i630.m_Height = i631[1]
  i630.m_HorizontalBearingX = i631[2]
  i630.m_HorizontalBearingY = i631[3]
  i630.m_HorizontalAdvance = i631[4]
  return i630
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i632 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i633 = data
  i632.m_X = i633[0]
  i632.m_Y = i633[1]
  i632.m_Width = i633[2]
  i632.m_Height = i633[3]
  return i632
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i636 = root || request.c( 'TMPro.TMP_Character' )
  var i637 = data
  i636.m_ElementType = i637[0]
  i636.m_Unicode = i637[1]
  i636.m_GlyphIndex = i637[2]
  i636.m_Scale = i637[3]
  return i636
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i642 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i643 = data
  var i645 = i643[0]
  var i644 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i645.length; i += 1) {
    i644.add(request.d('TMPro.MultipleSubstitutionRecord', i645[i + 0]));
  }
  i642.m_MultipleSubstitutionRecords = i644
  var i647 = i643[1]
  var i646 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i647.length; i += 1) {
    i646.add(request.d('TMPro.LigatureSubstitutionRecord', i647[i + 0]));
  }
  i642.m_LigatureSubstitutionRecords = i646
  var i649 = i643[2]
  var i648 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i649.length; i += 1) {
    i648.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i649[i + 0]));
  }
  i642.m_GlyphPairAdjustmentRecords = i648
  var i651 = i643[3]
  var i650 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i651.length; i += 1) {
    i650.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i651[i + 0]));
  }
  i642.m_MarkToBaseAdjustmentRecords = i650
  var i653 = i643[4]
  var i652 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i653.length; i += 1) {
    i652.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i653[i + 0]));
  }
  i642.m_MarkToMarkAdjustmentRecords = i652
  return i642
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i656 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i657 = data
  i656.m_TargetGlyphID = i657[0]
  i656.m_SubstituteGlyphIDs = i657[1]
  return i656
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i660 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i661 = data
  i660.m_ComponentGlyphIDs = i661[0]
  i660.m_LigatureGlyphID = i661[1]
  return i660
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i664 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i665 = data
  i664.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i665[0], i664.m_FirstAdjustmentRecord)
  i664.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i665[1], i664.m_SecondAdjustmentRecord)
  i664.m_FeatureLookupFlags = i665[2]
  return i664
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i666 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i667 = data
  i666.m_GlyphIndex = i667[0]
  i666.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i667[1], i666.m_GlyphValueRecord)
  return i666
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i668 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i669 = data
  i668.m_XPlacement = i669[0]
  i668.m_YPlacement = i669[1]
  i668.m_XAdvance = i669[2]
  i668.m_YAdvance = i669[3]
  return i668
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i672 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i673 = data
  i672.m_BaseGlyphID = i673[0]
  i672.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i673[1], i672.m_BaseGlyphAnchorPoint)
  i672.m_MarkGlyphID = i673[2]
  i672.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i673[3], i672.m_MarkPositionAdjustment)
  return i672
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i676 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i677 = data
  i676.m_BaseMarkGlyphID = i677[0]
  i676.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i677[1], i676.m_BaseMarkGlyphAnchorPoint)
  i676.m_CombiningMarkGlyphID = i677[2]
  i676.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i677[3], i676.m_CombiningMarkPositionAdjustment)
  return i676
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i680 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i681 = data
  request.r(i681[0], i681[1], 0, i680, 'regularTypeface')
  request.r(i681[2], i681[3], 0, i680, 'italicTypeface')
  return i680
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i682 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i683 = data
  i682.Name = i683[0]
  i682.PointSize = i683[1]
  i682.Scale = i683[2]
  i682.CharacterCount = i683[3]
  i682.LineHeight = i683[4]
  i682.Baseline = i683[5]
  i682.Ascender = i683[6]
  i682.CapHeight = i683[7]
  i682.Descender = i683[8]
  i682.CenterLine = i683[9]
  i682.SuperscriptOffset = i683[10]
  i682.SubscriptOffset = i683[11]
  i682.SubSize = i683[12]
  i682.Underline = i683[13]
  i682.UnderlineThickness = i683[14]
  i682.strikethrough = i683[15]
  i682.strikethroughThickness = i683[16]
  i682.TabWidth = i683[17]
  i682.Padding = i683[18]
  i682.AtlasWidth = i683[19]
  i682.AtlasHeight = i683[20]
  return i682
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i686 = root || request.c( 'TMPro.TMP_Glyph' )
  var i687 = data
  i686.id = i687[0]
  i686.x = i687[1]
  i686.y = i687[2]
  i686.width = i687[3]
  i686.height = i687[4]
  i686.xOffset = i687[5]
  i686.yOffset = i687[6]
  i686.xAdvance = i687[7]
  i686.scale = i687[8]
  return i686
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i688 = root || request.c( 'TMPro.KerningTable' )
  var i689 = data
  var i691 = i689[0]
  var i690 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i691.length; i += 1) {
    i690.add(request.d('TMPro.KerningPair', i691[i + 0]));
  }
  i688.kerningPairs = i690
  return i688
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i694 = root || request.c( 'TMPro.KerningPair' )
  var i695 = data
  i694.xOffset = i695[0]
  i694.m_FirstGlyph = i695[1]
  i694.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i695[2], i694.m_FirstGlyphAdjustments)
  i694.m_SecondGlyph = i695[3]
  i694.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i695[4], i694.m_SecondGlyphAdjustments)
  i694.m_IgnoreSpacingAdjustments = !!i695[5]
  return i694
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i696 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i697 = data
  i696.m_FaceIndex = i697[0]
  i696.m_FamilyName = i697[1]
  i696.m_StyleName = i697[2]
  i696.m_PointSize = i697[3]
  i696.m_Scale = i697[4]
  i696.m_UnitsPerEM = i697[5]
  i696.m_LineHeight = i697[6]
  i696.m_AscentLine = i697[7]
  i696.m_CapLine = i697[8]
  i696.m_MeanLine = i697[9]
  i696.m_Baseline = i697[10]
  i696.m_DescentLine = i697[11]
  i696.m_SuperscriptOffset = i697[12]
  i696.m_SuperscriptSize = i697[13]
  i696.m_SubscriptOffset = i697[14]
  i696.m_SubscriptSize = i697[15]
  i696.m_UnderlineOffset = i697[16]
  i696.m_UnderlineThickness = i697[17]
  i696.m_StrikethroughOffset = i697[18]
  i696.m_StrikethroughThickness = i697[19]
  i696.m_TabWidth = i697[20]
  return i696
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i698 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i699 = data
  request.r(i699[0], i699[1], 0, i698, 'spriteSheet')
  var i701 = i699[2]
  var i700 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i701.length; i += 1) {
    i700.add(request.d('TMPro.TMP_Sprite', i701[i + 0]));
  }
  i698.spriteInfoList = i700
  var i703 = i699[3]
  var i702 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i703.length; i += 2) {
  request.r(i703[i + 0], i703[i + 1], 1, i702, '')
  }
  i698.fallbackSpriteAssets = i702
  var i705 = i699[4]
  var i704 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i705.length; i += 1) {
    i704.add(request.d('TMPro.TMP_SpriteCharacter', i705[i + 0]));
  }
  i698.m_SpriteCharacterTable = i704
  var i707 = i699[5]
  var i706 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i707.length; i += 1) {
    i706.add(request.d('TMPro.TMP_SpriteGlyph', i707[i + 0]));
  }
  i698.m_GlyphTable = i706
  i698.m_Version = i699[6]
  i698.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i699[7], i698.m_FaceInfo)
  request.r(i699[8], i699[9], 0, i698, 'm_Material')
  return i698
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i710 = root || request.c( 'TMPro.TMP_Sprite' )
  var i711 = data
  i710.name = i711[0]
  i710.hashCode = i711[1]
  i710.unicode = i711[2]
  i710.pivot = new pc.Vec2( i711[3], i711[4] )
  request.r(i711[5], i711[6], 0, i710, 'sprite')
  i710.id = i711[7]
  i710.x = i711[8]
  i710.y = i711[9]
  i710.width = i711[10]
  i710.height = i711[11]
  i710.xOffset = i711[12]
  i710.yOffset = i711[13]
  i710.xAdvance = i711[14]
  i710.scale = i711[15]
  return i710
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i716 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i717 = data
  i716.m_Name = i717[0]
  i716.m_ElementType = i717[1]
  i716.m_Unicode = i717[2]
  i716.m_GlyphIndex = i717[3]
  i716.m_Scale = i717[4]
  return i716
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i720 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i721 = data
  request.r(i721[0], i721[1], 0, i720, 'sprite')
  i720.m_Index = i721[2]
  i720.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i721[3], i720.m_Metrics)
  i720.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i721[4], i720.m_GlyphRect)
  i720.m_Scale = i721[5]
  i720.m_AtlasIndex = i721[6]
  i720.m_ClassDefinitionType = i721[7]
  return i720
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i722 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i723 = data
  var i725 = i723[0]
  var i724 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i725.length; i += 1) {
    i724.add(request.d('TMPro.TMP_Style', i725[i + 0]));
  }
  i722.m_StyleList = i724
  return i722
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i728 = root || request.c( 'TMPro.TMP_Style' )
  var i729 = data
  i728.m_Name = i729[0]
  i728.m_HashCode = i729[1]
  i728.m_OpeningDefinition = i729[2]
  i728.m_ClosingDefinition = i729[3]
  i728.m_OpeningTagArray = i729[4]
  i728.m_ClosingTagArray = i729[5]
  return i728
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i730 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i731 = data
  var i733 = i731[0]
  var i732 = []
  for(var i = 0; i < i733.length; i += 1) {
    i732.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i733[i + 0]) );
  }
  i730.files = i732
  i730.componentToPrefabIds = i731[1]
  return i730
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i736 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i737 = data
  i736.path = i737[0]
  request.r(i737[1], i737[2], 0, i736, 'unityObject')
  return i736
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i738 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i739 = data
  var i741 = i739[0]
  var i740 = []
  for(var i = 0; i < i741.length; i += 1) {
    i740.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i741[i + 0]) );
  }
  i738.scriptsExecutionOrder = i740
  var i743 = i739[1]
  var i742 = []
  for(var i = 0; i < i743.length; i += 1) {
    i742.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i743[i + 0]) );
  }
  i738.sortingLayers = i742
  var i745 = i739[2]
  var i744 = []
  for(var i = 0; i < i745.length; i += 1) {
    i744.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i745[i + 0]) );
  }
  i738.cullingLayers = i744
  i738.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i739[3], i738.timeSettings)
  i738.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i739[4], i738.physicsSettings)
  i738.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i739[5], i738.physics2DSettings)
  i738.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i739[6], i738.qualitySettings)
  i738.enableRealtimeShadows = !!i739[7]
  i738.enableAutoInstancing = !!i739[8]
  i738.enableStaticBatching = !!i739[9]
  i738.enableDynamicBatching = !!i739[10]
  i738.usePreservativeDynamicBatching = !!i739[11]
  i738.lightmapEncodingQuality = i739[12]
  i738.desiredColorSpace = i739[13]
  var i747 = i739[14]
  var i746 = []
  for(var i = 0; i < i747.length; i += 1) {
    i746.push( i747[i + 0] );
  }
  i738.allTags = i746
  return i738
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i750 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i751 = data
  i750.name = i751[0]
  i750.value = i751[1]
  return i750
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i754 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i755 = data
  i754.id = i755[0]
  i754.name = i755[1]
  i754.value = i755[2]
  return i754
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i758 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i759 = data
  i758.id = i759[0]
  i758.name = i759[1]
  return i758
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i760 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i761 = data
  i760.fixedDeltaTime = i761[0]
  i760.maximumDeltaTime = i761[1]
  i760.timeScale = i761[2]
  i760.maximumParticleTimestep = i761[3]
  return i760
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i762 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i763 = data
  i762.gravity = new pc.Vec3( i763[0], i763[1], i763[2] )
  i762.defaultSolverIterations = i763[3]
  i762.bounceThreshold = i763[4]
  i762.autoSyncTransforms = !!i763[5]
  i762.autoSimulation = !!i763[6]
  var i765 = i763[7]
  var i764 = []
  for(var i = 0; i < i765.length; i += 1) {
    i764.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i765[i + 0]) );
  }
  i762.collisionMatrix = i764
  return i762
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i768 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i769 = data
  i768.enabled = !!i769[0]
  i768.layerId = i769[1]
  i768.otherLayerId = i769[2]
  return i768
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i770 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i771 = data
  request.r(i771[0], i771[1], 0, i770, 'material')
  i770.gravity = new pc.Vec2( i771[2], i771[3] )
  i770.positionIterations = i771[4]
  i770.velocityIterations = i771[5]
  i770.velocityThreshold = i771[6]
  i770.maxLinearCorrection = i771[7]
  i770.maxAngularCorrection = i771[8]
  i770.maxTranslationSpeed = i771[9]
  i770.maxRotationSpeed = i771[10]
  i770.baumgarteScale = i771[11]
  i770.baumgarteTOIScale = i771[12]
  i770.timeToSleep = i771[13]
  i770.linearSleepTolerance = i771[14]
  i770.angularSleepTolerance = i771[15]
  i770.defaultContactOffset = i771[16]
  i770.autoSimulation = !!i771[17]
  i770.queriesHitTriggers = !!i771[18]
  i770.queriesStartInColliders = !!i771[19]
  i770.callbacksOnDisable = !!i771[20]
  i770.reuseCollisionCallbacks = !!i771[21]
  i770.autoSyncTransforms = !!i771[22]
  var i773 = i771[23]
  var i772 = []
  for(var i = 0; i < i773.length; i += 1) {
    i772.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i773[i + 0]) );
  }
  i770.collisionMatrix = i772
  return i770
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i776 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i777 = data
  i776.enabled = !!i777[0]
  i776.layerId = i777[1]
  i776.otherLayerId = i777[2]
  return i776
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i778 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i779 = data
  var i781 = i779[0]
  var i780 = []
  for(var i = 0; i < i781.length; i += 1) {
    i780.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i781[i + 0]) );
  }
  i778.qualityLevels = i780
  var i783 = i779[1]
  var i782 = []
  for(var i = 0; i < i783.length; i += 1) {
    i782.push( i783[i + 0] );
  }
  i778.names = i782
  i778.shadows = i779[2]
  i778.anisotropicFiltering = i779[3]
  i778.antiAliasing = i779[4]
  i778.lodBias = i779[5]
  i778.shadowCascades = i779[6]
  i778.shadowDistance = i779[7]
  i778.shadowmaskMode = i779[8]
  i778.shadowProjection = i779[9]
  i778.shadowResolution = i779[10]
  i778.softParticles = !!i779[11]
  i778.softVegetation = !!i779[12]
  i778.activeColorSpace = i779[13]
  i778.desiredColorSpace = i779[14]
  i778.masterTextureLimit = i779[15]
  i778.maxQueuedFrames = i779[16]
  i778.particleRaycastBudget = i779[17]
  i778.pixelLightCount = i779[18]
  i778.realtimeReflectionProbes = !!i779[19]
  i778.shadowCascade2Split = i779[20]
  i778.shadowCascade4Split = new pc.Vec3( i779[21], i779[22], i779[23] )
  i778.streamingMipmapsActive = !!i779[24]
  i778.vSyncCount = i779[25]
  i778.asyncUploadBufferSize = i779[26]
  i778.asyncUploadTimeSlice = i779[27]
  i778.billboardsFaceCameraPosition = !!i779[28]
  i778.shadowNearPlaneOffset = i779[29]
  i778.streamingMipmapsMemoryBudget = i779[30]
  i778.maximumLODLevel = i779[31]
  i778.streamingMipmapsAddAllCameras = !!i779[32]
  i778.streamingMipmapsMaxLevelReduction = i779[33]
  i778.streamingMipmapsRenderersPerFrame = i779[34]
  i778.resolutionScalingFixedDPIFactor = i779[35]
  i778.streamingMipmapsMaxFileIORequests = i779[36]
  i778.currentQualityLevel = i779[37]
  return i778
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i786 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i787 = data
  i786.m_XCoordinate = i787[0]
  i786.m_YCoordinate = i787[1]
  return i786
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i788 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i789 = data
  i788.m_XPositionAdjustment = i789[0]
  i788.m_YPositionAdjustment = i789[1]
  return i788
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i790 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i791 = data
  i790.xPlacement = i791[0]
  i790.yPlacement = i791[1]
  i790.xAdvance = i791[2]
  i790.yAdvance = i791[3]
  return i790
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"24":[25],"26":[25],"27":[25],"28":[25],"29":[25],"30":[25],"31":[32],"33":[0],"34":[35],"36":[35],"37":[35],"38":[35],"39":[35],"40":[35],"41":[42],"43":[42],"44":[42],"45":[42],"46":[42],"47":[42],"48":[42],"49":[42],"50":[42],"51":[42],"52":[42],"53":[42],"54":[42],"55":[0],"56":[57],"58":[59],"60":[59],"3":[2],"61":[0],"62":[2],"63":[9],"64":[65],"66":[0],"67":[68],"69":[70],"71":[3],"72":[2],"73":[57,2],"74":[2,6],"75":[2],"76":[6,2],"77":[57],"78":[6,2],"79":[2],"80":[81],"82":[81],"83":[81],"84":[2],"85":[2],"86":[3],"9":[6,2],"87":[2],"5":[3],"88":[2],"89":[2],"90":[2],"91":[2],"92":[2],"93":[2],"94":[2],"95":[2],"96":[2],"7":[6,2],"97":[2],"98":[2],"99":[2],"100":[2],"101":[6,2],"102":[2],"103":[70],"104":[70],"105":[70],"106":[70],"107":[0],"108":[0]}

Deserializers.types = ["UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.CanvasScaler","UnityEngine.CanvasRenderer","UnityEngine.UI.RawImage","UnityEngine.Texture2D","UnityEngine.UI.Image","UnityEngine.Sprite","UnityEngine.AudioSource","UnityEngine.AudioClip","UnityEngine.MonoBehaviour","MelonAd.ControlWhalePLA","UnityEngine.GameObject","UnityEngine.Shader","TMPro.TMP_Settings","TMPro.TMP_FontAsset","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.Material","UnityEngine.Font","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","MelonAd.CameraFit","MelonAd.BombModelGraphic","MelonAd.CtaOverlay","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","UnityEngine.InputSystem.UI.InputSystemUIInputModule","UnityEngine.EventSystems.EventSystem","UnityEngine.InputSystem.UI.TrackedDeviceRaycaster","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.GraphicRaycaster","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.Mask","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.Scrollbar","UnityEngine.UI.ScrollRect","UnityEngine.UI.Slider","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.60f1";

Deserializers.productName = "SRP_V05";

Deserializers.lunaInitializationTime = "10/12/2026 09:00:17";

Deserializers.lunaDaysRunning = "59.8";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_HuyNQ_OBP_V20_ThuLH";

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

Deserializers.runtimeAnalysisExcludedMethodsCount = "3738";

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

Deserializers.buildID = "153bf94d-c4f3-49c0-bc36-b77ec42f8c27";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","InputSystem","InputSystem","RunInitialUpdate"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","InputSystem","Plugins","InputForUI","InputSystemProvider","Bootstrap"],["UnityEngine","InputSystem","UI","InputSystemUIInputModule","ResetDefaultActions"],["UnityEngine","InputSystem","InputSystem","RunInitializeInPlayer"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

