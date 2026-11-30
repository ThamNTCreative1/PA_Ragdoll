var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i354 = root || request.c( 'UnityEngine.JointSpring' )
  var i355 = data
  i354.spring = i355[0]
  i354.damper = i355[1]
  i354.targetPosition = i355[2]
  return i354
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i356 = root || request.c( 'UnityEngine.JointMotor' )
  var i357 = data
  i356.m_TargetVelocity = i357[0]
  i356.m_Force = i357[1]
  i356.m_FreeSpin = i357[2]
  return i356
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i358 = root || request.c( 'UnityEngine.JointLimits' )
  var i359 = data
  i358.m_Min = i359[0]
  i358.m_Max = i359[1]
  i358.m_Bounciness = i359[2]
  i358.m_BounceMinVelocity = i359[3]
  i358.m_ContactDistance = i359[4]
  i358.minBounce = i359[5]
  i358.maxBounce = i359[6]
  return i358
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i360 = root || request.c( 'UnityEngine.JointDrive' )
  var i361 = data
  i360.m_PositionSpring = i361[0]
  i360.m_PositionDamper = i361[1]
  i360.m_MaximumForce = i361[2]
  i360.m_UseAcceleration = i361[3]
  return i360
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i362 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i363 = data
  i362.m_Spring = i363[0]
  i362.m_Damper = i363[1]
  return i362
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i364 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i365 = data
  i364.m_Limit = i365[0]
  i364.m_Bounciness = i365[1]
  i364.m_ContactDistance = i365[2]
  return i364
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i366 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i367 = data
  i366.m_ExtremumSlip = i367[0]
  i366.m_ExtremumValue = i367[1]
  i366.m_AsymptoteSlip = i367[2]
  i366.m_AsymptoteValue = i367[3]
  i366.m_Stiffness = i367[4]
  return i366
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i368 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i369 = data
  i368.m_LowerAngle = i369[0]
  i368.m_UpperAngle = i369[1]
  return i368
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i370 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i371 = data
  i370.m_MotorSpeed = i371[0]
  i370.m_MaximumMotorTorque = i371[1]
  return i370
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i372 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i373 = data
  i372.m_DampingRatio = i373[0]
  i372.m_Frequency = i373[1]
  i372.m_Angle = i373[2]
  return i372
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i374 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i375 = data
  i374.m_LowerTranslation = i375[0]
  i374.m_UpperTranslation = i375[1]
  return i374
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i376 = root || new pc.UnityMaterial()
  var i377 = data
  i376.name = i377[0]
  request.r(i377[1], i377[2], 0, i376, 'shader')
  i376.renderQueue = i377[3]
  i376.enableInstancing = !!i377[4]
  var i379 = i377[5]
  var i378 = []
  for(var i = 0; i < i379.length; i += 1) {
    i378.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i379[i + 0]) );
  }
  i376.floatParameters = i378
  var i381 = i377[6]
  var i380 = []
  for(var i = 0; i < i381.length; i += 1) {
    i380.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i381[i + 0]) );
  }
  i376.colorParameters = i380
  var i383 = i377[7]
  var i382 = []
  for(var i = 0; i < i383.length; i += 1) {
    i382.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i383[i + 0]) );
  }
  i376.vectorParameters = i382
  var i385 = i377[8]
  var i384 = []
  for(var i = 0; i < i385.length; i += 1) {
    i384.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i385[i + 0]) );
  }
  i376.textureParameters = i384
  var i387 = i377[9]
  var i386 = []
  for(var i = 0; i < i387.length; i += 1) {
    i386.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i387[i + 0]) );
  }
  i376.materialFlags = i386
  return i376
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i390 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i391 = data
  i390.name = i391[0]
  i390.value = i391[1]
  return i390
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i394 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i395 = data
  i394.name = i395[0]
  i394.value = new pc.Color(i395[1], i395[2], i395[3], i395[4])
  return i394
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i398 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i399 = data
  i398.name = i399[0]
  i398.value = new pc.Vec4( i399[1], i399[2], i399[3], i399[4] )
  return i398
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i402 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i403 = data
  i402.name = i403[0]
  request.r(i403[1], i403[2], 0, i402, 'value')
  return i402
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i406 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i407 = data
  i406.name = i407[0]
  i406.enabled = !!i407[1]
  return i406
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i408 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i409 = data
  i408.name = i409[0]
  i408.width = i409[1]
  i408.height = i409[2]
  i408.mipmapCount = i409[3]
  i408.anisoLevel = i409[4]
  i408.filterMode = i409[5]
  i408.hdr = !!i409[6]
  i408.format = i409[7]
  i408.wrapMode = i409[8]
  i408.alphaIsTransparency = !!i409[9]
  i408.alphaSource = i409[10]
  i408.graphicsFormat = i409[11]
  i408.sRGBTexture = !!i409[12]
  i408.desiredColorSpace = i409[13]
  i408.wrapU = i409[14]
  i408.wrapV = i409[15]
  return i408
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i410 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i411 = data
  i410.position = new pc.Vec3( i411[0], i411[1], i411[2] )
  i410.scale = new pc.Vec3( i411[3], i411[4], i411[5] )
  i410.rotation = new pc.Quat(i411[6], i411[7], i411[8], i411[9])
  return i410
}

Deserializers["SspMan"] = function (request, data, root) {
  var i412 = root || request.c( 'SspMan' )
  var i413 = data
  var i415 = i413[0]
  var i414 = []
  for(var i = 0; i < i415.length; i += 1) {
    i414.push( request.d('SspMan+Part', i415[i + 0]) );
  }
  i412.parts = i414
  i412.footDepth = i413[1]
  i412.standForce = i413[2]
  i412.xDamping = i413[3]
  i412.breakable = !!i413[4]
  i412.breakSpeed = i413[5]
  i412.hitSpeed = i413[6]
  i412.jointsToDie = i413[7]
  i412.sortBase = i413[8]
  return i412
}

Deserializers["SspMan+Part"] = function (request, data, root) {
  var i418 = root || request.c( 'SspMan+Part' )
  var i419 = data
  request.r(i419[0], i419[1], 0, i418, 'body')
  request.r(i419[2], i419[3], 0, i418, 'joint')
  request.r(i419[4], i419[5], 0, i418, 'col')
  request.r(i419[6], i419[7], 0, i418, 'sr')
  request.r(i419[8], i419[9], 0, i418, 'normal')
  request.r(i419[10], i419[11], 0, i418, 'zombie')
  i418.forcePoint = new pc.Vec2( i419[12], i419[13] )
  i418.sortOffset = i419[14]
  return i418
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i420 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i421 = data
  i420.color = new pc.Color(i421[0], i421[1], i421[2], i421[3])
  request.r(i421[4], i421[5], 0, i420, 'sprite')
  i420.flipX = !!i421[6]
  i420.flipY = !!i421[7]
  i420.drawMode = i421[8]
  i420.size = new pc.Vec2( i421[9], i421[10] )
  i420.tileMode = i421[11]
  i420.adaptiveModeThreshold = i421[12]
  i420.maskInteraction = i421[13]
  i420.spriteSortPoint = i421[14]
  i420.enabled = !!i421[15]
  request.r(i421[16], i421[17], 0, i420, 'sharedMaterial')
  var i423 = i421[18]
  var i422 = []
  for(var i = 0; i < i423.length; i += 2) {
  request.r(i423[i + 0], i423[i + 1], 2, i422, '')
  }
  i420.sharedMaterials = i422
  i420.receiveShadows = !!i421[19]
  i420.shadowCastingMode = i421[20]
  i420.sortingLayerID = i421[21]
  i420.sortingOrder = i421[22]
  i420.lightmapIndex = i421[23]
  i420.lightmapSceneIndex = i421[24]
  i420.lightmapScaleOffset = new pc.Vec4( i421[25], i421[26], i421[27], i421[28] )
  i420.lightProbeUsage = i421[29]
  i420.reflectionProbeUsage = i421[30]
  return i420
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D"] = function (request, data, root) {
  var i426 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D' )
  var i427 = data
  i426.bodyType = i427[0]
  request.r(i427[1], i427[2], 0, i426, 'material')
  i426.simulated = !!i427[3]
  i426.useAutoMass = !!i427[4]
  i426.mass = i427[5]
  i426.drag = i427[6]
  i426.angularDrag = i427[7]
  i426.gravityScale = i427[8]
  i426.collisionDetectionMode = i427[9]
  i426.sleepMode = i427[10]
  i426.constraints = i427[11]
  return i426
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D"] = function (request, data, root) {
  var i428 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D' )
  var i429 = data
  i428.usedByComposite = !!i429[0]
  i428.autoTiling = !!i429[1]
  i428.size = new pc.Vec2( i429[2], i429[3] )
  i428.edgeRadius = i429[4]
  i428.enabled = !!i429[5]
  i428.isTrigger = !!i429[6]
  i428.usedByEffector = !!i429[7]
  i428.density = i429[8]
  i428.offset = new pc.Vec2( i429[9], i429[10] )
  request.r(i429[11], i429[12], 0, i428, 'material')
  return i428
}

Deserializers["SspPartHit"] = function (request, data, root) {
  var i430 = root || request.c( 'SspPartHit' )
  var i431 = data
  request.r(i431[0], i431[1], 0, i430, 'man')
  i430.index = i431[2]
  return i430
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i432 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i433 = data
  i432.name = i433[0]
  i432.tagId = i433[1]
  i432.enabled = !!i433[2]
  i432.isStatic = !!i433[3]
  i432.layer = i433[4]
  return i432
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.PolygonCollider2D"] = function (request, data, root) {
  var i434 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.PolygonCollider2D' )
  var i435 = data
  i434.usedByComposite = !!i435[0]
  i434.autoTiling = !!i435[1]
  var i437 = i435[2]
  var i436 = []
  for(var i = 0; i < i437.length; i += 1) {
  var i439 = i437[i + 0]
  var i438 = []
  for(var i = 0; i < i439.length; i += 2) {
    i438.push( new pc.Vec2( i439[i + 0], i439[i + 1] ) );
  }
    i436.push( i438 );
  }
  i434.points = i436
  i434.enabled = !!i435[3]
  i434.isTrigger = !!i435[4]
  i434.usedByEffector = !!i435[5]
  i434.density = i435[6]
  i434.offset = new pc.Vec2( i435[7], i435[8] )
  request.r(i435[9], i435[10], 0, i434, 'material')
  return i434
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D"] = function (request, data, root) {
  var i446 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D' )
  var i447 = data
  i446.useLimits = !!i447[0]
  i446.limits = request.d('UnityEngine.JointAngleLimits2D', i447[1], i446.limits)
  i446.useMotor = !!i447[2]
  i446.motor = request.d('UnityEngine.JointMotor2D', i447[3], i446.motor)
  i446.anchor = new pc.Vec2( i447[4], i447[5] )
  i446.connectedAnchor = new pc.Vec2( i447[6], i447[7] )
  i446.autoConfigureConnectedAnchor = !!i447[8]
  request.r(i447[9], i447[10], 0, i446, 'connectedBody')
  i446.breakForce = i447[11]
  i446.breakTorque = i447[12]
  i446.enableCollision = !!i447[13]
  i446.enabled = !!i447[14]
  return i446
}

Deserializers["FxSprite"] = function (request, data, root) {
  var i448 = root || request.c( 'FxSprite' )
  var i449 = data
  request.r(i449[0], i449[1], 0, i448, 'sr')
  return i448
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i450 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i451 = data
  i450.name = i451[0]
  i450.index = i451[1]
  i450.startup = !!i451[2]
  return i450
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i452 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i453 = data
  i452.aspect = i453[0]
  i452.orthographic = !!i453[1]
  i452.orthographicSize = i453[2]
  i452.backgroundColor = new pc.Color(i453[3], i453[4], i453[5], i453[6])
  i452.nearClipPlane = i453[7]
  i452.farClipPlane = i453[8]
  i452.fieldOfView = i453[9]
  i452.depth = i453[10]
  i452.clearFlags = i453[11]
  i452.cullingMask = i453[12]
  i452.rect = i453[13]
  request.r(i453[14], i453[15], 0, i452, 'targetTexture')
  i452.usePhysicalProperties = !!i453[16]
  i452.focalLength = i453[17]
  i452.sensorSize = new pc.Vec2( i453[18], i453[19] )
  i452.lensShift = new pc.Vec2( i453[20], i453[21] )
  i452.gateFit = i453[22]
  i452.commandBufferCount = i453[23]
  i452.cameraType = i453[24]
  i452.enabled = !!i453[25]
  return i452
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i454 = root || request.c( 'LayoutController' )
  var i455 = data
  request.r(i455[0], i455[1], 0, i454, 'cam')
  request.r(i455[2], i455[3], 0, i454, 'game')
  i454.size = i455[4]
  i454.startPosition = new pc.Vec2( i455[5], i455[6] )
  i454.followOffset = new pc.Vec2( i455[7], i455[8] )
  i454.followSpeed = i455[9]
  return i454
}

Deserializers["Snowfall"] = function (request, data, root) {
  var i456 = root || request.c( 'Snowfall' )
  var i457 = data
  var i459 = i457[0]
  var i458 = []
  for(var i = 0; i < i459.length; i += 2) {
  request.r(i459[i + 0], i459[i + 1], 2, i458, '')
  }
  i456.flakes = i458
  i456.area = UnityEngine.Rect.MinMaxRect(i457[1], i457[2], i457[3], i457[4])
  i456.fallSpeed = new pc.Vec2( i457[5], i457[6] )
  i456.sway = i457[7]
  return i456
}

Deserializers["Potion"] = function (request, data, root) {
  var i462 = root || request.c( 'Potion' )
  var i463 = data
  request.r(i463[0], i463[1], 0, i462, 'game')
  return i462
}

Deserializers["FollowHint"] = function (request, data, root) {
  var i464 = root || request.c( 'FollowHint' )
  var i465 = data
  request.r(i465[0], i465[1], 0, i464, 'target')
  i464.offset = new pc.Vec3( i465[2], i465[3], i465[4] )
  i464.amplitude = i465[5]
  i464.duration = i465[6]
  return i464
}

Deserializers["Fx"] = function (request, data, root) {
  var i466 = root || request.c( 'Fx' )
  var i467 = data
  request.r(i467[0], i467[1], 0, i466, 'bloodPrefab')
  request.r(i467[2], i467[3], 0, i466, 'splashPrefab')
  request.r(i467[4], i467[5], 0, i466, 'smokePrefab')
  request.r(i467[6], i467[7], 0, i466, 'pool')
  i466.bloodBreak = i467[8]
  i466.bloodHit = i467[9]
  i466.bloodSize = new pc.Vec2( i467[10], i467[11] )
  i466.bloodSpeed = new pc.Vec2( i467[12], i467[13] )
  i466.bloodInherit = i467[14]
  i466.bloodLife = i467[15]
  i466.gravity = i467[16]
  i466.bloodDark = new pc.Color(i467[17], i467[18], i467[19], i467[20])
  i466.bloodLight = new pc.Color(i467[21], i467[22], i467[23], i467[24])
  i466.splashCount = i467[25]
  i466.smokeCount = i467[26]
  return i466
}

Deserializers["GameAudio"] = function (request, data, root) {
  var i468 = root || request.c( 'GameAudio' )
  var i469 = data
  var i471 = i469[0]
  var i470 = []
  for(var i = 0; i < i471.length; i += 2) {
  request.r(i471[i + 0], i471[i + 1], 2, i470, '')
  }
  i468.voices = i470
  request.r(i469[1], i469[2], 0, i468, 'ui')
  request.r(i469[3], i469[4], 0, i468, 'hit')
  request.r(i469[5], i469[6], 0, i468, 'breakBone')
  request.r(i469[7], i469[8], 0, i468, 'death')
  request.r(i469[9], i469[10], 0, i468, 'potion')
  request.r(i469[11], i469[12], 0, i468, 'click')
  i468.hitCooldown = i469[13]
  return i468
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i474 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i475 = data
  request.r(i475[0], i475[1], 0, i474, 'clip')
  request.r(i475[2], i475[3], 0, i474, 'outputAudioMixerGroup')
  i474.playOnAwake = !!i475[4]
  i474.loop = !!i475[5]
  i474.time = i475[6]
  i474.volume = i475[7]
  i474.pitch = i475[8]
  i474.enabled = !!i475[9]
  return i474
}

Deserializers["GameController"] = function (request, data, root) {
  var i476 = root || request.c( 'GameController' )
  var i477 = data
  i476.OnTap = request.d('System.Action', i477[0], i476.OnTap)
  request.r(i477[1], i477[2], 0, i476, 'cam')
  request.r(i477[3], i477[4], 0, i476, 'world')
  request.r(i477[5], i477[6], 0, i476, 'playerSpawn')
  var i479 = i477[7]
  var i478 = []
  for(var i = 0; i < i479.length; i += 2) {
  request.r(i479[i + 0], i479[i + 1], 2, i478, '')
  }
  i476.monsterSpawns = i478
  var i481 = i477[8]
  var i480 = []
  for(var i = 0; i < i481.length; i += 2) {
  request.r(i481[i + 0], i481[i + 1], 2, i480, '')
  }
  i476.skinPrefabs = i480
  i476.monsterSkins = i477[9]
  request.r(i477[10], i477[11], 0, i476, 'potionBody')
  var i483 = i477[12]
  var i482 = []
  for(var i = 0; i < i483.length; i += 2) {
  request.r(i483[i + 0], i483[i + 1], 2, i482, '')
  }
  i476.looseOnZombie = i482
  request.r(i477[13], i477[14], 0, i476, 'fx')
  request.r(i477[15], i477[16], 0, i476, 'sfx')
  request.r(i477[17], i477[18], 0, i476, 'tut')
  request.r(i477[19], i477[20], 0, i476, 'potionHint')
  var i485 = i477[21]
  var i484 = []
  for(var i = 0; i < i485.length; i += 2) {
  request.r(i485[i + 0], i485[i + 1], 2, i484, '')
  }
  i476.monsterHints = i484
  request.r(i477[22], i477[23], 0, i476, 'tut2')
  request.r(i477[24], i477[25], 0, i476, 'endUI')
  i476.playerLayer = i477[26]
  i476.followMaxSpeed = i477[27]
  i476.dragBounds = UnityEngine.Rect.MinMaxRect(i477[28], i477[29], i477[30], i477[31])
  i476.endDelay = i477[32]
  return i476
}

Deserializers["System.Action"] = function (request, data, root) {
  var i486 = root || request.c( 'System.Action' )
  var i487 = data
  return i486
}

Deserializers["LunaController"] = function (request, data, root) {
  var i494 = root || request.c( 'LunaController' )
  var i495 = data
  i494.Player = i495[0]
  i494.Monster1 = i495[1]
  i494.Monster2 = i495[2]
  i494.Monster3 = i495[3]
  i494.LimitTimePlay = !!i495[4]
  i494.TimePlay = i495[5]
  i494.LimitClick = !!i495[6]
  i494.MaxClick = i495[7]
  request.r(i495[8], i495[9], 0, i494, 'BGM')
  request.r(i495[10], i495[11], 0, i494, 'BGTexture')
  i494.CustomWinter = !!i495[12]
  request.r(i495[13], i495[14], 0, i494, 'LogoTexture')
  i494.AppName = i495[15]
  request.r(i495[16], i495[17], 0, i494, 'game')
  request.r(i495[18], i495[19], 0, i494, 'sfx')
  request.r(i495[20], i495[21], 0, i494, 'musicSource')
  i494.musicVolume = i495[22]
  request.r(i495[23], i495[24], 0, i494, 'BGImage')
  request.r(i495[25], i495[26], 0, i494, 'mapTheme')
  request.r(i495[27], i495[28], 0, i494, 'logo')
  request.r(i495[29], i495[30], 0, i494, 'nameText')
  var i497 = i495[31]
  var i496 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i497.length; i += 2) {
  request.r(i497[i + 0], i497[i + 1], 1, i496, '')
  }
  i494.CTA = i496
  request.r(i495[32], i495[33], 0, i494, 'endCard')
  return i494
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i500 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i501 = data
  i500.pivot = new pc.Vec2( i501[0], i501[1] )
  i500.anchorMin = new pc.Vec2( i501[2], i501[3] )
  i500.anchorMax = new pc.Vec2( i501[4], i501[5] )
  i500.sizeDelta = new pc.Vec2( i501[6], i501[7] )
  i500.anchoredPosition3D = new pc.Vec3( i501[8], i501[9], i501[10] )
  i500.rotation = new pc.Quat(i501[11], i501[12], i501[13], i501[14])
  i500.scale = new pc.Vec3( i501[15], i501[16], i501[17] )
  return i500
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i502 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i503 = data
  i502.planeDistance = i503[0]
  i502.referencePixelsPerUnit = i503[1]
  i502.isFallbackOverlay = !!i503[2]
  i502.renderMode = i503[3]
  i502.renderOrder = i503[4]
  i502.sortingLayerName = i503[5]
  i502.sortingOrder = i503[6]
  i502.scaleFactor = i503[7]
  request.r(i503[8], i503[9], 0, i502, 'worldCamera')
  i502.overrideSorting = !!i503[10]
  i502.pixelPerfect = !!i503[11]
  i502.targetDisplay = i503[12]
  i502.overridePixelPerfect = !!i503[13]
  i502.enabled = !!i503[14]
  return i502
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i504 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i505 = data
  i504.m_UiScaleMode = i505[0]
  i504.m_ReferencePixelsPerUnit = i505[1]
  i504.m_ScaleFactor = i505[2]
  i504.m_ReferenceResolution = new pc.Vec2( i505[3], i505[4] )
  i504.m_ScreenMatchMode = i505[5]
  i504.m_MatchWidthOrHeight = i505[6]
  i504.m_PhysicalUnit = i505[7]
  i504.m_FallbackScreenDPI = i505[8]
  i504.m_DefaultSpriteDPI = i505[9]
  i504.m_DynamicPixelsPerUnit = i505[10]
  i504.m_PresetInfoIsWorld = !!i505[11]
  return i504
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i506 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i507 = data
  i506.m_IgnoreReversedGraphics = !!i507[0]
  i506.m_BlockingObjects = i507[1]
  i506.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i507[2] )
  return i506
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i508 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i509 = data
  i508.cullTransparentMesh = !!i509[0]
  return i508
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i510 = root || request.c( 'UnityEngine.UI.Image' )
  var i511 = data
  request.r(i511[0], i511[1], 0, i510, 'm_Sprite')
  i510.m_Type = i511[2]
  i510.m_PreserveAspect = !!i511[3]
  i510.m_FillCenter = !!i511[4]
  i510.m_FillMethod = i511[5]
  i510.m_FillAmount = i511[6]
  i510.m_FillClockwise = !!i511[7]
  i510.m_FillOrigin = i511[8]
  i510.m_UseSpriteMesh = !!i511[9]
  i510.m_PixelsPerUnitMultiplier = i511[10]
  request.r(i511[11], i511[12], 0, i510, 'm_Material')
  i510.m_Maskable = !!i511[13]
  i510.m_Color = new pc.Color(i511[14], i511[15], i511[16], i511[17])
  i510.m_RaycastTarget = !!i511[18]
  i510.m_RaycastPadding = new pc.Vec4( i511[19], i511[20], i511[21], i511[22] )
  return i510
}

Deserializers["DragZone"] = function (request, data, root) {
  var i512 = root || request.c( 'DragZone' )
  var i513 = data
  request.r(i513[0], i513[1], 0, i512, 'game')
  return i512
}

Deserializers["UiTween"] = function (request, data, root) {
  var i514 = root || request.c( 'UiTween' )
  var i515 = data
  i514.mode = i515[0]
  i514.duration = i515[1]
  i514.endScale = i515[2]
  i514.endPosition = new pc.Vec2( i515[3], i515[4] )
  i514.endColor = new pc.Color(i515[5], i515[6], i515[7], i515[8])
  request.r(i515[9], i515[10], 0, i514, 'rect')
  request.r(i515[11], i515[12], 0, i514, 'graphic')
  return i514
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i516 = root || request.c( 'UnityEngine.UI.Text' )
  var i517 = data
  i516.m_FontData = request.d('UnityEngine.UI.FontData', i517[0], i516.m_FontData)
  i516.m_Text = i517[1]
  request.r(i517[2], i517[3], 0, i516, 'm_Material')
  i516.m_Maskable = !!i517[4]
  i516.m_Color = new pc.Color(i517[5], i517[6], i517[7], i517[8])
  i516.m_RaycastTarget = !!i517[9]
  i516.m_RaycastPadding = new pc.Vec4( i517[10], i517[11], i517[12], i517[13] )
  return i516
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i518 = root || request.c( 'UnityEngine.UI.FontData' )
  var i519 = data
  request.r(i519[0], i519[1], 0, i518, 'm_Font')
  i518.m_FontSize = i519[2]
  i518.m_FontStyle = i519[3]
  i518.m_BestFit = !!i519[4]
  i518.m_MinSize = i519[5]
  i518.m_MaxSize = i519[6]
  i518.m_Alignment = i519[7]
  i518.m_AlignByGeometry = !!i519[8]
  i518.m_RichText = !!i519[9]
  i518.m_HorizontalOverflow = i519[10]
  i518.m_VerticalOverflow = i519[11]
  i518.m_LineSpacing = i519[12]
  return i518
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i520 = root || request.c( 'UnityEngine.UI.Button' )
  var i521 = data
  i520.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i521[0], i520.m_OnClick)
  i520.m_Navigation = request.d('UnityEngine.UI.Navigation', i521[1], i520.m_Navigation)
  i520.m_Transition = i521[2]
  i520.m_Colors = request.d('UnityEngine.UI.ColorBlock', i521[3], i520.m_Colors)
  i520.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i521[4], i520.m_SpriteState)
  i520.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i521[5], i520.m_AnimationTriggers)
  i520.m_Interactable = !!i521[6]
  request.r(i521[7], i521[8], 0, i520, 'm_TargetGraphic')
  return i520
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i522 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i523 = data
  i522.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i523[0], i522.m_PersistentCalls)
  return i522
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i524 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i525 = data
  var i527 = i525[0]
  var i526 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i527.length; i += 1) {
    i526.add(request.d('UnityEngine.Events.PersistentCall', i527[i + 0]));
  }
  i524.m_Calls = i526
  return i524
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i530 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i531 = data
  request.r(i531[0], i531[1], 0, i530, 'm_Target')
  i530.m_TargetAssemblyTypeName = i531[2]
  i530.m_MethodName = i531[3]
  i530.m_Mode = i531[4]
  i530.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i531[5], i530.m_Arguments)
  i530.m_CallState = i531[6]
  return i530
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i532 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i533 = data
  i532.m_Mode = i533[0]
  i532.m_WrapAround = !!i533[1]
  request.r(i533[2], i533[3], 0, i532, 'm_SelectOnUp')
  request.r(i533[4], i533[5], 0, i532, 'm_SelectOnDown')
  request.r(i533[6], i533[7], 0, i532, 'm_SelectOnLeft')
  request.r(i533[8], i533[9], 0, i532, 'm_SelectOnRight')
  return i532
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i534 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i535 = data
  i534.m_NormalColor = new pc.Color(i535[0], i535[1], i535[2], i535[3])
  i534.m_HighlightedColor = new pc.Color(i535[4], i535[5], i535[6], i535[7])
  i534.m_PressedColor = new pc.Color(i535[8], i535[9], i535[10], i535[11])
  i534.m_SelectedColor = new pc.Color(i535[12], i535[13], i535[14], i535[15])
  i534.m_DisabledColor = new pc.Color(i535[16], i535[17], i535[18], i535[19])
  i534.m_ColorMultiplier = i535[20]
  i534.m_FadeDuration = i535[21]
  return i534
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i536 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i537 = data
  request.r(i537[0], i537[1], 0, i536, 'm_HighlightedSprite')
  request.r(i537[2], i537[3], 0, i536, 'm_PressedSprite')
  request.r(i537[4], i537[5], 0, i536, 'm_SelectedSprite')
  request.r(i537[6], i537[7], 0, i536, 'm_DisabledSprite')
  return i536
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i538 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i539 = data
  i538.m_NormalTrigger = i539[0]
  i538.m_HighlightedTrigger = i539[1]
  i538.m_PressedTrigger = i539[2]
  i538.m_SelectedTrigger = i539[3]
  i538.m_DisabledTrigger = i539[4]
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

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i542 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i543 = data
  request.r(i543[0], i543[1], 0, i542, 'm_FirstSelected')
  i542.m_sendNavigationEvents = !!i543[2]
  i542.m_DragThreshold = i543[3]
  return i542
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i544 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i545 = data
  i544.m_HorizontalAxis = i545[0]
  i544.m_VerticalAxis = i545[1]
  i544.m_SubmitButton = i545[2]
  i544.m_CancelButton = i545[3]
  i544.m_InputActionsPerSecond = i545[4]
  i544.m_RepeatDelay = i545[5]
  i544.m_ForceModuleActive = !!i545[6]
  i544.m_SendPointerHoverToParent = !!i545[7]
  return i544
}

Deserializers["MapTheme"] = function (request, data, root) {
  var i546 = root || request.c( 'MapTheme' )
  var i547 = data
  var i549 = i547[0]
  var i548 = []
  for(var i = 0; i < i549.length; i += 2) {
  request.r(i549[i + 0], i549[i + 1], 2, i548, '')
  }
  i546.normalObjects = i548
  var i551 = i547[1]
  var i550 = []
  for(var i = 0; i < i551.length; i += 2) {
  request.r(i551[i + 0], i551[i + 1], 2, i550, '')
  }
  i546.winterObjects = i550
  var i553 = i547[2]
  var i552 = []
  for(var i = 0; i < i553.length; i += 2) {
  request.r(i553[i + 0], i553[i + 1], 2, i552, '')
  }
  i546.normalRenderers = i552
  request.r(i547[3], i547[4], 0, i546, 'cam')
  i546.normalBackground = new pc.Color(i547[5], i547[6], i547[7], i547[8])
  i546.winterBackground = new pc.Color(i547[9], i547[10], i547[11], i547[12])
  return i546
}

Deserializers["UnityEngine.UI.AspectRatioFitter"] = function (request, data, root) {
  var i558 = root || request.c( 'UnityEngine.UI.AspectRatioFitter' )
  var i559 = data
  i558.m_AspectMode = i559[0]
  i558.m_AspectRatio = i559[1]
  return i558
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i560 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i561 = data
  i560.ambientIntensity = i561[0]
  i560.reflectionIntensity = i561[1]
  i560.ambientMode = i561[2]
  i560.ambientLight = new pc.Color(i561[3], i561[4], i561[5], i561[6])
  i560.ambientSkyColor = new pc.Color(i561[7], i561[8], i561[9], i561[10])
  i560.ambientGroundColor = new pc.Color(i561[11], i561[12], i561[13], i561[14])
  i560.ambientEquatorColor = new pc.Color(i561[15], i561[16], i561[17], i561[18])
  i560.fogColor = new pc.Color(i561[19], i561[20], i561[21], i561[22])
  i560.fogEndDistance = i561[23]
  i560.fogStartDistance = i561[24]
  i560.fogDensity = i561[25]
  i560.fog = !!i561[26]
  request.r(i561[27], i561[28], 0, i560, 'skybox')
  i560.fogMode = i561[29]
  var i563 = i561[30]
  var i562 = []
  for(var i = 0; i < i563.length; i += 1) {
    i562.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i563[i + 0]) );
  }
  i560.lightmaps = i562
  i560.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i561[31], i560.lightProbes)
  i560.lightmapsMode = i561[32]
  i560.mixedBakeMode = i561[33]
  i560.environmentLightingMode = i561[34]
  i560.ambientProbe = new pc.SphericalHarmonicsL2(i561[35])
  request.r(i561[36], i561[37], 0, i560, 'customReflection')
  request.r(i561[38], i561[39], 0, i560, 'defaultReflection')
  i560.defaultReflectionMode = i561[40]
  i560.defaultReflectionResolution = i561[41]
  i560.sunLightObjectId = i561[42]
  i560.pixelLightCount = i561[43]
  i560.defaultReflectionHDR = !!i561[44]
  i560.hasLightDataAsset = !!i561[45]
  i560.hasManualGenerate = !!i561[46]
  return i560
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i566 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i567 = data
  request.r(i567[0], i567[1], 0, i566, 'lightmapColor')
  request.r(i567[2], i567[3], 0, i566, 'lightmapDirection')
  request.r(i567[4], i567[5], 0, i566, 'shadowMask')
  return i566
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i568 = root || new UnityEngine.LightProbes()
  var i569 = data
  return i568
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i576 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i577 = data
  var i579 = i577[0]
  var i578 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i579.length; i += 1) {
    i578.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i579[i + 0]));
  }
  i576.ShaderCompilationErrors = i578
  i576.name = i577[1]
  i576.guid = i577[2]
  var i581 = i577[3]
  var i580 = []
  for(var i = 0; i < i581.length; i += 1) {
    i580.push( i581[i + 0] );
  }
  i576.shaderDefinedKeywords = i580
  var i583 = i577[4]
  var i582 = []
  for(var i = 0; i < i583.length; i += 1) {
    i582.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i583[i + 0]) );
  }
  i576.passes = i582
  var i585 = i577[5]
  var i584 = []
  for(var i = 0; i < i585.length; i += 1) {
    i584.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i585[i + 0]) );
  }
  i576.usePasses = i584
  var i587 = i577[6]
  var i586 = []
  for(var i = 0; i < i587.length; i += 1) {
    i586.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i587[i + 0]) );
  }
  i576.defaultParameterValues = i586
  request.r(i577[7], i577[8], 0, i576, 'unityFallbackShader')
  i576.readDepth = !!i577[9]
  i576.hasDepthOnlyPass = !!i577[10]
  i576.isCreatedByShaderGraph = !!i577[11]
  i576.disableBatching = !!i577[12]
  i576.compiled = !!i577[13]
  return i576
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i590 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i591 = data
  i590.shaderName = i591[0]
  i590.errorMessage = i591[1]
  return i590
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i596 = root || new pc.UnityShaderPass()
  var i597 = data
  i596.id = i597[0]
  i596.subShaderIndex = i597[1]
  i596.name = i597[2]
  i596.passType = i597[3]
  i596.grabPassTextureName = i597[4]
  i596.usePass = !!i597[5]
  i596.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i597[6], i596.zTest)
  i596.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i597[7], i596.zWrite)
  i596.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i597[8], i596.culling)
  i596.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i597[9], i596.blending)
  i596.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i597[10], i596.alphaBlending)
  i596.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i597[11], i596.colorWriteMask)
  i596.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i597[12], i596.offsetUnits)
  i596.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i597[13], i596.offsetFactor)
  i596.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i597[14], i596.stencilRef)
  i596.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i597[15], i596.stencilReadMask)
  i596.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i597[16], i596.stencilWriteMask)
  i596.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i597[17], i596.stencilOp)
  i596.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i597[18], i596.stencilOpFront)
  i596.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i597[19], i596.stencilOpBack)
  var i599 = i597[20]
  var i598 = []
  for(var i = 0; i < i599.length; i += 1) {
    i598.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i599[i + 0]) );
  }
  i596.tags = i598
  var i601 = i597[21]
  var i600 = []
  for(var i = 0; i < i601.length; i += 1) {
    i600.push( i601[i + 0] );
  }
  i596.passDefinedKeywords = i600
  var i603 = i597[22]
  var i602 = []
  for(var i = 0; i < i603.length; i += 1) {
    i602.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i603[i + 0]) );
  }
  i596.passDefinedKeywordGroups = i602
  var i605 = i597[23]
  var i604 = []
  for(var i = 0; i < i605.length; i += 1) {
    i604.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i605[i + 0]) );
  }
  i596.variants = i604
  var i607 = i597[24]
  var i606 = []
  for(var i = 0; i < i607.length; i += 1) {
    i606.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i607[i + 0]) );
  }
  i596.excludedVariants = i606
  i596.hasDepthReader = !!i597[25]
  return i596
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i608 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i609 = data
  i608.val = i609[0]
  i608.name = i609[1]
  return i608
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i610 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i611 = data
  i610.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i611[0], i610.src)
  i610.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i611[1], i610.dst)
  i610.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i611[2], i610.op)
  return i610
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i612 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i613 = data
  i612.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i613[0], i612.pass)
  i612.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i613[1], i612.fail)
  i612.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i613[2], i612.zFail)
  i612.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i613[3], i612.comp)
  return i612
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i616 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i617 = data
  i616.name = i617[0]
  i616.value = i617[1]
  return i616
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i620 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i621 = data
  var i623 = i621[0]
  var i622 = []
  for(var i = 0; i < i623.length; i += 1) {
    i622.push( i623[i + 0] );
  }
  i620.keywords = i622
  i620.hasDiscard = !!i621[1]
  return i620
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i626 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i627 = data
  i626.passId = i627[0]
  i626.subShaderIndex = i627[1]
  var i629 = i627[2]
  var i628 = []
  for(var i = 0; i < i629.length; i += 1) {
    i628.push( i629[i + 0] );
  }
  i626.keywords = i628
  i626.vertexProgram = i627[3]
  i626.fragmentProgram = i627[4]
  i626.exportedForWebGl2 = !!i627[5]
  i626.readDepth = !!i627[6]
  return i626
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i632 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i633 = data
  request.r(i633[0], i633[1], 0, i632, 'shader')
  i632.pass = i633[2]
  return i632
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i636 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i637 = data
  i636.name = i637[0]
  i636.type = i637[1]
  i636.value = new pc.Vec4( i637[2], i637[3], i637[4], i637[5] )
  i636.textureValue = i637[6]
  i636.shaderPropertyFlag = i637[7]
  return i636
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i638 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i639 = data
  i638.name = i639[0]
  request.r(i639[1], i639[2], 0, i638, 'texture')
  i638.aabb = i639[3]
  i638.vertices = i639[4]
  i638.triangles = i639[5]
  i638.textureRect = UnityEngine.Rect.MinMaxRect(i639[6], i639[7], i639[8], i639[9])
  i638.packedRect = UnityEngine.Rect.MinMaxRect(i639[10], i639[11], i639[12], i639[13])
  i638.border = new pc.Vec4( i639[14], i639[15], i639[16], i639[17] )
  i638.transparency = i639[18]
  i638.bounds = i639[19]
  i638.pixelsPerUnit = i639[20]
  i638.textureWidth = i639[21]
  i638.textureHeight = i639[22]
  i638.nativeSize = new pc.Vec2( i639[23], i639[24] )
  i638.pivot = new pc.Vec2( i639[25], i639[26] )
  i638.textureRectOffset = new pc.Vec2( i639[27], i639[28] )
  return i638
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i640 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i641 = data
  i640.name = i641[0]
  return i640
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i642 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i643 = data
  i642.name = i643[0]
  i642.ascent = i643[1]
  i642.originalLineHeight = i643[2]
  i642.fontSize = i643[3]
  var i645 = i643[4]
  var i644 = []
  for(var i = 0; i < i645.length; i += 1) {
    i644.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i645[i + 0]) );
  }
  i642.characterInfo = i644
  request.r(i643[5], i643[6], 0, i642, 'texture')
  i642.originalFontSize = i643[7]
  return i642
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i648 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i649 = data
  i648.index = i649[0]
  i648.advance = i649[1]
  i648.bearing = i649[2]
  i648.glyphWidth = i649[3]
  i648.glyphHeight = i649[4]
  i648.minX = i649[5]
  i648.maxX = i649[6]
  i648.minY = i649[7]
  i648.maxY = i649[8]
  i648.uvBottomLeftX = i649[9]
  i648.uvBottomLeftY = i649[10]
  i648.uvBottomRightX = i649[11]
  i648.uvBottomRightY = i649[12]
  i648.uvTopLeftX = i649[13]
  i648.uvTopLeftY = i649[14]
  i648.uvTopRightX = i649[15]
  i648.uvTopRightY = i649[16]
  return i648
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i650 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i651 = data
  var i653 = i651[0]
  var i652 = []
  for(var i = 0; i < i653.length; i += 1) {
    i652.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i653[i + 0]) );
  }
  i650.files = i652
  i650.componentToPrefabIds = i651[1]
  return i650
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i656 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i657 = data
  i656.path = i657[0]
  request.r(i657[1], i657[2], 0, i656, 'unityObject')
  return i656
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i658 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i659 = data
  var i661 = i659[0]
  var i660 = []
  for(var i = 0; i < i661.length; i += 1) {
    i660.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i661[i + 0]) );
  }
  i658.scriptsExecutionOrder = i660
  var i663 = i659[1]
  var i662 = []
  for(var i = 0; i < i663.length; i += 1) {
    i662.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i663[i + 0]) );
  }
  i658.sortingLayers = i662
  var i665 = i659[2]
  var i664 = []
  for(var i = 0; i < i665.length; i += 1) {
    i664.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i665[i + 0]) );
  }
  i658.cullingLayers = i664
  i658.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i659[3], i658.timeSettings)
  i658.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i659[4], i658.physicsSettings)
  i658.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i659[5], i658.physics2DSettings)
  i658.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i659[6], i658.qualitySettings)
  i658.enableRealtimeShadows = !!i659[7]
  i658.enableAutoInstancing = !!i659[8]
  i658.enableStaticBatching = !!i659[9]
  i658.enableDynamicBatching = !!i659[10]
  i658.usePreservativeDynamicBatching = !!i659[11]
  i658.lightmapEncodingQuality = i659[12]
  i658.desiredColorSpace = i659[13]
  var i667 = i659[14]
  var i666 = []
  for(var i = 0; i < i667.length; i += 1) {
    i666.push( i667[i + 0] );
  }
  i658.allTags = i666
  return i658
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i670 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i671 = data
  i670.name = i671[0]
  i670.value = i671[1]
  return i670
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i674 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i675 = data
  i674.id = i675[0]
  i674.name = i675[1]
  i674.value = i675[2]
  return i674
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i678 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i679 = data
  i678.id = i679[0]
  i678.name = i679[1]
  return i678
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i680 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i681 = data
  i680.fixedDeltaTime = i681[0]
  i680.maximumDeltaTime = i681[1]
  i680.timeScale = i681[2]
  i680.maximumParticleTimestep = i681[3]
  return i680
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i682 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i683 = data
  i682.gravity = new pc.Vec3( i683[0], i683[1], i683[2] )
  i682.defaultSolverIterations = i683[3]
  i682.bounceThreshold = i683[4]
  i682.autoSyncTransforms = !!i683[5]
  i682.autoSimulation = !!i683[6]
  var i685 = i683[7]
  var i684 = []
  for(var i = 0; i < i685.length; i += 1) {
    i684.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i685[i + 0]) );
  }
  i682.collisionMatrix = i684
  return i682
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i688 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i689 = data
  i688.enabled = !!i689[0]
  i688.layerId = i689[1]
  i688.otherLayerId = i689[2]
  return i688
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i690 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i691 = data
  request.r(i691[0], i691[1], 0, i690, 'material')
  i690.gravity = new pc.Vec2( i691[2], i691[3] )
  i690.positionIterations = i691[4]
  i690.velocityIterations = i691[5]
  i690.velocityThreshold = i691[6]
  i690.maxLinearCorrection = i691[7]
  i690.maxAngularCorrection = i691[8]
  i690.maxTranslationSpeed = i691[9]
  i690.maxRotationSpeed = i691[10]
  i690.baumgarteScale = i691[11]
  i690.baumgarteTOIScale = i691[12]
  i690.timeToSleep = i691[13]
  i690.linearSleepTolerance = i691[14]
  i690.angularSleepTolerance = i691[15]
  i690.defaultContactOffset = i691[16]
  i690.autoSimulation = !!i691[17]
  i690.queriesHitTriggers = !!i691[18]
  i690.queriesStartInColliders = !!i691[19]
  i690.callbacksOnDisable = !!i691[20]
  i690.reuseCollisionCallbacks = !!i691[21]
  i690.autoSyncTransforms = !!i691[22]
  var i693 = i691[23]
  var i692 = []
  for(var i = 0; i < i693.length; i += 1) {
    i692.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i693[i + 0]) );
  }
  i690.collisionMatrix = i692
  return i690
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i696 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i697 = data
  i696.enabled = !!i697[0]
  i696.layerId = i697[1]
  i696.otherLayerId = i697[2]
  return i696
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i698 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i699 = data
  var i701 = i699[0]
  var i700 = []
  for(var i = 0; i < i701.length; i += 1) {
    i700.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i701[i + 0]) );
  }
  i698.qualityLevels = i700
  var i703 = i699[1]
  var i702 = []
  for(var i = 0; i < i703.length; i += 1) {
    i702.push( i703[i + 0] );
  }
  i698.names = i702
  i698.shadows = i699[2]
  i698.anisotropicFiltering = i699[3]
  i698.antiAliasing = i699[4]
  i698.lodBias = i699[5]
  i698.shadowCascades = i699[6]
  i698.shadowDistance = i699[7]
  i698.shadowmaskMode = i699[8]
  i698.shadowProjection = i699[9]
  i698.shadowResolution = i699[10]
  i698.softParticles = !!i699[11]
  i698.softVegetation = !!i699[12]
  i698.activeColorSpace = i699[13]
  i698.desiredColorSpace = i699[14]
  i698.masterTextureLimit = i699[15]
  i698.maxQueuedFrames = i699[16]
  i698.particleRaycastBudget = i699[17]
  i698.pixelLightCount = i699[18]
  i698.realtimeReflectionProbes = !!i699[19]
  i698.shadowCascade2Split = i699[20]
  i698.shadowCascade4Split = new pc.Vec3( i699[21], i699[22], i699[23] )
  i698.streamingMipmapsActive = !!i699[24]
  i698.vSyncCount = i699[25]
  i698.asyncUploadBufferSize = i699[26]
  i698.asyncUploadTimeSlice = i699[27]
  i698.billboardsFaceCameraPosition = !!i699[28]
  i698.shadowNearPlaneOffset = i699[29]
  i698.streamingMipmapsMemoryBudget = i699[30]
  i698.maximumLODLevel = i699[31]
  i698.streamingMipmapsAddAllCameras = !!i699[32]
  i698.streamingMipmapsMaxLevelReduction = i699[33]
  i698.streamingMipmapsRenderersPerFrame = i699[34]
  i698.resolutionScalingFixedDPIFactor = i699[35]
  i698.streamingMipmapsMaxFileIORequests = i699[36]
  i698.currentQualityLevel = i699[37]
  return i698
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i706 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i707 = data
  request.r(i707[0], i707[1], 0, i706, 'm_ObjectArgument')
  i706.m_ObjectArgumentAssemblyTypeName = i707[2]
  i706.m_IntArgument = i707[3]
  i706.m_FloatArgument = i707[4]
  i706.m_StringArgument = i707[5]
  i706.m_BoolArgument = !!i707[6]
  return i706
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer":{"color":0,"sprite":4,"flipX":6,"flipY":7,"drawMode":8,"size":9,"tileMode":11,"adaptiveModeThreshold":12,"maskInteraction":13,"spriteSortPoint":14,"enabled":15,"sharedMaterial":16,"sharedMaterials":18,"receiveShadows":19,"shadowCastingMode":20,"sortingLayerID":21,"sortingOrder":22,"lightmapIndex":23,"lightmapSceneIndex":24,"lightmapScaleOffset":25,"lightProbeUsage":29,"reflectionProbeUsage":30},"Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D":{"bodyType":0,"material":1,"simulated":3,"useAutoMass":4,"mass":5,"drag":6,"angularDrag":7,"gravityScale":8,"collisionDetectionMode":9,"sleepMode":10,"constraints":11},"Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D":{"usedByComposite":0,"autoTiling":1,"size":2,"edgeRadius":4,"enabled":5,"isTrigger":6,"usedByEffector":7,"density":8,"offset":9,"material":11},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.PolygonCollider2D":{"usedByComposite":0,"autoTiling":1,"points":2,"enabled":3,"isTrigger":4,"usedByEffector":5,"density":6,"offset":7,"material":9},"Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D":{"useLimits":0,"limits":1,"useMotor":2,"motor":3,"anchor":4,"connectedAnchor":6,"autoConfigureConnectedAnchor":8,"connectedBody":9,"breakForce":11,"breakTorque":12,"enableCollision":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"44":[45],"46":[45],"47":[45],"48":[45],"49":[45],"50":[45],"51":[52],"53":[13],"54":[55],"56":[55],"57":[55],"58":[55],"59":[55],"60":[55],"61":[4],"62":[4],"63":[4],"64":[4],"65":[4],"66":[4],"8":[4],"67":[4],"68":[4],"69":[4],"70":[4],"71":[4],"72":[4],"73":[13],"74":[75],"76":[77],"78":[77],"32":[31],"79":[6],"80":[13],"81":[82],"83":[31],"84":[36,31],"85":[75],"86":[36,31],"87":[31],"88":[31],"89":[75,31],"90":[31,36],"91":[92],"93":[92],"94":[92],"95":[31],"96":[31],"35":[32],"37":[36,31],"43":[31],"34":[32],"97":[31],"98":[31],"99":[31],"100":[31],"101":[31],"102":[31],"103":[31],"104":[31],"105":[31],"27":[36,31],"106":[31],"107":[31],"108":[31],"109":[31],"29":[36,31],"110":[31],"111":[41],"112":[41],"42":[41],"113":[41],"114":[13],"115":[13]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Transform","UnityEngine.MonoBehaviour","SspMan","UnityEngine.Rigidbody2D","UnityEngine.BoxCollider2D","UnityEngine.SpriteRenderer","UnityEngine.Sprite","UnityEngine.HingeJoint2D","UnityEngine.PolygonCollider2D","UnityEngine.Material","SspPartHit","FxSprite","UnityEngine.Camera","UnityEngine.AudioListener","LayoutController","GameController","Snowfall","Potion","FollowHint","Fx","GameAudio","UnityEngine.AudioSource","UnityEngine.AudioClip","UnityEngine.GameObject","LunaController","UnityEngine.Texture2D","UnityEngine.UI.RawImage","MapTheme","UnityEngine.UI.Text","UnityEngine.UI.Button","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","DragZone","UiTween","UnityEngine.Font","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.UI.AspectRatioFitter","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.Mask","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.ScrollRect","UnityEngine.UI.Scrollbar","UnityEngine.UI.Slider","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.78f1";

Deserializers.productName = "SSP_V10";

Deserializers.lunaInitializationTime = "11/26/2026 08:21:17";

Deserializers.lunaDaysRunning = "0.1";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2611_TamNTM_SSP_V10_YenTTH";

Deserializers.lunaAppID = "40364";

Deserializers.projectId = "b40b1a120fb8e82458c4fb3d775da064";

Deserializers.packagesInfo = "com.unity.timeline: 1.8.12\ncom.unity.ugui: 2.0.0";

Deserializers.externalJsLibraries = "";

Deserializers.androidLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.androidLink?window.$environment.packageConfig.androidLink:'Empty';

Deserializers.iosLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.iosLink?window.$environment.packageConfig.iosLink:'Empty';

Deserializers.base64Enabled = "True";

Deserializers.minifyEnabled = "True";

Deserializers.isForceUncompressed = "False";

Deserializers.isAntiAliasingEnabled = "False";

Deserializers.isRuntimeAnalysisEnabledForCode = "False";

Deserializers.runtimeAnalysisExcludedClassesCount = "1769";

Deserializers.runtimeAnalysisExcludedMethodsCount = "3490";

Deserializers.runtimeAnalysisExcludedModules = "physics3d, particle-system, reflection, mecanim-wasm";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "False";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "Android";

Deserializers.applicationIdentifier = "com.DefaultCompany.SSP_V10";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 24;

Deserializers.linearColorSpace = false;

Deserializers.buildID = "eaa14ba7-1091-4983-a4bc-dcb611707b39";

Deserializers.runtimeInitializeOnLoadInfos = [[["Unity","PerformanceTesting","PerformanceTest","ResetStaticsOnLoad"],["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","Timeline","AnimatorBindingCache","ResetStaticsOnLoad"],["UnityEngine","Timeline","TrackAsset","ResetStaticsOnLoad"],["UnityEngine","Timeline","AnimationPreviewUtilities","ResetStaticsOnLoad"],["Unity","PerformanceTesting","Data","RunSettings","ResetStaticsOnLoad"],["Unity","PerformanceTesting","PlayerCallbacks","ResetStaticsOnLoad"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

