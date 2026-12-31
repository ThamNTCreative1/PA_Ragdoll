var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i340 = root || request.c( 'UnityEngine.JointSpring' )
  var i341 = data
  i340.spring = i341[0]
  i340.damper = i341[1]
  i340.targetPosition = i341[2]
  return i340
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i342 = root || request.c( 'UnityEngine.JointMotor' )
  var i343 = data
  i342.m_TargetVelocity = i343[0]
  i342.m_Force = i343[1]
  i342.m_FreeSpin = i343[2]
  return i342
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i344 = root || request.c( 'UnityEngine.JointLimits' )
  var i345 = data
  i344.m_Min = i345[0]
  i344.m_Max = i345[1]
  i344.m_Bounciness = i345[2]
  i344.m_BounceMinVelocity = i345[3]
  i344.m_ContactDistance = i345[4]
  i344.minBounce = i345[5]
  i344.maxBounce = i345[6]
  return i344
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i346 = root || request.c( 'UnityEngine.JointDrive' )
  var i347 = data
  i346.m_PositionSpring = i347[0]
  i346.m_PositionDamper = i347[1]
  i346.m_MaximumForce = i347[2]
  i346.m_UseAcceleration = i347[3]
  return i346
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i348 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i349 = data
  i348.m_Spring = i349[0]
  i348.m_Damper = i349[1]
  return i348
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i350 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i351 = data
  i350.m_Limit = i351[0]
  i350.m_Bounciness = i351[1]
  i350.m_ContactDistance = i351[2]
  return i350
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i352 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i353 = data
  i352.m_ExtremumSlip = i353[0]
  i352.m_ExtremumValue = i353[1]
  i352.m_AsymptoteSlip = i353[2]
  i352.m_AsymptoteValue = i353[3]
  i352.m_Stiffness = i353[4]
  return i352
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i354 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i355 = data
  i354.m_LowerAngle = i355[0]
  i354.m_UpperAngle = i355[1]
  return i354
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i356 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i357 = data
  i356.m_MotorSpeed = i357[0]
  i356.m_MaximumMotorTorque = i357[1]
  return i356
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i358 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i359 = data
  i358.m_DampingRatio = i359[0]
  i358.m_Frequency = i359[1]
  i358.m_Angle = i359[2]
  return i358
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i360 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i361 = data
  i360.m_LowerTranslation = i361[0]
  i360.m_UpperTranslation = i361[1]
  return i360
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i362 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i363 = data
  i362.name = i363[0]
  i362.width = i363[1]
  i362.height = i363[2]
  i362.mipmapCount = i363[3]
  i362.anisoLevel = i363[4]
  i362.filterMode = i363[5]
  i362.hdr = !!i363[6]
  i362.format = i363[7]
  i362.wrapMode = i363[8]
  i362.alphaIsTransparency = !!i363[9]
  i362.alphaSource = i363[10]
  i362.graphicsFormat = i363[11]
  i362.sRGBTexture = !!i363[12]
  i362.desiredColorSpace = i363[13]
  i362.wrapU = i363[14]
  i362.wrapV = i363[15]
  return i362
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i364 = root || new pc.UnityMaterial()
  var i365 = data
  i364.name = i365[0]
  request.r(i365[1], i365[2], 0, i364, 'shader')
  i364.renderQueue = i365[3]
  i364.enableInstancing = !!i365[4]
  var i367 = i365[5]
  var i366 = []
  for(var i = 0; i < i367.length; i += 1) {
    i366.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i367[i + 0]) );
  }
  i364.floatParameters = i366
  var i369 = i365[6]
  var i368 = []
  for(var i = 0; i < i369.length; i += 1) {
    i368.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i369[i + 0]) );
  }
  i364.colorParameters = i368
  var i371 = i365[7]
  var i370 = []
  for(var i = 0; i < i371.length; i += 1) {
    i370.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i371[i + 0]) );
  }
  i364.vectorParameters = i370
  var i373 = i365[8]
  var i372 = []
  for(var i = 0; i < i373.length; i += 1) {
    i372.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i373[i + 0]) );
  }
  i364.textureParameters = i372
  var i375 = i365[9]
  var i374 = []
  for(var i = 0; i < i375.length; i += 1) {
    i374.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i375[i + 0]) );
  }
  i364.materialFlags = i374
  return i364
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i378 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i379 = data
  i378.name = i379[0]
  i378.value = i379[1]
  return i378
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i382 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i383 = data
  i382.name = i383[0]
  i382.value = new pc.Color(i383[1], i383[2], i383[3], i383[4])
  return i382
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i386 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i387 = data
  i386.name = i387[0]
  i386.value = new pc.Vec4( i387[1], i387[2], i387[3], i387[4] )
  return i386
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i390 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i391 = data
  i390.name = i391[0]
  request.r(i391[1], i391[2], 0, i390, 'value')
  return i390
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i394 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i395 = data
  i394.name = i395[0]
  i394.enabled = !!i395[1]
  return i394
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i396 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i397 = data
  i396.position = new pc.Vec3( i397[0], i397[1], i397[2] )
  i396.scale = new pc.Vec3( i397[3], i397[4], i397[5] )
  i396.rotation = new pc.Quat(i397[6], i397[7], i397[8], i397[9])
  return i396
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i398 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i399 = data
  i398.color = new pc.Color(i399[0], i399[1], i399[2], i399[3])
  request.r(i399[4], i399[5], 0, i398, 'sprite')
  i398.flipX = !!i399[6]
  i398.flipY = !!i399[7]
  i398.drawMode = i399[8]
  i398.size = new pc.Vec2( i399[9], i399[10] )
  i398.tileMode = i399[11]
  i398.adaptiveModeThreshold = i399[12]
  i398.maskInteraction = i399[13]
  i398.spriteSortPoint = i399[14]
  i398.enabled = !!i399[15]
  request.r(i399[16], i399[17], 0, i398, 'sharedMaterial')
  var i401 = i399[18]
  var i400 = []
  for(var i = 0; i < i401.length; i += 2) {
  request.r(i401[i + 0], i401[i + 1], 2, i400, '')
  }
  i398.sharedMaterials = i400
  i398.receiveShadows = !!i399[19]
  i398.shadowCastingMode = i399[20]
  i398.sortingLayerID = i399[21]
  i398.sortingOrder = i399[22]
  i398.lightmapIndex = i399[23]
  i398.lightmapSceneIndex = i399[24]
  i398.lightmapScaleOffset = new pc.Vec4( i399[25], i399[26], i399[27], i399[28] )
  i398.lightProbeUsage = i399[29]
  i398.reflectionProbeUsage = i399[30]
  return i398
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CircleCollider2D"] = function (request, data, root) {
  var i404 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CircleCollider2D' )
  var i405 = data
  i404.radius = i405[0]
  i404.enabled = !!i405[1]
  i404.isTrigger = !!i405[2]
  i404.usedByEffector = !!i405[3]
  i404.density = i405[4]
  i404.offset = new pc.Vec2( i405[5], i405[6] )
  request.r(i405[7], i405[8], 0, i404, 'material')
  return i404
}

Deserializers["BulletController"] = function (request, data, root) {
  var i406 = root || request.c( 'BulletController' )
  var i407 = data
  i406.speed = i407[0]
  i406.damage = i407[1]
  request.r(i407[2], i407[3], 0, i406, 'hitMonsterSound')
  request.r(i407[4], i407[5], 0, i406, 'hitSound')
  i406.lifeTime = i407[6]
  i406.hit = !!i407[7]
  return i406
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i408 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i409 = data
  i408.name = i409[0]
  i408.tagId = i409[1]
  i408.enabled = !!i409[2]
  i408.isStatic = !!i409[3]
  i408.layer = i409[4]
  return i408
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SortingGroup"] = function (request, data, root) {
  var i410 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SortingGroup' )
  var i411 = data
  i410.sortingLayerIndex = i411[0]
  i410.sortingOrder = i411[1]
  i410.sortingLayerName = i411[2]
  i410.enabled = !!i411[3]
  return i410
}

Deserializers["MonsterController"] = function (request, data, root) {
  var i412 = root || request.c( 'MonsterController' )
  var i413 = data
  i412.maxHP = i413[0]
  i412.currentHP = i413[1]
  var i415 = i413[2]
  var i414 = new (System.Collections.Generic.List$1(Bridge.ns('Piece')))
  for(var i = 0; i < i415.length; i += 1) {
    i414.add(request.d('Piece', i415[i + 0]));
  }
  i412.pieces = i414
  request.r(i413[3], i413[4], 0, i412, 'deadSFX')
  i412.maxForce = new pc.Vec2( i413[5], i413[6] )
  i412.minForce = new pc.Vec2( i413[7], i413[8] )
  request.r(i413[9], i413[10], 0, i412, 'balance')
  i412.isDead = !!i413[11]
  request.r(i413[12], i413[13], 0, i412, 'movement')
  return i412
}

Deserializers["Piece"] = function (request, data, root) {
  var i418 = root || request.c( 'Piece' )
  var i419 = data
  request.r(i419[0], i419[1], 0, i418, 'Joint')
  request.r(i419[2], i419[3], 0, i418, 'Rb')
  return i418
}

Deserializers["MonsterMovement"] = function (request, data, root) {
  var i420 = root || request.c( 'MonsterMovement' )
  var i421 = data
  request.r(i421[0], i421[1], 0, i420, 'body')
  var i423 = i421[2]
  var i422 = []
  for(var i = 0; i < i423.length; i += 2) {
  request.r(i423[i + 0], i423[i + 1], 2, i422, '')
  }
  i420.parts = i422
  var i425 = i421[3]
  var i424 = []
  for(var i = 0; i < i425.length; i += 2) {
  request.r(i425[i + 0], i425[i + 1], 2, i424, '')
  }
  i420.sprites = i424
  request.r(i421[4], i421[5], 0, i420, 'head')
  request.r(i421[6], i421[7], 0, i420, 'neck')
  request.r(i421[8], i421[9], 0, i420, 'balance')
  request.r(i421[10], i421[11], 0, i420, 'attack')
  i420.nearArm = request.d('MonsterLimb', i421[12], i420.nearArm)
  i420.farArm = request.d('MonsterLimb', i421[13], i420.farArm)
  i420.nearLeg = request.d('MonsterLimb', i421[14], i420.nearLeg)
  i420.farLeg = request.d('MonsterLimb', i421[15], i420.farLeg)
  i420.walkSpeed = i421[16]
  i420.acceleration = i421[17]
  i420.stepsPerSecond = i421[18]
  i420.legSwing = i421[19]
  i420.kneeBend = i421[20]
  i420.armSwing = i421[21]
  i420.standSpread = i421[22]
  i420.farArmRest = i421[23]
  i420.stopDistance = i421[24]
  i420.stopDistanceBehind = i421[25]
  i420.motorGain = i421[26]
  i420.motorMaxSpeed = i421[27]
  i420.motorTorque = i421[28]
  i420.deadBodyMass = i421[29]
  i420.groundMask = UnityEngine.LayerMask.FromIntegerValue( i421[30] )
  i420.groundDistance = i421[31]
  return i420
}

Deserializers["MonsterLimb"] = function (request, data, root) {
  var i430 = root || request.c( 'MonsterLimb' )
  var i431 = data
  request.r(i431[0], i431[1], 0, i430, 'UpperRb')
  request.r(i431[2], i431[3], 0, i430, 'LowerRb')
  request.r(i431[4], i431[5], 0, i430, 'EndRb')
  request.r(i431[6], i431[7], 0, i430, 'Upper')
  request.r(i431[8], i431[9], 0, i430, 'Lower')
  request.r(i431[10], i431[11], 0, i430, 'End')
  return i430
}

Deserializers["MonsterAttack"] = function (request, data, root) {
  var i432 = root || request.c( 'MonsterAttack' )
  var i433 = data
  i432.cooldown = i433[0]
  i432.blendIn = i433[1]
  i432.framesPerSecond = i433[2]
  i432.frames = i433[3]
  request.r(i433[4], i433[5], 0, i432, 'nearFingers')
  request.r(i433[6], i433[7], 0, i432, 'farFingers')
  request.r(i433[8], i433[9], 0, i432, 'jaw')
  i432.jawDrop = i433[10]
  i432.jawTurn = i433[11]
  return i432
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D"] = function (request, data, root) {
  var i434 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D' )
  var i435 = data
  i434.bodyType = i435[0]
  request.r(i435[1], i435[2], 0, i434, 'material')
  i434.simulated = !!i435[3]
  i434.useAutoMass = !!i435[4]
  i434.mass = i435[5]
  i434.drag = i435[6]
  i434.angularDrag = i435[7]
  i434.gravityScale = i435[8]
  i434.collisionDetectionMode = i435[9]
  i434.sleepMode = i435[10]
  i434.constraints = i435[11]
  return i434
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D"] = function (request, data, root) {
  var i436 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D' )
  var i437 = data
  i436.usedByComposite = !!i437[0]
  i436.autoTiling = !!i437[1]
  i436.size = new pc.Vec2( i437[2], i437[3] )
  i436.edgeRadius = i437[4]
  i436.enabled = !!i437[5]
  i436.isTrigger = !!i437[6]
  i436.usedByEffector = !!i437[7]
  i436.density = i437[8]
  i436.offset = new pc.Vec2( i437[9], i437[10] )
  request.r(i437[11], i437[12], 0, i436, 'material')
  return i436
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D"] = function (request, data, root) {
  var i438 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D' )
  var i439 = data
  i438.useLimits = !!i439[0]
  i438.limits = request.d('UnityEngine.JointAngleLimits2D', i439[1], i438.limits)
  i438.useMotor = !!i439[2]
  i438.motor = request.d('UnityEngine.JointMotor2D', i439[3], i438.motor)
  i438.anchor = new pc.Vec2( i439[4], i439[5] )
  i438.connectedAnchor = new pc.Vec2( i439[6], i439[7] )
  i438.autoConfigureConnectedAnchor = !!i439[8]
  request.r(i439[9], i439[10], 0, i438, 'connectedBody')
  i438.breakForce = i439[11]
  i438.breakTorque = i439[12]
  i438.enableCollision = !!i439[13]
  i438.enabled = !!i439[14]
  return i438
}

Deserializers["BalanceController"] = function (request, data, root) {
  var i440 = root || request.c( 'BalanceController' )
  var i441 = data
  i440.targetRotation = i441[0]
  i440.force = i441[1]
  return i440
}

Deserializers["CoatSway"] = function (request, data, root) {
  var i442 = root || request.c( 'CoatSway' )
  var i443 = data
  request.r(i443[0], i443[1], 0, i442, 'monster')
  request.r(i443[2], i443[3], 0, i442, 'body')
  request.r(i443[4], i443[5], 0, i442, 'nearThigh')
  request.r(i443[6], i443[7], 0, i442, 'farThigh')
  request.r(i443[8], i443[9], 0, i442, 'art')
  request.r(i443[10], i443[11], 0, i442, 'skirt')
  request.r(i443[12], i443[13], 0, i442, 'hem')
  i442.maxSkirt = i443[14]
  i442.maxHem = i443[15]
  return i442
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i444 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i445 = data
  i444.name = i445[0]
  i444.index = i445[1]
  i444.startup = !!i445[2]
  return i444
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i446 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i447 = data
  i446.aspect = i447[0]
  i446.orthographic = !!i447[1]
  i446.orthographicSize = i447[2]
  i446.backgroundColor = new pc.Color(i447[3], i447[4], i447[5], i447[6])
  i446.nearClipPlane = i447[7]
  i446.farClipPlane = i447[8]
  i446.fieldOfView = i447[9]
  i446.depth = i447[10]
  i446.clearFlags = i447[11]
  i446.cullingMask = i447[12]
  i446.rect = i447[13]
  request.r(i447[14], i447[15], 0, i446, 'targetTexture')
  i446.usePhysicalProperties = !!i447[16]
  i446.focalLength = i447[17]
  i446.sensorSize = new pc.Vec2( i447[18], i447[19] )
  i446.lensShift = new pc.Vec2( i447[20], i447[21] )
  i446.gateFit = i447[22]
  i446.commandBufferCount = i447[23]
  i446.cameraType = i447[24]
  i446.enabled = !!i447[25]
  return i446
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i448 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i449 = data
  request.r(i449[0], i449[1], 0, i448, 'm_FirstSelected')
  i448.m_sendNavigationEvents = !!i449[2]
  i448.m_DragThreshold = i449[3]
  return i448
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i450 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i451 = data
  i450.m_HorizontalAxis = i451[0]
  i450.m_VerticalAxis = i451[1]
  i450.m_SubmitButton = i451[2]
  i450.m_CancelButton = i451[3]
  i450.m_InputActionsPerSecond = i451[4]
  i450.m_RepeatDelay = i451[5]
  i450.m_ForceModuleActive = !!i451[6]
  i450.m_SendPointerHoverToParent = !!i451[7]
  return i450
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i452 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i453 = data
  i452.pivot = new pc.Vec2( i453[0], i453[1] )
  i452.anchorMin = new pc.Vec2( i453[2], i453[3] )
  i452.anchorMax = new pc.Vec2( i453[4], i453[5] )
  i452.sizeDelta = new pc.Vec2( i453[6], i453[7] )
  i452.anchoredPosition3D = new pc.Vec3( i453[8], i453[9], i453[10] )
  i452.rotation = new pc.Quat(i453[11], i453[12], i453[13], i453[14])
  i452.scale = new pc.Vec3( i453[15], i453[16], i453[17] )
  return i452
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i454 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i455 = data
  i454.planeDistance = i455[0]
  i454.referencePixelsPerUnit = i455[1]
  i454.isFallbackOverlay = !!i455[2]
  i454.renderMode = i455[3]
  i454.renderOrder = i455[4]
  i454.sortingLayerName = i455[5]
  i454.sortingOrder = i455[6]
  i454.scaleFactor = i455[7]
  request.r(i455[8], i455[9], 0, i454, 'worldCamera')
  i454.overrideSorting = !!i455[10]
  i454.pixelPerfect = !!i455[11]
  i454.targetDisplay = i455[12]
  i454.overridePixelPerfect = !!i455[13]
  i454.enabled = !!i455[14]
  return i454
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i456 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i457 = data
  i456.m_UiScaleMode = i457[0]
  i456.m_ReferencePixelsPerUnit = i457[1]
  i456.m_ScaleFactor = i457[2]
  i456.m_ReferenceResolution = new pc.Vec2( i457[3], i457[4] )
  i456.m_ScreenMatchMode = i457[5]
  i456.m_MatchWidthOrHeight = i457[6]
  i456.m_PhysicalUnit = i457[7]
  i456.m_FallbackScreenDPI = i457[8]
  i456.m_DefaultSpriteDPI = i457[9]
  i456.m_DynamicPixelsPerUnit = i457[10]
  i456.m_PresetInfoIsWorld = !!i457[11]
  return i456
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i458 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i459 = data
  i458.m_IgnoreReversedGraphics = !!i459[0]
  i458.m_BlockingObjects = i459[1]
  i458.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i459[2] )
  return i458
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i460 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i461 = data
  i460.cullTransparentMesh = !!i461[0]
  return i460
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i462 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i463 = data
  request.r(i463[0], i463[1], 0, i462, 'm_Texture')
  i462.m_UVRect = UnityEngine.Rect.MinMaxRect(i463[2], i463[3], i463[4], i463[5])
  request.r(i463[6], i463[7], 0, i462, 'm_Material')
  i462.m_Maskable = !!i463[8]
  i462.m_Color = new pc.Color(i463[9], i463[10], i463[11], i463[12])
  i462.m_RaycastTarget = !!i463[13]
  i462.m_RaycastPadding = new pc.Vec4( i463[14], i463[15], i463[16], i463[17] )
  return i462
}

Deserializers["UnityEngine.UI.AspectRatioFitter"] = function (request, data, root) {
  var i464 = root || request.c( 'UnityEngine.UI.AspectRatioFitter' )
  var i465 = data
  i464.m_AspectMode = i465[0]
  i464.m_AspectRatio = i465[1]
  return i464
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i466 = root || request.c( 'UnityEngine.UI.Button' )
  var i467 = data
  i466.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i467[0], i466.m_OnClick)
  i466.m_Navigation = request.d('UnityEngine.UI.Navigation', i467[1], i466.m_Navigation)
  i466.m_Transition = i467[2]
  i466.m_Colors = request.d('UnityEngine.UI.ColorBlock', i467[3], i466.m_Colors)
  i466.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i467[4], i466.m_SpriteState)
  i466.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i467[5], i466.m_AnimationTriggers)
  i466.m_Interactable = !!i467[6]
  request.r(i467[7], i467[8], 0, i466, 'm_TargetGraphic')
  return i466
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i468 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i469 = data
  i468.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i469[0], i468.m_PersistentCalls)
  return i468
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i470 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i471 = data
  var i473 = i471[0]
  var i472 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i473.length; i += 1) {
    i472.add(request.d('UnityEngine.Events.PersistentCall', i473[i + 0]));
  }
  i470.m_Calls = i472
  return i470
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i476 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i477 = data
  request.r(i477[0], i477[1], 0, i476, 'm_Target')
  i476.m_TargetAssemblyTypeName = i477[2]
  i476.m_MethodName = i477[3]
  i476.m_Mode = i477[4]
  i476.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i477[5], i476.m_Arguments)
  i476.m_CallState = i477[6]
  return i476
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i478 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i479 = data
  i478.m_Mode = i479[0]
  i478.m_WrapAround = !!i479[1]
  request.r(i479[2], i479[3], 0, i478, 'm_SelectOnUp')
  request.r(i479[4], i479[5], 0, i478, 'm_SelectOnDown')
  request.r(i479[6], i479[7], 0, i478, 'm_SelectOnLeft')
  request.r(i479[8], i479[9], 0, i478, 'm_SelectOnRight')
  return i478
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i480 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i481 = data
  i480.m_NormalColor = new pc.Color(i481[0], i481[1], i481[2], i481[3])
  i480.m_HighlightedColor = new pc.Color(i481[4], i481[5], i481[6], i481[7])
  i480.m_PressedColor = new pc.Color(i481[8], i481[9], i481[10], i481[11])
  i480.m_SelectedColor = new pc.Color(i481[12], i481[13], i481[14], i481[15])
  i480.m_DisabledColor = new pc.Color(i481[16], i481[17], i481[18], i481[19])
  i480.m_ColorMultiplier = i481[20]
  i480.m_FadeDuration = i481[21]
  return i480
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i482 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i483 = data
  request.r(i483[0], i483[1], 0, i482, 'm_HighlightedSprite')
  request.r(i483[2], i483[3], 0, i482, 'm_PressedSprite')
  request.r(i483[4], i483[5], 0, i482, 'm_SelectedSprite')
  request.r(i483[6], i483[7], 0, i482, 'm_DisabledSprite')
  return i482
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i484 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i485 = data
  i484.m_NormalTrigger = i485[0]
  i484.m_HighlightedTrigger = i485[1]
  i484.m_PressedTrigger = i485[2]
  i484.m_SelectedTrigger = i485[3]
  i484.m_DisabledTrigger = i485[4]
  return i484
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i486 = root || request.c( 'UnityEngine.UI.Image' )
  var i487 = data
  request.r(i487[0], i487[1], 0, i486, 'm_Sprite')
  i486.m_Type = i487[2]
  i486.m_PreserveAspect = !!i487[3]
  i486.m_FillCenter = !!i487[4]
  i486.m_FillMethod = i487[5]
  i486.m_FillAmount = i487[6]
  i486.m_FillClockwise = !!i487[7]
  i486.m_FillOrigin = i487[8]
  i486.m_UseSpriteMesh = !!i487[9]
  i486.m_PixelsPerUnitMultiplier = i487[10]
  request.r(i487[11], i487[12], 0, i486, 'm_Material')
  i486.m_Maskable = !!i487[13]
  i486.m_Color = new pc.Color(i487[14], i487[15], i487[16], i487[17])
  i486.m_RaycastTarget = !!i487[18]
  i486.m_RaycastPadding = new pc.Vec4( i487[19], i487[20], i487[21], i487[22] )
  return i486
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i488 = root || request.c( 'UnityEngine.UI.Text' )
  var i489 = data
  i488.m_FontData = request.d('UnityEngine.UI.FontData', i489[0], i488.m_FontData)
  i488.m_Text = i489[1]
  request.r(i489[2], i489[3], 0, i488, 'm_Material')
  i488.m_Maskable = !!i489[4]
  i488.m_Color = new pc.Color(i489[5], i489[6], i489[7], i489[8])
  i488.m_RaycastTarget = !!i489[9]
  i488.m_RaycastPadding = new pc.Vec4( i489[10], i489[11], i489[12], i489[13] )
  return i488
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i490 = root || request.c( 'UnityEngine.UI.FontData' )
  var i491 = data
  request.r(i491[0], i491[1], 0, i490, 'm_Font')
  i490.m_FontSize = i491[2]
  i490.m_FontStyle = i491[3]
  i490.m_BestFit = !!i491[4]
  i490.m_MinSize = i491[5]
  i490.m_MaxSize = i491[6]
  i490.m_Alignment = i491[7]
  i490.m_AlignByGeometry = !!i491[8]
  i490.m_RichText = !!i491[9]
  i490.m_HorizontalOverflow = i491[10]
  i490.m_VerticalOverflow = i491[11]
  i490.m_LineSpacing = i491[12]
  return i490
}

Deserializers["DG.Tweening.DOTweenAnimation"] = function (request, data, root) {
  var i492 = root || request.c( 'DG.Tweening.DOTweenAnimation' )
  var i493 = data
  i492.targetIsSelf = !!i493[0]
  request.r(i493[1], i493[2], 0, i492, 'targetGO')
  i492.tweenTargetIsTargetGO = !!i493[3]
  i492.delay = i493[4]
  i492.duration = i493[5]
  i492.easeType = i493[6]
  i492.easeCurve = new pc.AnimationCurve( { keys_flow: i493[7] } )
  i492.loopType = i493[8]
  i492.loops = i493[9]
  i492.id = i493[10]
  i492.isRelative = !!i493[11]
  i492.isFrom = !!i493[12]
  i492.isIndependentUpdate = !!i493[13]
  i492.autoKill = !!i493[14]
  i492.autoGenerate = !!i493[15]
  i492.isActive = !!i493[16]
  i492.isValid = !!i493[17]
  request.r(i493[18], i493[19], 0, i492, 'target')
  i492.animationType = i493[20]
  i492.targetType = i493[21]
  i492.forcedTargetType = i493[22]
  i492.autoPlay = !!i493[23]
  i492.useTargetAsV3 = !!i493[24]
  i492.endValueFloat = i493[25]
  i492.endValueV3 = new pc.Vec3( i493[26], i493[27], i493[28] )
  i492.endValueV2 = new pc.Vec2( i493[29], i493[30] )
  i492.endValueColor = new pc.Color(i493[31], i493[32], i493[33], i493[34])
  i492.endValueString = i493[35]
  i492.endValueRect = UnityEngine.Rect.MinMaxRect(i493[36], i493[37], i493[38], i493[39])
  request.r(i493[40], i493[41], 0, i492, 'endValueTransform')
  i492.optionalBool0 = !!i493[42]
  i492.optionalBool1 = !!i493[43]
  i492.optionalFloat0 = i493[44]
  i492.optionalInt0 = i493[45]
  i492.optionalRotationMode = i493[46]
  i492.optionalScrambleMode = i493[47]
  i492.optionalShakeRandomnessMode = i493[48]
  i492.optionalString = i493[49]
  i492.updateType = i493[50]
  i492.isSpeedBased = !!i493[51]
  i492.hasOnStart = !!i493[52]
  i492.hasOnPlay = !!i493[53]
  i492.hasOnUpdate = !!i493[54]
  i492.hasOnStepComplete = !!i493[55]
  i492.hasOnComplete = !!i493[56]
  i492.hasOnTweenCreated = !!i493[57]
  i492.hasOnRewind = !!i493[58]
  i492.onStart = request.d('UnityEngine.Events.UnityEvent', i493[59], i492.onStart)
  i492.onPlay = request.d('UnityEngine.Events.UnityEvent', i493[60], i492.onPlay)
  i492.onUpdate = request.d('UnityEngine.Events.UnityEvent', i493[61], i492.onUpdate)
  i492.onStepComplete = request.d('UnityEngine.Events.UnityEvent', i493[62], i492.onStepComplete)
  i492.onComplete = request.d('UnityEngine.Events.UnityEvent', i493[63], i492.onComplete)
  i492.onTweenCreated = request.d('UnityEngine.Events.UnityEvent', i493[64], i492.onTweenCreated)
  i492.onRewind = request.d('UnityEngine.Events.UnityEvent', i493[65], i492.onRewind)
  return i492
}

Deserializers["UnityEngine.Events.UnityEvent"] = function (request, data, root) {
  var i494 = root || request.c( 'UnityEngine.Events.UnityEvent' )
  var i495 = data
  i494.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i495[0], i494.m_PersistentCalls)
  return i494
}

Deserializers["DropCooldown"] = function (request, data, root) {
  var i496 = root || request.c( 'DropCooldown' )
  var i497 = data
  request.r(i497[0], i497[1], 0, i496, 'cover')
  return i496
}

Deserializers["TryTutorial"] = function (request, data, root) {
  var i498 = root || request.c( 'TryTutorial' )
  var i499 = data
  request.r(i499[0], i499[1], 0, i498, 'hand')
  request.r(i499[2], i499[3], 0, i498, 'text')
  i498.handOffset = new pc.Vec2( i499[4], i499[5] )
  i498.handPress = i499[6]
  i498.textGrow = i499[7]
  i498.speed = i499[8]
  return i498
}

Deserializers["PlayerController"] = function (request, data, root) {
  var i500 = root || request.c( 'PlayerController' )
  var i501 = data
  i500.ShootCD = i501[0]
  request.r(i501[1], i501[2], 0, i500, 'currentMonster')
  request.r(i501[3], i501[4], 0, i500, 'left')
  request.r(i501[5], i501[6], 0, i500, 'right')
  request.r(i501[7], i501[8], 0, i500, 'gun')
  request.r(i501[9], i501[10], 0, i500, 'bulletPrefab')
  i500.canShoot = !!i501[11]
  i500.onCD = !!i501[12]
  request.r(i501[13], i501[14], 0, i500, 'poolParent')
  request.r(i501[15], i501[16], 0, i500, 'shootSound')
  i500.timeMotor = i501[17]
  return i500
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.TargetJoint2D"] = function (request, data, root) {
  var i502 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.TargetJoint2D' )
  var i503 = data
  i502.autoConfigureTarget = !!i503[0]
  i502.target = new pc.Vec2( i503[1], i503[2] )
  i502.anchor = new pc.Vec2( i503[3], i503[4] )
  i502.maxForce = i503[5]
  i502.dampingRatio = i503[6]
  i502.frequency = i503[7]
  request.r(i503[8], i503[9], 0, i502, 'connectedBody')
  i502.breakForce = i503[10]
  i502.breakTorque = i503[11]
  i502.enableCollision = !!i503[12]
  i502.enabled = !!i503[13]
  return i502
}

Deserializers["GameController"] = function (request, data, root) {
  var i504 = root || request.c( 'GameController' )
  var i505 = data
  i504.DropCD = i505[0]
  i504.OnAddMonster = request.d('System.Action', i505[1], i504.OnAddMonster)
  request.r(i505[2], i505[3], 0, i504, 'area')
  request.r(i505[4], i505[5], 0, i504, 'player')
  request.r(i505[6], i505[7], 0, i504, 'areaTut')
  request.r(i505[8], i505[9], 0, i504, 'tut')
  request.r(i505[10], i505[11], 0, i504, 'tryTut')
  i504.numMonster = i505[12]
  var i507 = i505[13]
  var i506 = new (System.Collections.Generic.List$1(Bridge.ns('Monster')))
  for(var i = 0; i < i507.length; i += 1) {
    i506.add(request.d('Monster', i507[i + 0]));
  }
  i504.monsters = i506
  i504.currentMonster = request.d('Monster', i505[14], i504.currentMonster)
  request.r(i505[15], i505[16], 0, i504, 'world')
  request.r(i505[17], i505[18], 0, i504, 'clickSound')
  return i504
}

Deserializers["System.Action"] = function (request, data, root) {
  var i508 = root || request.c( 'System.Action' )
  var i509 = data
  return i508
}

Deserializers["Monster"] = function (request, data, root) {
  var i512 = root || request.c( 'Monster' )
  var i513 = data
  request.r(i513[0], i513[1], 0, i512, 'Button')
  request.r(i513[2], i513[3], 0, i512, 'Selected')
  request.r(i513[4], i513[5], 0, i512, 'Prefab')
  request.r(i513[6], i513[7], 0, i512, 'Cooldown')
  return i512
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i514 = root || request.c( 'LayoutController' )
  var i515 = data
  request.r(i515[0], i515[1], 0, i514, 'main')
  request.r(i515[2], i515[3], 0, i514, 'button')
  return i514
}

Deserializers["LunaController"] = function (request, data, root) {
  var i516 = root || request.c( 'LunaController' )
  var i517 = data
  request.r(i517[0], i517[1], 0, i516, 'BGTexture')
  i516.UseTime = !!i517[2]
  i516.TimePlay = i517[3]
  i516.UseCountPlay = !!i517[4]
  i516.MaxCountPlay = i517[5]
  request.r(i517[6], i517[7], 0, i516, 'BGImage')
  var i519 = i517[8]
  var i518 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i519.length; i += 2) {
  request.r(i519[i + 0], i519[i + 1], 1, i518, '')
  }
  i516.CTA = i518
  request.r(i517[9], i517[10], 0, i516, 'endCard')
  i516.count = i517[11]
  return i516
}

Deserializers["AudioController"] = function (request, data, root) {
  var i522 = root || request.c( 'AudioController' )
  var i523 = data
  request.r(i523[0], i523[1], 0, i522, 'BGM')
  request.r(i523[2], i523[3], 0, i522, 'musicSource')
  request.r(i523[4], i523[5], 0, i522, 'pool')
  return i522
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i524 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i525 = data
  request.r(i525[0], i525[1], 0, i524, 'clip')
  request.r(i525[2], i525[3], 0, i524, 'outputAudioMixerGroup')
  i524.playOnAwake = !!i525[4]
  i524.loop = !!i525[5]
  i524.time = i525[6]
  i524.volume = i525[7]
  i524.pitch = i525[8]
  i524.enabled = !!i525[9]
  return i524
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

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i616 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i617 = data
  i616.useSafeMode = !!i617[0]
  i616.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i617[1], i616.safeModeOptions)
  i616.timeScale = i617[2]
  i616.unscaledTimeScale = i617[3]
  i616.useSmoothDeltaTime = !!i617[4]
  i616.maxSmoothUnscaledTime = i617[5]
  i616.rewindCallbackMode = i617[6]
  i616.showUnityEditorReport = !!i617[7]
  i616.logBehaviour = i617[8]
  i616.drawGizmos = !!i617[9]
  i616.defaultRecyclable = !!i617[10]
  i616.defaultAutoPlay = i617[11]
  i616.defaultUpdateType = i617[12]
  i616.defaultTimeScaleIndependent = !!i617[13]
  i616.defaultEaseType = i617[14]
  i616.defaultEaseOvershootOrAmplitude = i617[15]
  i616.defaultEasePeriod = i617[16]
  i616.defaultAutoKill = !!i617[17]
  i616.defaultLoopType = i617[18]
  i616.debugMode = !!i617[19]
  i616.debugStoreTargetId = !!i617[20]
  i616.showPreviewPanel = !!i617[21]
  i616.storeSettingsLocation = i617[22]
  i616.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i617[23], i616.modules)
  i616.createASMDEF = !!i617[24]
  i616.showPlayingTweens = !!i617[25]
  i616.showPausedTweens = !!i617[26]
  return i616
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i618 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i619 = data
  i618.logBehaviour = i619[0]
  i618.nestedTweenFailureBehaviour = i619[1]
  return i618
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i620 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i621 = data
  i620.showPanel = !!i621[0]
  i620.audioEnabled = !!i621[1]
  i620.physicsEnabled = !!i621[2]
  i620.physics2DEnabled = !!i621[3]
  i620.spriteEnabled = !!i621[4]
  i620.uiEnabled = !!i621[5]
  i620.textMeshProEnabled = !!i621[6]
  i620.tk2DEnabled = !!i621[7]
  i620.deAudioEnabled = !!i621[8]
  i620.deUnityExtendedEnabled = !!i621[9]
  i620.epoOutlineEnabled = !!i621[10]
  return i620
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i622 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i623 = data
  var i625 = i623[0]
  var i624 = []
  for(var i = 0; i < i625.length; i += 1) {
    i624.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i625[i + 0]) );
  }
  i622.files = i624
  i622.componentToPrefabIds = i623[1]
  return i622
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i628 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i629 = data
  i628.path = i629[0]
  request.r(i629[1], i629[2], 0, i628, 'unityObject')
  return i628
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i630 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i631 = data
  var i633 = i631[0]
  var i632 = []
  for(var i = 0; i < i633.length; i += 1) {
    i632.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i633[i + 0]) );
  }
  i630.scriptsExecutionOrder = i632
  var i635 = i631[1]
  var i634 = []
  for(var i = 0; i < i635.length; i += 1) {
    i634.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i635[i + 0]) );
  }
  i630.sortingLayers = i634
  var i637 = i631[2]
  var i636 = []
  for(var i = 0; i < i637.length; i += 1) {
    i636.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i637[i + 0]) );
  }
  i630.cullingLayers = i636
  i630.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i631[3], i630.timeSettings)
  i630.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i631[4], i630.physicsSettings)
  i630.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i631[5], i630.physics2DSettings)
  i630.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i631[6], i630.qualitySettings)
  i630.enableRealtimeShadows = !!i631[7]
  i630.enableAutoInstancing = !!i631[8]
  i630.enableStaticBatching = !!i631[9]
  i630.enableDynamicBatching = !!i631[10]
  i630.usePreservativeDynamicBatching = !!i631[11]
  i630.lightmapEncodingQuality = i631[12]
  i630.desiredColorSpace = i631[13]
  var i639 = i631[14]
  var i638 = []
  for(var i = 0; i < i639.length; i += 1) {
    i638.push( i639[i + 0] );
  }
  i630.allTags = i638
  return i630
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i642 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i643 = data
  i642.name = i643[0]
  i642.value = i643[1]
  return i642
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i646 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i647 = data
  i646.id = i647[0]
  i646.name = i647[1]
  i646.value = i647[2]
  return i646
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i650 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i651 = data
  i650.id = i651[0]
  i650.name = i651[1]
  return i650
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i652 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i653 = data
  i652.fixedDeltaTime = i653[0]
  i652.maximumDeltaTime = i653[1]
  i652.timeScale = i653[2]
  i652.maximumParticleTimestep = i653[3]
  return i652
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i654 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i655 = data
  i654.gravity = new pc.Vec3( i655[0], i655[1], i655[2] )
  i654.defaultSolverIterations = i655[3]
  i654.bounceThreshold = i655[4]
  i654.autoSyncTransforms = !!i655[5]
  i654.autoSimulation = !!i655[6]
  var i657 = i655[7]
  var i656 = []
  for(var i = 0; i < i657.length; i += 1) {
    i656.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i657[i + 0]) );
  }
  i654.collisionMatrix = i656
  return i654
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i660 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i661 = data
  i660.enabled = !!i661[0]
  i660.layerId = i661[1]
  i660.otherLayerId = i661[2]
  return i660
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i662 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i663 = data
  request.r(i663[0], i663[1], 0, i662, 'material')
  i662.gravity = new pc.Vec2( i663[2], i663[3] )
  i662.positionIterations = i663[4]
  i662.velocityIterations = i663[5]
  i662.velocityThreshold = i663[6]
  i662.maxLinearCorrection = i663[7]
  i662.maxAngularCorrection = i663[8]
  i662.maxTranslationSpeed = i663[9]
  i662.maxRotationSpeed = i663[10]
  i662.baumgarteScale = i663[11]
  i662.baumgarteTOIScale = i663[12]
  i662.timeToSleep = i663[13]
  i662.linearSleepTolerance = i663[14]
  i662.angularSleepTolerance = i663[15]
  i662.defaultContactOffset = i663[16]
  i662.autoSimulation = !!i663[17]
  i662.queriesHitTriggers = !!i663[18]
  i662.queriesStartInColliders = !!i663[19]
  i662.callbacksOnDisable = !!i663[20]
  i662.reuseCollisionCallbacks = !!i663[21]
  i662.autoSyncTransforms = !!i663[22]
  var i665 = i663[23]
  var i664 = []
  for(var i = 0; i < i665.length; i += 1) {
    i664.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i665[i + 0]) );
  }
  i662.collisionMatrix = i664
  return i662
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i668 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i669 = data
  i668.enabled = !!i669[0]
  i668.layerId = i669[1]
  i668.otherLayerId = i669[2]
  return i668
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i670 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i671 = data
  var i673 = i671[0]
  var i672 = []
  for(var i = 0; i < i673.length; i += 1) {
    i672.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i673[i + 0]) );
  }
  i670.qualityLevels = i672
  var i675 = i671[1]
  var i674 = []
  for(var i = 0; i < i675.length; i += 1) {
    i674.push( i675[i + 0] );
  }
  i670.names = i674
  i670.shadows = i671[2]
  i670.anisotropicFiltering = i671[3]
  i670.antiAliasing = i671[4]
  i670.lodBias = i671[5]
  i670.shadowCascades = i671[6]
  i670.shadowDistance = i671[7]
  i670.shadowmaskMode = i671[8]
  i670.shadowProjection = i671[9]
  i670.shadowResolution = i671[10]
  i670.softParticles = !!i671[11]
  i670.softVegetation = !!i671[12]
  i670.activeColorSpace = i671[13]
  i670.desiredColorSpace = i671[14]
  i670.masterTextureLimit = i671[15]
  i670.maxQueuedFrames = i671[16]
  i670.particleRaycastBudget = i671[17]
  i670.pixelLightCount = i671[18]
  i670.realtimeReflectionProbes = !!i671[19]
  i670.shadowCascade2Split = i671[20]
  i670.shadowCascade4Split = new pc.Vec3( i671[21], i671[22], i671[23] )
  i670.streamingMipmapsActive = !!i671[24]
  i670.vSyncCount = i671[25]
  i670.asyncUploadBufferSize = i671[26]
  i670.asyncUploadTimeSlice = i671[27]
  i670.billboardsFaceCameraPosition = !!i671[28]
  i670.shadowNearPlaneOffset = i671[29]
  i670.streamingMipmapsMemoryBudget = i671[30]
  i670.maximumLODLevel = i671[31]
  i670.streamingMipmapsAddAllCameras = !!i671[32]
  i670.streamingMipmapsMaxLevelReduction = i671[33]
  i670.streamingMipmapsRenderersPerFrame = i671[34]
  i670.resolutionScalingFixedDPIFactor = i671[35]
  i670.streamingMipmapsMaxFileIORequests = i671[36]
  i670.currentQualityLevel = i671[37]
  return i670
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i678 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i679 = data
  request.r(i679[0], i679[1], 0, i678, 'm_ObjectArgument')
  i678.m_ObjectArgumentAssemblyTypeName = i679[2]
  i678.m_IntArgument = i679[3]
  i678.m_FloatArgument = i679[4]
  i678.m_StringArgument = i679[5]
  i678.m_BoolArgument = !!i679[6]
  return i678
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer":{"color":0,"sprite":4,"flipX":6,"flipY":7,"drawMode":8,"size":9,"tileMode":11,"adaptiveModeThreshold":12,"maskInteraction":13,"spriteSortPoint":14,"enabled":15,"sharedMaterial":16,"sharedMaterials":18,"receiveShadows":19,"shadowCastingMode":20,"sortingLayerID":21,"sortingOrder":22,"lightmapIndex":23,"lightmapSceneIndex":24,"lightmapScaleOffset":25,"lightProbeUsage":29,"reflectionProbeUsage":30},"Luna.Unity.DTO.UnityEngine.Components.CircleCollider2D":{"radius":0,"enabled":1,"isTrigger":2,"usedByEffector":3,"density":4,"offset":5,"material":7},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.SortingGroup":{"sortingLayerIndex":0,"sortingOrder":1,"sortingLayerName":2,"enabled":3},"Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D":{"bodyType":0,"material":1,"simulated":3,"useAutoMass":4,"mass":5,"drag":6,"angularDrag":7,"gravityScale":8,"collisionDetectionMode":9,"sleepMode":10,"constraints":11},"Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D":{"usedByComposite":0,"autoTiling":1,"size":2,"edgeRadius":4,"enabled":5,"isTrigger":6,"usedByEffector":7,"density":8,"offset":9,"material":11},"Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D":{"useLimits":0,"limits":1,"useMotor":2,"motor":3,"anchor":4,"connectedAnchor":6,"autoConfigureConnectedAnchor":8,"connectedBody":9,"breakForce":11,"breakTorque":12,"enableCollision":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.TargetJoint2D":{"autoConfigureTarget":0,"target":1,"anchor":3,"maxForce":5,"dampingRatio":6,"frequency":7,"connectedBody":8,"breakForce":10,"breakTorque":11,"enableCollision":12,"enabled":13},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"47":[48],"49":[48],"50":[48],"51":[48],"52":[48],"53":[48],"54":[55],"56":[18],"57":[58],"59":[58],"60":[58],"61":[58],"62":[58],"63":[58],"64":[12],"65":[12],"66":[12],"67":[12],"68":[12],"69":[12],"11":[12],"70":[12],"71":[12],"40":[12],"72":[12],"73":[12],"74":[12],"75":[18],"76":[77],"78":[79],"80":[79],"24":[23],"81":[2],"82":[18],"83":[84],"85":[23],"86":[27,23],"87":[77],"88":[27,23],"89":[23],"90":[23],"91":[77,23],"92":[23,27],"93":[94],"95":[94],"96":[94],"97":[23],"98":[23],"26":[24],"32":[27,23],"30":[23],"25":[24],"99":[23],"100":[23],"101":[23],"102":[23],"103":[23],"104":[23],"105":[23],"106":[23],"107":[23],"28":[27,23],"108":[23],"109":[23],"110":[23],"111":[23],"33":[27,23],"112":[23],"113":[21],"114":[21],"22":[21],"115":[21],"116":[18],"117":[18]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Transform","UnityEngine.SpriteRenderer","UnityEngine.Sprite","UnityEngine.Material","UnityEngine.CircleCollider2D","UnityEngine.MonoBehaviour","BulletController","UnityEngine.AudioClip","UnityEngine.Rendering.SortingGroup","MonsterController","UnityEngine.HingeJoint2D","UnityEngine.Rigidbody2D","BalanceController","MonsterMovement","MonsterAttack","UnityEngine.BoxCollider2D","CoatSway","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.RawImage","UnityEngine.Texture2D","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.Button","UnityEngine.UI.Image","UnityEngine.UI.Text","UnityEngine.Font","DG.Tweening.DOTweenAnimation","DropCooldown","TryTutorial","PlayerController","UnityEngine.GameObject","UnityEngine.TargetJoint2D","GameController","LayoutController","LunaController","AudioController","UnityEngine.AudioSource","DG.Tweening.Core.DOTweenSettings","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.Mask","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.ScrollRect","UnityEngine.UI.Scrollbar","UnityEngine.UI.Slider","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.78f1";

Deserializers.productName = "SSP_Luna-SSP_V03";

Deserializers.lunaInitializationTime = "12/29/2026 04:33:42";

Deserializers.lunaDaysRunning = "0.1";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_TamNTM_CPSG_V06_NgocBTU";

Deserializers.lunaAppID = "42741";

Deserializers.projectId = "ff24b2211bd970c4d920bad068d2912a";

Deserializers.packagesInfo = "com.unity.timeline: 1.8.12\ncom.unity.ugui: 2.0.0";

Deserializers.externalJsLibraries = "";

Deserializers.androidLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.androidLink?window.$environment.packageConfig.androidLink:'Empty';

Deserializers.iosLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.iosLink?window.$environment.packageConfig.iosLink:'Empty';

Deserializers.base64Enabled = "True";

Deserializers.minifyEnabled = "True";

Deserializers.isForceUncompressed = "False";

Deserializers.isAntiAliasingEnabled = "False";

Deserializers.isRuntimeAnalysisEnabledForCode = "False";

Deserializers.runtimeAnalysisExcludedClassesCount = "1831";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4119";

Deserializers.runtimeAnalysisExcludedModules = "physics3d, particle-system, mecanim-wasm";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "False";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "StandaloneWindows64";

Deserializers.applicationIdentifier = "com.DefaultCompany.2D-Project";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 24;

Deserializers.linearColorSpace = true;

Deserializers.buildID = "60cebdee-c88e-480d-81c5-47b38252d695";

Deserializers.runtimeInitializeOnLoadInfos = [[["Unity","PerformanceTesting","PerformanceTest","ResetStaticsOnLoad"],["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","Timeline","AnimatorBindingCache","ResetStaticsOnLoad"],["UnityEngine","Timeline","TrackAsset","ResetStaticsOnLoad"],["UnityEngine","Timeline","AnimationPreviewUtilities","ResetStaticsOnLoad"],["Unity","PerformanceTesting","Data","RunSettings","ResetStaticsOnLoad"],["Unity","PerformanceTesting","PlayerCallbacks","ResetStaticsOnLoad"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

