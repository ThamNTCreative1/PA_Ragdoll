var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i5390 = root || request.c( 'UnityEngine.JointSpring' )
  var i5391 = data
  i5390.spring = i5391[0]
  i5390.damper = i5391[1]
  i5390.targetPosition = i5391[2]
  return i5390
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i5392 = root || request.c( 'UnityEngine.JointMotor' )
  var i5393 = data
  i5392.m_TargetVelocity = i5393[0]
  i5392.m_Force = i5393[1]
  i5392.m_FreeSpin = i5393[2]
  return i5392
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i5394 = root || request.c( 'UnityEngine.JointLimits' )
  var i5395 = data
  i5394.m_Min = i5395[0]
  i5394.m_Max = i5395[1]
  i5394.m_Bounciness = i5395[2]
  i5394.m_BounceMinVelocity = i5395[3]
  i5394.m_ContactDistance = i5395[4]
  i5394.minBounce = i5395[5]
  i5394.maxBounce = i5395[6]
  return i5394
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i5396 = root || request.c( 'UnityEngine.JointDrive' )
  var i5397 = data
  i5396.m_PositionSpring = i5397[0]
  i5396.m_PositionDamper = i5397[1]
  i5396.m_MaximumForce = i5397[2]
  i5396.m_UseAcceleration = i5397[3]
  return i5396
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i5398 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i5399 = data
  i5398.m_Spring = i5399[0]
  i5398.m_Damper = i5399[1]
  return i5398
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i5400 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i5401 = data
  i5400.m_Limit = i5401[0]
  i5400.m_Bounciness = i5401[1]
  i5400.m_ContactDistance = i5401[2]
  return i5400
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i5402 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i5403 = data
  i5402.m_ExtremumSlip = i5403[0]
  i5402.m_ExtremumValue = i5403[1]
  i5402.m_AsymptoteSlip = i5403[2]
  i5402.m_AsymptoteValue = i5403[3]
  i5402.m_Stiffness = i5403[4]
  return i5402
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i5404 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i5405 = data
  i5404.m_LowerAngle = i5405[0]
  i5404.m_UpperAngle = i5405[1]
  return i5404
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i5406 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i5407 = data
  i5406.m_MotorSpeed = i5407[0]
  i5406.m_MaximumMotorTorque = i5407[1]
  return i5406
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i5408 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i5409 = data
  i5408.m_DampingRatio = i5409[0]
  i5408.m_Frequency = i5409[1]
  i5408.m_Angle = i5409[2]
  return i5408
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i5410 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i5411 = data
  i5410.m_LowerTranslation = i5411[0]
  i5410.m_UpperTranslation = i5411[1]
  return i5410
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i5412 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i5413 = data
  i5412.position = new pc.Vec3( i5413[0], i5413[1], i5413[2] )
  i5412.scale = new pc.Vec3( i5413[3], i5413[4], i5413[5] )
  i5412.rotation = new pc.Quat(i5413[6], i5413[7], i5413[8], i5413[9])
  return i5412
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i5414 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i5415 = data
  i5414.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i5415[0], i5414.main)
  i5414.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i5415[1], i5414.colorBySpeed)
  i5414.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i5415[2], i5414.colorOverLifetime)
  i5414.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i5415[3], i5414.emission)
  i5414.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i5415[4], i5414.rotationBySpeed)
  i5414.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i5415[5], i5414.rotationOverLifetime)
  i5414.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i5415[6], i5414.shape)
  i5414.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i5415[7], i5414.sizeBySpeed)
  i5414.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i5415[8], i5414.sizeOverLifetime)
  i5414.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i5415[9], i5414.textureSheetAnimation)
  i5414.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i5415[10], i5414.velocityOverLifetime)
  i5414.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i5415[11], i5414.noise)
  i5414.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i5415[12], i5414.inheritVelocity)
  i5414.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i5415[13], i5414.forceOverLifetime)
  i5414.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i5415[14], i5414.limitVelocityOverLifetime)
  i5414.useAutoRandomSeed = !!i5415[15]
  i5414.randomSeed = i5415[16]
  return i5414
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i5416 = root || new pc.ParticleSystemMain()
  var i5417 = data
  i5416.duration = i5417[0]
  i5416.loop = !!i5417[1]
  i5416.prewarm = !!i5417[2]
  i5416.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5417[3], i5416.startDelay)
  i5416.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5417[4], i5416.startLifetime)
  i5416.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5417[5], i5416.startSpeed)
  i5416.startSize3D = !!i5417[6]
  i5416.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5417[7], i5416.startSizeX)
  i5416.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5417[8], i5416.startSizeY)
  i5416.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5417[9], i5416.startSizeZ)
  i5416.startRotation3D = !!i5417[10]
  i5416.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5417[11], i5416.startRotationX)
  i5416.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5417[12], i5416.startRotationY)
  i5416.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5417[13], i5416.startRotationZ)
  i5416.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i5417[14], i5416.startColor)
  i5416.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5417[15], i5416.gravityModifier)
  i5416.simulationSpace = i5417[16]
  request.r(i5417[17], i5417[18], 0, i5416, 'customSimulationSpace')
  i5416.simulationSpeed = i5417[19]
  i5416.useUnscaledTime = !!i5417[20]
  i5416.scalingMode = i5417[21]
  i5416.playOnAwake = !!i5417[22]
  i5416.maxParticles = i5417[23]
  i5416.emitterVelocityMode = i5417[24]
  i5416.stopAction = i5417[25]
  return i5416
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i5418 = root || new pc.MinMaxCurve()
  var i5419 = data
  i5418.mode = i5419[0]
  i5418.curveMin = new pc.AnimationCurve( { keys_flow: i5419[1] } )
  i5418.curveMax = new pc.AnimationCurve( { keys_flow: i5419[2] } )
  i5418.curveMultiplier = i5419[3]
  i5418.constantMin = i5419[4]
  i5418.constantMax = i5419[5]
  return i5418
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i5420 = root || new pc.MinMaxGradient()
  var i5421 = data
  i5420.mode = i5421[0]
  i5420.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i5421[1], i5420.gradientMin)
  i5420.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i5421[2], i5420.gradientMax)
  i5420.colorMin = new pc.Color(i5421[3], i5421[4], i5421[5], i5421[6])
  i5420.colorMax = new pc.Color(i5421[7], i5421[8], i5421[9], i5421[10])
  return i5420
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i5422 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i5423 = data
  i5422.mode = i5423[0]
  var i5425 = i5423[1]
  var i5424 = []
  for(var i = 0; i < i5425.length; i += 1) {
    i5424.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i5425[i + 0]) );
  }
  i5422.colorKeys = i5424
  var i5427 = i5423[2]
  var i5426 = []
  for(var i = 0; i < i5427.length; i += 1) {
    i5426.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i5427[i + 0]) );
  }
  i5422.alphaKeys = i5426
  return i5422
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i5428 = root || new pc.ParticleSystemColorBySpeed()
  var i5429 = data
  i5428.enabled = !!i5429[0]
  i5428.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i5429[1], i5428.color)
  i5428.range = new pc.Vec2( i5429[2], i5429[3] )
  return i5428
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i5432 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i5433 = data
  i5432.color = new pc.Color(i5433[0], i5433[1], i5433[2], i5433[3])
  i5432.time = i5433[4]
  return i5432
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i5436 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i5437 = data
  i5436.alpha = i5437[0]
  i5436.time = i5437[1]
  return i5436
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i5438 = root || new pc.ParticleSystemColorOverLifetime()
  var i5439 = data
  i5438.enabled = !!i5439[0]
  i5438.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i5439[1], i5438.color)
  return i5438
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i5440 = root || new pc.ParticleSystemEmitter()
  var i5441 = data
  i5440.enabled = !!i5441[0]
  i5440.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5441[1], i5440.rateOverTime)
  i5440.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5441[2], i5440.rateOverDistance)
  var i5443 = i5441[3]
  var i5442 = []
  for(var i = 0; i < i5443.length; i += 1) {
    i5442.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i5443[i + 0]) );
  }
  i5440.bursts = i5442
  return i5440
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i5446 = root || new pc.ParticleSystemBurst()
  var i5447 = data
  i5446.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5447[0], i5446.count)
  i5446.cycleCount = i5447[1]
  i5446.minCount = i5447[2]
  i5446.maxCount = i5447[3]
  i5446.repeatInterval = i5447[4]
  i5446.time = i5447[5]
  return i5446
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i5448 = root || new pc.ParticleSystemRotationBySpeed()
  var i5449 = data
  i5448.enabled = !!i5449[0]
  i5448.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5449[1], i5448.x)
  i5448.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5449[2], i5448.y)
  i5448.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5449[3], i5448.z)
  i5448.separateAxes = !!i5449[4]
  i5448.range = new pc.Vec2( i5449[5], i5449[6] )
  return i5448
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i5450 = root || new pc.ParticleSystemRotationOverLifetime()
  var i5451 = data
  i5450.enabled = !!i5451[0]
  i5450.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5451[1], i5450.x)
  i5450.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5451[2], i5450.y)
  i5450.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5451[3], i5450.z)
  i5450.separateAxes = !!i5451[4]
  return i5450
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i5452 = root || new pc.ParticleSystemShape()
  var i5453 = data
  i5452.enabled = !!i5453[0]
  i5452.shapeType = i5453[1]
  i5452.randomDirectionAmount = i5453[2]
  i5452.sphericalDirectionAmount = i5453[3]
  i5452.randomPositionAmount = i5453[4]
  i5452.alignToDirection = !!i5453[5]
  i5452.radius = i5453[6]
  i5452.radiusMode = i5453[7]
  i5452.radiusSpread = i5453[8]
  i5452.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5453[9], i5452.radiusSpeed)
  i5452.radiusThickness = i5453[10]
  i5452.angle = i5453[11]
  i5452.length = i5453[12]
  i5452.boxThickness = new pc.Vec3( i5453[13], i5453[14], i5453[15] )
  i5452.meshShapeType = i5453[16]
  request.r(i5453[17], i5453[18], 0, i5452, 'mesh')
  request.r(i5453[19], i5453[20], 0, i5452, 'meshRenderer')
  request.r(i5453[21], i5453[22], 0, i5452, 'skinnedMeshRenderer')
  i5452.useMeshMaterialIndex = !!i5453[23]
  i5452.meshMaterialIndex = i5453[24]
  i5452.useMeshColors = !!i5453[25]
  i5452.normalOffset = i5453[26]
  i5452.arc = i5453[27]
  i5452.arcMode = i5453[28]
  i5452.arcSpread = i5453[29]
  i5452.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5453[30], i5452.arcSpeed)
  i5452.donutRadius = i5453[31]
  i5452.position = new pc.Vec3( i5453[32], i5453[33], i5453[34] )
  i5452.rotation = new pc.Vec3( i5453[35], i5453[36], i5453[37] )
  i5452.scale = new pc.Vec3( i5453[38], i5453[39], i5453[40] )
  return i5452
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i5454 = root || new pc.ParticleSystemSizeBySpeed()
  var i5455 = data
  i5454.enabled = !!i5455[0]
  i5454.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5455[1], i5454.x)
  i5454.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5455[2], i5454.y)
  i5454.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5455[3], i5454.z)
  i5454.separateAxes = !!i5455[4]
  i5454.range = new pc.Vec2( i5455[5], i5455[6] )
  return i5454
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i5456 = root || new pc.ParticleSystemSizeOverLifetime()
  var i5457 = data
  i5456.enabled = !!i5457[0]
  i5456.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5457[1], i5456.x)
  i5456.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5457[2], i5456.y)
  i5456.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5457[3], i5456.z)
  i5456.separateAxes = !!i5457[4]
  return i5456
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i5458 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i5459 = data
  i5458.enabled = !!i5459[0]
  i5458.mode = i5459[1]
  i5458.animation = i5459[2]
  i5458.numTilesX = i5459[3]
  i5458.numTilesY = i5459[4]
  i5458.useRandomRow = !!i5459[5]
  i5458.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5459[6], i5458.frameOverTime)
  i5458.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5459[7], i5458.startFrame)
  i5458.cycleCount = i5459[8]
  i5458.rowIndex = i5459[9]
  i5458.flipU = i5459[10]
  i5458.flipV = i5459[11]
  i5458.spriteCount = i5459[12]
  var i5461 = i5459[13]
  var i5460 = []
  for(var i = 0; i < i5461.length; i += 2) {
  request.r(i5461[i + 0], i5461[i + 1], 2, i5460, '')
  }
  i5458.sprites = i5460
  return i5458
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i5464 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i5465 = data
  i5464.enabled = !!i5465[0]
  i5464.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5465[1], i5464.x)
  i5464.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5465[2], i5464.y)
  i5464.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5465[3], i5464.z)
  i5464.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5465[4], i5464.radial)
  i5464.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5465[5], i5464.speedModifier)
  i5464.space = i5465[6]
  i5464.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5465[7], i5464.orbitalX)
  i5464.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5465[8], i5464.orbitalY)
  i5464.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5465[9], i5464.orbitalZ)
  i5464.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5465[10], i5464.orbitalOffsetX)
  i5464.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5465[11], i5464.orbitalOffsetY)
  i5464.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5465[12], i5464.orbitalOffsetZ)
  return i5464
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i5466 = root || new pc.ParticleSystemNoise()
  var i5467 = data
  i5466.enabled = !!i5467[0]
  i5466.separateAxes = !!i5467[1]
  i5466.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5467[2], i5466.strengthX)
  i5466.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5467[3], i5466.strengthY)
  i5466.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5467[4], i5466.strengthZ)
  i5466.frequency = i5467[5]
  i5466.damping = !!i5467[6]
  i5466.octaveCount = i5467[7]
  i5466.octaveMultiplier = i5467[8]
  i5466.octaveScale = i5467[9]
  i5466.quality = i5467[10]
  i5466.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5467[11], i5466.scrollSpeed)
  i5466.scrollSpeedMultiplier = i5467[12]
  i5466.remapEnabled = !!i5467[13]
  i5466.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5467[14], i5466.remapX)
  i5466.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5467[15], i5466.remapY)
  i5466.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5467[16], i5466.remapZ)
  i5466.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5467[17], i5466.positionAmount)
  i5466.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5467[18], i5466.rotationAmount)
  i5466.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5467[19], i5466.sizeAmount)
  return i5466
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i5468 = root || new pc.ParticleSystemInheritVelocity()
  var i5469 = data
  i5468.enabled = !!i5469[0]
  i5468.mode = i5469[1]
  i5468.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5469[2], i5468.curve)
  return i5468
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i5470 = root || new pc.ParticleSystemForceOverLifetime()
  var i5471 = data
  i5470.enabled = !!i5471[0]
  i5470.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5471[1], i5470.x)
  i5470.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5471[2], i5470.y)
  i5470.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5471[3], i5470.z)
  i5470.space = i5471[4]
  i5470.randomized = !!i5471[5]
  return i5470
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i5472 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i5473 = data
  i5472.enabled = !!i5473[0]
  i5472.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5473[1], i5472.limit)
  i5472.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5473[2], i5472.limitX)
  i5472.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5473[3], i5472.limitY)
  i5472.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5473[4], i5472.limitZ)
  i5472.dampen = i5473[5]
  i5472.separateAxes = !!i5473[6]
  i5472.space = i5473[7]
  i5472.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5473[8], i5472.drag)
  i5472.multiplyDragByParticleSize = !!i5473[9]
  i5472.multiplyDragByParticleVelocity = !!i5473[10]
  return i5472
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i5474 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i5475 = data
  request.r(i5475[0], i5475[1], 0, i5474, 'mesh')
  i5474.meshCount = i5475[2]
  i5474.activeVertexStreamsCount = i5475[3]
  i5474.alignment = i5475[4]
  i5474.renderMode = i5475[5]
  i5474.sortMode = i5475[6]
  i5474.lengthScale = i5475[7]
  i5474.velocityScale = i5475[8]
  i5474.cameraVelocityScale = i5475[9]
  i5474.normalDirection = i5475[10]
  i5474.sortingFudge = i5475[11]
  i5474.minParticleSize = i5475[12]
  i5474.maxParticleSize = i5475[13]
  i5474.pivot = new pc.Vec3( i5475[14], i5475[15], i5475[16] )
  request.r(i5475[17], i5475[18], 0, i5474, 'trailMaterial')
  i5474.applyActiveColorSpace = !!i5475[19]
  i5474.enabled = !!i5475[20]
  request.r(i5475[21], i5475[22], 0, i5474, 'sharedMaterial')
  var i5477 = i5475[23]
  var i5476 = []
  for(var i = 0; i < i5477.length; i += 2) {
  request.r(i5477[i + 0], i5477[i + 1], 2, i5476, '')
  }
  i5474.sharedMaterials = i5476
  i5474.receiveShadows = !!i5475[24]
  i5474.shadowCastingMode = i5475[25]
  i5474.sortingLayerID = i5475[26]
  i5474.sortingOrder = i5475[27]
  i5474.lightmapIndex = i5475[28]
  i5474.lightmapSceneIndex = i5475[29]
  i5474.lightmapScaleOffset = new pc.Vec4( i5475[30], i5475[31], i5475[32], i5475[33] )
  i5474.lightProbeUsage = i5475[34]
  i5474.reflectionProbeUsage = i5475[35]
  return i5474
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i5480 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i5481 = data
  i5480.name = i5481[0]
  i5480.tagId = i5481[1]
  i5480.enabled = !!i5481[2]
  i5480.isStatic = !!i5481[3]
  i5480.layer = i5481[4]
  return i5480
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i5482 = root || new pc.UnityMaterial()
  var i5483 = data
  i5482.name = i5483[0]
  request.r(i5483[1], i5483[2], 0, i5482, 'shader')
  i5482.renderQueue = i5483[3]
  i5482.enableInstancing = !!i5483[4]
  var i5485 = i5483[5]
  var i5484 = []
  for(var i = 0; i < i5485.length; i += 1) {
    i5484.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i5485[i + 0]) );
  }
  i5482.floatParameters = i5484
  var i5487 = i5483[6]
  var i5486 = []
  for(var i = 0; i < i5487.length; i += 1) {
    i5486.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i5487[i + 0]) );
  }
  i5482.colorParameters = i5486
  var i5489 = i5483[7]
  var i5488 = []
  for(var i = 0; i < i5489.length; i += 1) {
    i5488.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i5489[i + 0]) );
  }
  i5482.vectorParameters = i5488
  var i5491 = i5483[8]
  var i5490 = []
  for(var i = 0; i < i5491.length; i += 1) {
    i5490.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i5491[i + 0]) );
  }
  i5482.textureParameters = i5490
  var i5493 = i5483[9]
  var i5492 = []
  for(var i = 0; i < i5493.length; i += 1) {
    i5492.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i5493[i + 0]) );
  }
  i5482.materialFlags = i5492
  return i5482
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i5496 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i5497 = data
  i5496.name = i5497[0]
  i5496.value = i5497[1]
  return i5496
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i5500 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i5501 = data
  i5500.name = i5501[0]
  i5500.value = new pc.Color(i5501[1], i5501[2], i5501[3], i5501[4])
  return i5500
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i5504 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i5505 = data
  i5504.name = i5505[0]
  i5504.value = new pc.Vec4( i5505[1], i5505[2], i5505[3], i5505[4] )
  return i5504
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i5508 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i5509 = data
  i5508.name = i5509[0]
  request.r(i5509[1], i5509[2], 0, i5508, 'value')
  return i5508
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i5512 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i5513 = data
  i5512.name = i5513[0]
  i5512.enabled = !!i5513[1]
  return i5512
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i5514 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i5515 = data
  i5514.name = i5515[0]
  i5514.width = i5515[1]
  i5514.height = i5515[2]
  i5514.mipmapCount = i5515[3]
  i5514.anisoLevel = i5515[4]
  i5514.filterMode = i5515[5]
  i5514.hdr = !!i5515[6]
  i5514.format = i5515[7]
  i5514.wrapMode = i5515[8]
  i5514.alphaIsTransparency = !!i5515[9]
  i5514.alphaSource = i5515[10]
  i5514.graphicsFormat = i5515[11]
  i5514.sRGBTexture = !!i5515[12]
  i5514.desiredColorSpace = i5515[13]
  i5514.wrapU = i5515[14]
  i5514.wrapV = i5515[15]
  return i5514
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SortingGroup"] = function (request, data, root) {
  var i5516 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SortingGroup' )
  var i5517 = data
  i5516.sortingLayerIndex = i5517[0]
  i5516.sortingOrder = i5517[1]
  i5516.sortingLayerName = i5517[2]
  i5516.enabled = !!i5517[3]
  return i5516
}

Deserializers["Sandbox.Ragdoll.Ragdoll"] = function (request, data, root) {
  var i5518 = root || request.c( 'Sandbox.Ragdoll.Ragdoll' )
  var i5519 = data
  request.r(i5519[0], i5519[1], 0, i5518, 'Config')
  return i5518
}

Deserializers["Sandbox.Character.CharacterIdentity"] = function (request, data, root) {
  var i5520 = root || request.c( 'Sandbox.Character.CharacterIdentity' )
  var i5521 = data
  i5520.Faction = i5521[0]
  i5520.VariantId = i5521[1]
  i5520.analyticsId = i5521[2]
  return i5520
}

Deserializers["Sandbox.Character.CharacterHandle"] = function (request, data, root) {
  var i5522 = root || request.c( 'Sandbox.Character.CharacterHandle' )
  var i5523 = data
  return i5522
}

Deserializers["Sandbox.Character.CharacterImpactSensor"] = function (request, data, root) {
  var i5524 = root || request.c( 'Sandbox.Character.CharacterImpactSensor' )
  var i5525 = data
  request.r(i5525[0], i5525[1], 0, i5524, 'config')
  return i5524
}

Deserializers["Sandbox.Combat.CharacterLife"] = function (request, data, root) {
  var i5526 = root || request.c( 'Sandbox.Combat.CharacterLife' )
  var i5527 = data
  return i5526
}

Deserializers["Sandbox.Zombie.HumanInfection"] = function (request, data, root) {
  var i5528 = root || request.c( 'Sandbox.Zombie.HumanInfection' )
  var i5529 = data
  request.r(i5529[0], i5529[1], 0, i5528, 'Roster')
  return i5528
}

Deserializers["_Project.Scripts.Ice.CharacterIce"] = function (request, data, root) {
  var i5530 = root || request.c( '_Project.Scripts.Ice.CharacterIce' )
  var i5531 = data
  return i5530
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i5532 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i5533 = data
  i5532.color = new pc.Color(i5533[0], i5533[1], i5533[2], i5533[3])
  request.r(i5533[4], i5533[5], 0, i5532, 'sprite')
  i5532.flipX = !!i5533[6]
  i5532.flipY = !!i5533[7]
  i5532.drawMode = i5533[8]
  i5532.size = new pc.Vec2( i5533[9], i5533[10] )
  i5532.tileMode = i5533[11]
  i5532.adaptiveModeThreshold = i5533[12]
  i5532.maskInteraction = i5533[13]
  i5532.spriteSortPoint = i5533[14]
  i5532.enabled = !!i5533[15]
  request.r(i5533[16], i5533[17], 0, i5532, 'sharedMaterial')
  var i5535 = i5533[18]
  var i5534 = []
  for(var i = 0; i < i5535.length; i += 2) {
  request.r(i5535[i + 0], i5535[i + 1], 2, i5534, '')
  }
  i5532.sharedMaterials = i5534
  i5532.receiveShadows = !!i5533[19]
  i5532.shadowCastingMode = i5533[20]
  i5532.sortingLayerID = i5533[21]
  i5532.sortingOrder = i5533[22]
  i5532.lightmapIndex = i5533[23]
  i5532.lightmapSceneIndex = i5533[24]
  i5532.lightmapScaleOffset = new pc.Vec4( i5533[25], i5533[26], i5533[27], i5533[28] )
  i5532.lightProbeUsage = i5533[29]
  i5532.reflectionProbeUsage = i5533[30]
  return i5532
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D"] = function (request, data, root) {
  var i5536 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D' )
  var i5537 = data
  i5536.bodyType = i5537[0]
  request.r(i5537[1], i5537[2], 0, i5536, 'material')
  i5536.simulated = !!i5537[3]
  i5536.useAutoMass = !!i5537[4]
  i5536.mass = i5537[5]
  i5536.drag = i5537[6]
  i5536.angularDrag = i5537[7]
  i5536.gravityScale = i5537[8]
  i5536.collisionDetectionMode = i5537[9]
  i5536.sleepMode = i5537[10]
  i5536.constraints = i5537[11]
  return i5536
}

Deserializers["Sandbox.Ragdoll.RagdollPart"] = function (request, data, root) {
  var i5538 = root || request.c( 'Sandbox.Ragdoll.RagdollPart' )
  var i5539 = data
  i5538.Kind = i5539[0]
  request.r(i5539[1], i5539[2], 0, i5538, 'Owner')
  request.r(i5539[3], i5539[4], 0, i5538, 'Rigidbody')
  request.r(i5539[5], i5539[6], 0, i5538, 'HingeJoint')
  i5538.equipmentAnchor = new pc.Vec2( i5539[7], i5539[8] )
  return i5538
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.PolygonCollider2D"] = function (request, data, root) {
  var i5540 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.PolygonCollider2D' )
  var i5541 = data
  i5540.usedByComposite = !!i5541[0]
  i5540.autoTiling = !!i5541[1]
  var i5543 = i5541[2]
  var i5542 = []
  for(var i = 0; i < i5543.length; i += 1) {
  var i5545 = i5543[i + 0]
  var i5544 = []
  for(var i = 0; i < i5545.length; i += 2) {
    i5544.push( new pc.Vec2( i5545[i + 0], i5545[i + 1] ) );
  }
    i5542.push( i5544 );
  }
  i5540.points = i5542
  i5540.enabled = !!i5541[3]
  i5540.isTrigger = !!i5541[4]
  i5540.usedByEffector = !!i5541[5]
  i5540.density = i5541[6]
  i5540.offset = new pc.Vec2( i5541[7], i5541[8] )
  request.r(i5541[9], i5541[10], 0, i5540, 'material')
  return i5540
}

Deserializers["Sandbox.Combat.PartHealth"] = function (request, data, root) {
  var i5552 = root || request.c( 'Sandbox.Combat.PartHealth' )
  var i5553 = data
  i5552.MaxHp = i5553[0]
  i5552.Protection = i5553[1]
  return i5552
}

Deserializers["Sandbox.Zombie.InfectionCounter"] = function (request, data, root) {
  var i5554 = root || request.c( 'Sandbox.Zombie.InfectionCounter' )
  var i5555 = data
  i5554.MaxLife = i5555[0]
  return i5554
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D"] = function (request, data, root) {
  var i5556 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D' )
  var i5557 = data
  i5556.useLimits = !!i5557[0]
  i5556.limits = request.d('UnityEngine.JointAngleLimits2D', i5557[1], i5556.limits)
  i5556.useMotor = !!i5557[2]
  i5556.motor = request.d('UnityEngine.JointMotor2D', i5557[3], i5556.motor)
  i5556.anchor = new pc.Vec2( i5557[4], i5557[5] )
  i5556.connectedAnchor = new pc.Vec2( i5557[6], i5557[7] )
  i5556.autoConfigureConnectedAnchor = !!i5557[8]
  request.r(i5557[9], i5557[10], 0, i5556, 'connectedBody')
  i5556.breakForce = i5557[11]
  i5556.breakTorque = i5557[12]
  i5556.enableCollision = !!i5557[13]
  i5556.enabled = !!i5557[14]
  return i5556
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D"] = function (request, data, root) {
  var i5558 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D' )
  var i5559 = data
  i5558.usedByComposite = !!i5559[0]
  i5558.autoTiling = !!i5559[1]
  i5558.size = new pc.Vec2( i5559[2], i5559[3] )
  i5558.edgeRadius = i5559[4]
  i5558.enabled = !!i5559[5]
  i5558.isTrigger = !!i5559[6]
  i5558.usedByEffector = !!i5559[7]
  i5558.density = i5559[8]
  i5558.offset = new pc.Vec2( i5559[9], i5559[10] )
  request.r(i5559[11], i5559[12], 0, i5558, 'material')
  return i5558
}

Deserializers["Sandbox.Zombie.ZombieChaseAgent"] = function (request, data, root) {
  var i5560 = root || request.c( 'Sandbox.Zombie.ZombieChaseAgent' )
  var i5561 = data
  i5560.TargetLayerMask = UnityEngine.LayerMask.FromIntegerValue( i5561[0] )
  i5560.DetectionRange = i5561[1]
  i5560.AttackHalfPeriod = i5561[2]
  i5560.AttackSwing = i5561[3]
  i5560.HandAimGain = i5561[4]
  i5560.HeadShoveForce = i5561[5]
  i5560.GlideForce = i5561[6]
  i5560.JumpImpulse = i5561[7]
  i5560.JumpCooldown = i5561[8]
  i5560.JumpSurfaceMask = UnityEngine.LayerMask.FromIntegerValue( i5561[9] )
  return i5560
}

Deserializers["Sandbox.Zombie.ZombieInfector"] = function (request, data, root) {
  var i5562 = root || request.c( 'Sandbox.Zombie.ZombieInfector' )
  var i5563 = data
  return i5562
}

Deserializers["Sandbox.Zombie.ZombiePartContact"] = function (request, data, root) {
  var i5564 = root || request.c( 'Sandbox.Zombie.ZombiePartContact' )
  var i5565 = data
  return i5564
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i5566 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i5567 = data
  request.r(i5567[0], i5567[1], 0, i5566, 'animatorController')
  request.r(i5567[2], i5567[3], 0, i5566, 'avatar')
  i5566.updateMode = i5567[4]
  i5566.hasTransformHierarchy = !!i5567[5]
  i5566.applyRootMotion = !!i5567[6]
  var i5569 = i5567[7]
  var i5568 = []
  for(var i = 0; i < i5569.length; i += 2) {
  request.r(i5569[i + 0], i5569[i + 1], 2, i5568, '')
  }
  i5566.humanBones = i5568
  i5566.enabled = !!i5567[8]
  return i5566
}

Deserializers["Sandbox.Monster.MonsterStance"] = function (request, data, root) {
  var i5572 = root || request.c( 'Sandbox.Monster.MonsterStance' )
  var i5573 = data
  request.r(i5573[0], i5573[1], 0, i5572, 'torso')
  request.r(i5573[2], i5573[3], 0, i5572, 'neck')
  var i5575 = i5573[4]
  var i5574 = []
  for(var i = 0; i < i5575.length; i += 2) {
  request.r(i5575[i + 0], i5575[i + 1], 2, i5574, '')
  }
  i5572.feet = i5574
  request.r(i5573[5], i5573[6], 0, i5572, 'animator')
  i5572.groundMask = UnityEngine.LayerMask.FromIntegerValue( i5573[7] )
  i5572.distance = i5573[8]
  i5572.height = i5573[9]
  i5572.nearFootGrounded = !!i5573[10]
  i5572.farFootGrounded = !!i5573[11]
  i5572.follow = request.d('Sandbox.Monster.MonsterFollowSettings', i5573[12], i5572.follow)
  i5572.muscleSettings = request.d('Sandbox.Monster.MonsterMuscleSettings', i5573[13], i5572.muscleSettings)
  i5572.footSettings = request.d('Sandbox.Monster.MonsterFootSettings', i5573[14], i5572.footSettings)
  i5572.pelvisSettings = request.d('Sandbox.Monster.MonsterPelvisSettings', i5573[15], i5572.pelvisSettings)
  i5572.ragdollSettings = request.d('Sandbox.Monster.MonsterRagdollSettings', i5573[16], i5572.ragdollSettings)
  i5572.getUpSettings = request.d('Sandbox.Monster.MonsterGetUpSettings', i5573[17], i5572.getUpSettings)
  i5572.attackSettings = request.d('Sandbox.Monster.MonsterAttackSettings', i5573[18], i5572.attackSettings)
  return i5572
}

Deserializers["Sandbox.Monster.MonsterFollowSettings"] = function (request, data, root) {
  var i5578 = root || request.c( 'Sandbox.Monster.MonsterFollowSettings' )
  var i5579 = data
  i5578.followStrength = i5579[0]
  i5578.pinStiffness = i5579[1]
  i5578.pinDamping = i5579[2]
  i5578.maxPinAccel = i5579[3]
  i5578.standPinScale = i5579[4]
  i5578.alignStiffness = i5579[5]
  i5578.alignDamping = i5579[6]
  i5578.maxAlignAccel = i5579[7]
  return i5578
}

Deserializers["Sandbox.Monster.MonsterMuscleSettings"] = function (request, data, root) {
  var i5580 = root || request.c( 'Sandbox.Monster.MonsterMuscleSettings' )
  var i5581 = data
  i5580.boneKp = i5581[0]
  i5580.boneMaxTorque = i5581[1]
  i5580.boneFeedforward = i5581[2]
  return i5580
}

Deserializers["Sandbox.Monster.MonsterFootSettings"] = function (request, data, root) {
  var i5582 = root || request.c( 'Sandbox.Monster.MonsterFootSettings' )
  var i5583 = data
  i5582.footGroundBlend = i5583[0]
  i5582.groundedFriction = i5583[1]
  i5582.groundReach = !!i5583[2]
  i5582.groundReachUp = i5583[3]
  i5582.groundReachDown = i5583[4]
  i5582.groundReachRampIn = i5583[5]
  i5582.groundReachRampOut = i5583[6]
  i5582.groundReachWeight = i5583[7]
  return i5582
}

Deserializers["Sandbox.Monster.MonsterPelvisSettings"] = function (request, data, root) {
  var i5584 = root || request.c( 'Sandbox.Monster.MonsterPelvisSettings' )
  var i5585 = data
  i5584.trackBlendSeconds = i5585[0]
  i5584.liftReleaseFactor = i5585[1]
  i5584.facing = i5585[2]
  return i5584
}

Deserializers["Sandbox.Monster.MonsterRagdollSettings"] = function (request, data, root) {
  var i5586 = root || request.c( 'Sandbox.Monster.MonsterRagdollSettings' )
  var i5587 = data
  i5586.maxPinDrift = i5587[0]
  i5586.maxPinTilt = i5587[1]
  i5586.pinDriftSeconds = i5587[2]
  i5586.settleSpeed = i5587[3]
  i5586.settleSeconds = i5587[4]
  return i5586
}

Deserializers["Sandbox.Monster.MonsterGetUpSettings"] = function (request, data, root) {
  var i5588 = root || request.c( 'Sandbox.Monster.MonsterGetUpSettings' )
  var i5589 = data
  i5588.getUpAfterFall = !!i5589[0]
  i5588.fallenTiltAngle = i5589[1]
  i5588.fallenSettleSeconds = i5589[2]
  i5588.getUpBlendSeconds = i5589[3]
  i5588.getUpTorqueScale = i5589[4]
  return i5588
}

Deserializers["Sandbox.Monster.MonsterAttackSettings"] = function (request, data, root) {
  var i5590 = root || request.c( 'Sandbox.Monster.MonsterAttackSettings' )
  var i5591 = data
  i5590.attackRange = i5591[0]
  i5590.damage = i5591[1]
  i5590.windupSeconds = i5591[2]
  i5590.strikeSeconds = i5591[3]
  i5590.holdSeconds = i5591[4]
  i5590.cooldownSeconds = i5591[5]
  i5590.raiseHeight = i5591[6]
  i5590.strikeDepth = i5591[7]
  i5590.unaimedPoint = new pc.Vec2( i5591[8], i5591[9] )
  i5590.torsoLean = new pc.Vec2( i5591[10], i5591[11] )
  i5590.headGaze = i5591[12]
  i5590.guardPose = new pc.Vec2( i5591[13], i5591[14] )
  i5590.recoverySeconds = i5591[15]
  i5590.recoveryElbowFold = i5591[16]
  i5590.windupTorqueScale = i5591[17]
  i5590.strikeTorqueScale = i5591[18]
  i5590.strikeShoulderTorqueScale = i5591[19]
  i5590.hitImpulse = i5591[20]
  i5590.victimMask = UnityEngine.LayerMask.FromIntegerValue( i5591[21] )
  i5590.fightsOneArmed = !!i5591[22]
  i5590.isTwoHanded = !!i5591[23]
  i5590.secondFistOffset = new pc.Vec2( i5591[24], i5591[25] )
  i5590.overheadPoint = new pc.Vec2( i5591[26], i5591[27] )
  i5590.isUppercut = !!i5591[28]
  i5590.squatDepth = i5591[29]
  i5590.uppercutLow = new pc.Vec2( i5591[30], i5591[31] )
  i5590.uppercutHigh = new pc.Vec2( i5591[32], i5591[33] )
  i5590.isSweep = !!i5591[34]
  i5590.sweepAngles = new pc.Vec2( i5591[35], i5591[36] )
  i5590.sweepClearance = i5591[37]
  i5590.sweepStretch = i5591[38]
  i5590.launchAngle = i5591[39]
  i5590.knockDownSeconds = i5591[40]
  i5590.wallProbeDistance = i5591[41]
  i5590.wallMask = UnityEngine.LayerMask.FromIntegerValue( i5591[42] )
  i5590.isGroundPound = !!i5591[43]
  i5590.poundAhead = new pc.Vec2( i5591[44], i5591[45] )
  i5590.poundArmDrive = i5591[46]
  i5590.poundWindupArmDrive = i5591[47]
  i5590.poundClearance = i5591[48]
  i5590.shockwaveRadius = i5591[49]
  i5590.shockwaveSpeed = i5591[50]
  i5590.shockwaveTipSpin = i5591[51]
  i5590.shockwaveDamage = i5591[52]
  return i5590
}

Deserializers["Sandbox.Monster.MonsterBrain"] = function (request, data, root) {
  var i5592 = root || request.c( 'Sandbox.Monster.MonsterBrain' )
  var i5593 = data
  i5592.targetLayers = UnityEngine.LayerMask.FromIntegerValue( i5593[0] )
  i5592.detectionRange = i5593[1]
  i5592.extraTargetLayers = UnityEngine.LayerMask.FromIntegerValue( i5593[2] )
  i5592.reach = i5593[3]
  i5592.minReach = i5593[4]
  i5592.turnSlack = i5593[5]
  i5592.turnCooldown = i5593[6]
  i5592.activeOnSpawn = !!i5593[7]
  return i5592
}

Deserializers["Sandbox.Monster.MonsterHealth"] = function (request, data, root) {
  var i5594 = root || request.c( 'Sandbox.Monster.MonsterHealth' )
  var i5595 = data
  return i5594
}

Deserializers["Sandbox.Monster.MonsterFistSprites"] = function (request, data, root) {
  var i5596 = root || request.c( 'Sandbox.Monster.MonsterFistSprites' )
  var i5597 = data
  var i5599 = i5597[0]
  var i5598 = []
  for(var i = 0; i < i5599.length; i += 2) {
  request.r(i5599[i + 0], i5599[i + 1], 2, i5598, '')
  }
  i5596.forearms = i5598
  var i5601 = i5597[1]
  var i5600 = []
  for(var i = 0; i < i5601.length; i += 2) {
  request.r(i5601[i + 0], i5601[i + 1], 2, i5600, '')
  }
  i5596.fists = i5600
  return i5596
}

Deserializers["Sandbox.Monster.MonsterSounds"] = function (request, data, root) {
  var i5604 = root || request.c( 'Sandbox.Monster.MonsterSounds' )
  var i5605 = data
  request.r(i5605[0], i5605[1], 0, i5604, 'attackStart')
  i5604.attackStartVolume = i5605[2]
  request.r(i5605[3], i5605[4], 0, i5604, 'swing')
  i5604.swingVolume = i5605[5]
  request.r(i5605[6], i5605[7], 0, i5604, 'attackHit')
  i5604.attackHitVolume = i5605[8]
  request.r(i5605[9], i5605[10], 0, i5604, 'stomp')
  request.r(i5605[11], i5605[12], 0, i5604, 'kick')
  request.r(i5605[13], i5605[14], 0, i5604, 'tailWhip')
  i5604.blowVolume = i5605[15]
  return i5604
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider2D"] = function (request, data, root) {
  var i5606 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider2D' )
  var i5607 = data
  i5606.size = new pc.Vec2( i5607[0], i5607[1] )
  i5606.direction = i5607[2]
  i5606.enabled = !!i5607[3]
  i5606.isTrigger = !!i5607[4]
  i5606.usedByEffector = !!i5607[5]
  i5606.density = i5607[6]
  i5606.offset = new pc.Vec2( i5607[7], i5607[8] )
  request.r(i5607[9], i5607[10], 0, i5606, 'material')
  return i5606
}

Deserializers["Sandbox.Monster.MonsterPart"] = function (request, data, root) {
  var i5608 = root || request.c( 'Sandbox.Monster.MonsterPart' )
  var i5609 = data
  i5608.restRotation = i5609[0]
  i5608.isHead = !!i5609[1]
  i5608.isLoose = !!i5609[2]
  request.r(i5609[3], i5609[4], 0, i5608, 'lead')
  i5608.isVital = !!i5609[5]
  i5608.isOutOfReach = !!i5609[6]
  return i5608
}

Deserializers["Sandbox.Monster.MonsterPartHealth"] = function (request, data, root) {
  var i5610 = root || request.c( 'Sandbox.Monster.MonsterPartHealth' )
  var i5611 = data
  i5610.maxHealth = i5611[0]
  return i5610
}

Deserializers["Sandbox.Monster.MonsterSweepEffects"] = function (request, data, root) {
  var i5612 = root || request.c( 'Sandbox.Monster.MonsterSweepEffects' )
  var i5613 = data
  request.r(i5613[0], i5613[1], 0, i5612, 'stance')
  var i5615 = i5613[2]
  var i5614 = []
  for(var i = 0; i < i5615.length; i += 2) {
  request.r(i5615[i + 0], i5615[i + 1], 2, i5614, '')
  }
  i5612.smears = i5614
  var i5617 = i5613[3]
  var i5616 = []
  for(var i = 0; i < i5617.length; i += 2) {
  request.r(i5617[i + 0], i5617[i + 1], 2, i5616, '')
  }
  i5612.smearBodies = i5616
  i5612.smearSpeed = i5613[4]
  request.r(i5613[5], i5613[6], 0, i5612, 'dust')
  request.r(i5613[7], i5613[8], 0, i5612, 'flash')
  request.r(i5613[9], i5613[10], 0, i5612, 'sparks')
  request.r(i5613[11], i5613[12], 0, i5612, 'streaks')
  return i5612
}

Deserializers["Sandbox.Monster.MonsterArmStretch"] = function (request, data, root) {
  var i5620 = root || request.c( 'Sandbox.Monster.MonsterArmStretch' )
  var i5621 = data
  var i5623 = i5621[0]
  var i5622 = []
  for(var i = 0; i < i5623.length; i += 2) {
  request.r(i5623[i + 0], i5623[i + 1], 2, i5622, '')
  }
  i5620.sliding = i5622
  var i5625 = i5621[1]
  var i5624 = []
  for(var i = 0; i < i5625.length; i += 2) {
  request.r(i5625[i + 0], i5625[i + 1], 2, i5624, '')
  }
  i5620.fillers = i5624
  request.r(i5621[2], i5621[3], 0, i5620, 'reach')
  i5620.gapTop = i5621[4]
  return i5620
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.TrailRenderer"] = function (request, data, root) {
  var i5626 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.TrailRenderer' )
  var i5627 = data
  var i5629 = i5627[0]
  var i5628 = []
  for(var i = 0; i < i5629.length; i += 3) {
    i5628.push( new pc.Vec3( i5629[i + 0], i5629[i + 1], i5629[i + 2] ) );
  }
  i5626.positions = i5628
  i5626.positionCount = i5627[1]
  i5626.time = i5627[2]
  i5626.startWidth = i5627[3]
  i5626.endWidth = i5627[4]
  i5626.widthMultiplier = i5627[5]
  i5626.autodestruct = !!i5627[6]
  i5626.emitting = !!i5627[7]
  i5626.numCornerVertices = i5627[8]
  i5626.numCapVertices = i5627[9]
  i5626.minVertexDistance = i5627[10]
  i5626.colorGradient = i5627[11] ? new pc.ColorGradient(i5627[11][0], i5627[11][1], i5627[11][2]) : null
  i5626.startColor = new pc.Color(i5627[12], i5627[13], i5627[14], i5627[15])
  i5626.endColor = new pc.Color(i5627[16], i5627[17], i5627[18], i5627[19])
  i5626.generateLightingData = !!i5627[20]
  i5626.textureMode = i5627[21]
  i5626.alignment = i5627[22]
  i5626.widthCurve = new pc.AnimationCurve( { keys_flow: i5627[23] } )
  i5626.enabled = !!i5627[24]
  request.r(i5627[25], i5627[26], 0, i5626, 'sharedMaterial')
  var i5631 = i5627[27]
  var i5630 = []
  for(var i = 0; i < i5631.length; i += 2) {
  request.r(i5631[i + 0], i5631[i + 1], 2, i5630, '')
  }
  i5626.sharedMaterials = i5630
  i5626.receiveShadows = !!i5627[28]
  i5626.shadowCastingMode = i5627[29]
  i5626.sortingLayerID = i5627[30]
  i5626.sortingOrder = i5627[31]
  i5626.lightmapIndex = i5627[32]
  i5626.lightmapSceneIndex = i5627[33]
  i5626.lightmapScaleOffset = new pc.Vec4( i5627[34], i5627[35], i5627[36], i5627[37] )
  i5626.lightProbeUsage = i5627[38]
  i5626.reflectionProbeUsage = i5627[39]
  return i5626
}

Deserializers["Sandbox.Monster.MonsterPoundEffects"] = function (request, data, root) {
  var i5634 = root || request.c( 'Sandbox.Monster.MonsterPoundEffects' )
  var i5635 = data
  request.r(i5635[0], i5635[1], 0, i5634, 'stance')
  var i5637 = i5635[2]
  var i5636 = []
  for(var i = 0; i < i5637.length; i += 2) {
  request.r(i5637[i + 0], i5637[i + 1], 2, i5636, '')
  }
  i5634.smears = i5636
  var i5639 = i5635[3]
  var i5638 = []
  for(var i = 0; i < i5639.length; i += 2) {
  request.r(i5639[i + 0], i5639[i + 1], 2, i5638, '')
  }
  i5634.smearBodies = i5638
  i5634.smearSpeed = i5635[4]
  request.r(i5635[5], i5635[6], 0, i5634, 'flash')
  request.r(i5635[7], i5635[8], 0, i5634, 'rings')
  request.r(i5635[9], i5635[10], 0, i5634, 'dust')
  request.r(i5635[11], i5635[12], 0, i5634, 'sparks')
  request.r(i5635[13], i5635[14], 0, i5634, 'debris')
  request.r(i5635[15], i5635[16], 0, i5634, 'cracks')
  i5634.shakes = new pc.Vec2( i5635[17], i5635[18] )
  return i5634
}

Deserializers["Sandbox.Monster.CatnapStance"] = function (request, data, root) {
  var i5640 = root || request.c( 'Sandbox.Monster.CatnapStance' )
  var i5641 = data
  request.r(i5641[0], i5641[1], 0, i5640, 'hindquarters')
  request.r(i5641[2], i5641[3], 0, i5640, 'chest')
  request.r(i5641[4], i5641[5], 0, i5640, 'head')
  var i5643 = i5641[6]
  var i5642 = []
  for(var i = 0; i < i5643.length; i += 1) {
    i5642.push( request.d('Sandbox.Monster.CatnapLeg', i5643[i + 0]) );
  }
  i5640.legs = i5642
  i5640.groundMask = UnityEngine.LayerMask.FromIntegerValue( i5641[7] )
  i5640.bodySettings = request.d('Sandbox.Monster.CatnapBodySettings', i5641[8], i5640.bodySettings)
  i5640.gaitSettings = request.d('Sandbox.Monster.CatnapGaitSettings', i5641[9], i5640.gaitSettings)
  i5640.attackSettings = request.d('Sandbox.Monster.CatnapAttackSettings', i5641[10], i5640.attackSettings)
  i5640.recoverySettings = request.d('Sandbox.Monster.PrototypeRecoverySettings', i5641[11], i5640.recoverySettings)
  return i5640
}

Deserializers["Sandbox.Monster.CatnapLeg"] = function (request, data, root) {
  var i5646 = root || request.c( 'Sandbox.Monster.CatnapLeg' )
  var i5647 = data
  request.r(i5647[0], i5647[1], 0, i5646, 'upper')
  request.r(i5647[2], i5647[3], 0, i5646, 'lower')
  request.r(i5647[4], i5647[5], 0, i5646, 'paw')
  i5646.isFront = !!i5647[6]
  i5646.phase = i5647[7]
  return i5646
}

Deserializers["Sandbox.Monster.CatnapBodySettings"] = function (request, data, root) {
  var i5648 = root || request.c( 'Sandbox.Monster.CatnapBodySettings' )
  var i5649 = data
  i5648.walkSpeed = i5649[0]
  i5648.chaseSpeed = i5649[1]
  i5648.chaseDistance = i5649[2]
  i5648.limpSpeedShare = i5649[3]
  i5648.inputRate = i5649[4]
  i5648.rideDrop = i5649[5]
  i5648.standRiseRate = i5649[6]
  i5648.chestDip = i5649[7]
  i5648.suspensionStiffness = i5649[8]
  i5648.suspensionDamping = i5649[9]
  i5648.suspensionIntegral = i5649[10]
  i5648.maxSuspensionIntegral = i5649[11]
  i5648.maxSuspensionAccel = i5649[12]
  i5648.tractionGain = i5649[13]
  i5648.maxTraction = i5649[14]
  i5648.standGain = i5649[15]
  i5648.standRecapture = i5649[16]
  i5648.yieldSpeed = i5649[17]
  i5648.yieldFadeEnd = i5649[18]
  i5648.probeRangeFactor = i5649[19]
  i5648.postureGain = i5649[20]
  i5648.postureMaxSpeed = i5649[21]
  i5648.waistTorquePerKilogram = i5649[22]
  i5648.neckTorquePerKilogram = i5649[23]
  i5648.spineSway = i5649[24]
  i5648.headStabilization = i5649[25]
  i5648.heldSwingDamping = i5649[26]
  i5648.supportSlack = i5649[27]
  i5648.supportLead = i5649[28]
  i5648.rightingStiffness = i5649[29]
  i5648.rightingDamping = i5649[30]
  i5648.maxRightingAccel = i5649[31]
  i5648.rollClearance = i5649[32]
  return i5648
}

Deserializers["Sandbox.Monster.CatnapGaitSettings"] = function (request, data, root) {
  var i5650 = root || request.c( 'Sandbox.Monster.CatnapGaitSettings' )
  var i5651 = data
  i5650.walkDuty = i5651[0]
  i5650.chaseDuty = i5651[1]
  i5650.stride = i5651[2]
  i5650.chaseStride = i5651[3]
  i5650.minCadence = i5651[4]
  i5650.maxCadence = i5651[5]
  i5650.liftHeight = i5651[6]
  i5650.swingFold = i5651[7]
  i5650.restSlack = i5651[8]
  i5650.overreach = i5651[9]
  i5650.maxStepHeight = i5651[10]
  i5650.legGain = i5651[11]
  i5650.legMaxSpeed = i5651[12]
  i5650.legAcceleration = i5651[13]
  return i5650
}

Deserializers["Sandbox.Monster.CatnapAttackSettings"] = function (request, data, root) {
  var i5652 = root || request.c( 'Sandbox.Monster.CatnapAttackSettings' )
  var i5653 = data
  i5652.stompRange = i5653[0]
  i5652.rearSeconds = i5653[1]
  i5652.rearTopSeconds = i5653[2]
  i5652.slamSeconds = i5653[3]
  i5652.stompRecoverSeconds = i5653[4]
  i5652.rearPitch = i5653[5]
  i5652.slamPitch = i5653[6]
  i5652.lunge = i5653[7]
  i5652.slamReach = new pc.Vec2( i5653[8], i5653[9] )
  i5652.foreTuck = new pc.Vec2( i5653[10], i5653[11] )
  i5652.tuckPawAngle = i5653[12]
  i5652.rearDrops = new pc.Vec2( i5653[13], i5653[14] )
  i5652.stompDamage = i5653[15]
  i5652.stompHitLinger = i5653[16]
  i5652.shockwaveRadius = i5653[17]
  i5652.shockwaveSpeed = i5653[18]
  i5652.knockTipSpin = i5653[19]
  i5652.maxRearSpin = i5653[20]
  i5652.kickRange = i5653[21]
  i5652.chamberSeconds = i5653[22]
  i5652.chamberHoldSeconds = i5653[23]
  i5652.kickSeconds = i5653[24]
  i5652.kickFollowSeconds = i5653[25]
  i5652.kickRecoverSeconds = i5653[26]
  i5652.chamberOffset = new pc.Vec2( i5653[27], i5653[28] )
  i5652.kickCrouch = i5653[29]
  i5652.kickAimRise = i5653[30]
  i5652.kickPawAngles = new pc.Vec2( i5653[31], i5653[32] )
  i5652.kickDamage = i5653[33]
  i5652.kickHitLinger = i5653[34]
  i5652.kickLaunchSpeed = i5653[35]
  i5652.kickLaunchAngle = i5653[36]
  i5652.whipRange = i5653[37]
  i5652.whipWindupSeconds = i5653[38]
  i5652.whipTopSeconds = i5653[39]
  i5652.whipStrikeSeconds = i5653[40]
  i5652.whipImpactSeconds = i5653[41]
  i5652.whipRecoverSeconds = i5653[42]
  i5652.whipDrops = new pc.Vec2( i5653[43], i5653[44] )
  i5652.whipWindupArc = new pc.Vec2( i5653[45], i5653[46] )
  i5652.whipMaxMiss = i5653[47]
  i5652.spadeRadius = i5653[48]
  i5652.whipDamage = i5653[49]
  i5652.whipLaunchSpeed = i5653[50]
  i5652.whipLaunchAngle = i5653[51]
  i5652.cooldownSeconds = i5653[52]
  i5652.knockDownSeconds = i5653[53]
  i5652.attackLegBoost = i5653[54]
  i5652.victimMask = UnityEngine.LayerMask.FromIntegerValue( i5653[55] )
  return i5652
}

Deserializers["Sandbox.Monster.PrototypeRecoverySettings"] = function (request, data, root) {
  var i5654 = root || request.c( 'Sandbox.Monster.PrototypeRecoverySettings' )
  var i5655 = data
  i5654.knockdownSeconds = i5655[0]
  i5654.restSpeed = i5655[1]
  i5654.restSpin = i5655[2]
  i5654.rollOverDelay = i5655[3]
  i5654.rollSpin = i5655[4]
  i5654.rollHop = i5655[5]
  i5654.assistStiffness = i5655[6]
  i5654.assistDamping = i5655[7]
  i5654.maxAssistAccel = i5655[8]
  i5654.overturnedAngle = i5655[9]
  return i5654
}

Deserializers["Sandbox.Monster.CatnapTail"] = function (request, data, root) {
  var i5656 = root || request.c( 'Sandbox.Monster.CatnapTail' )
  var i5657 = data
  var i5659 = i5657[0]
  var i5658 = []
  for(var i = 0; i < i5659.length; i += 2) {
  request.r(i5659[i + 0], i5659[i + 1], 2, i5658, '')
  }
  i5656.segments = i5658
  request.r(i5657[1], i5657[2], 0, i5656, 'hindquarters')
  request.r(i5657[3], i5657[4], 0, i5656, 'stance')
  i5656.tipLocal = new pc.Vec2( i5657[5], i5657[6] )
  i5656.rootSway = i5657[7]
  i5656.jointSway = i5657[8]
  i5656.swayHertz = i5657[9]
  i5656.waveLag = i5657[10]
  i5656.trail = i5657[11]
  i5656.maxTrail = i5657[12]
  i5656.rootDelay = i5657[13]
  i5656.tipDelay = i5657[14]
  return i5656
}

Deserializers["Sandbox.Monster.CatnapTailStrip"] = function (request, data, root) {
  var i5660 = root || request.c( 'Sandbox.Monster.CatnapTailStrip' )
  var i5661 = data
  request.r(i5661[0], i5661[1], 0, i5660, 'body')
  var i5663 = i5661[2]
  var i5662 = []
  for(var i = 0; i < i5663.length; i += 2) {
  request.r(i5663[i + 0], i5663[i + 1], 2, i5662, '')
  }
  i5660.bones = i5662
  request.r(i5661[3], i5661[4], 0, i5660, 'strip')
  request.r(i5661[5], i5661[6], 0, i5660, 'cap')
  request.r(i5661[7], i5661[8], 0, i5660, 'spade')
  var i5665 = i5661[9]
  var i5664 = []
  for(var i = 0; i < i5665.length; i += 1) {
    i5664.push( request.d('Sandbox.Monster.CatnapTailStrip+Point', i5665[i + 0]) );
  }
  i5660.stripPoints = i5664
  var i5667 = i5661[10]
  var i5666 = []
  for(var i = 0; i < i5667.length; i += 1) {
    i5666.push( request.d('Sandbox.Monster.CatnapTailStrip+Point', i5667[i + 0]) );
  }
  i5660.capPoints = i5666
  return i5660
}

Deserializers["Sandbox.Monster.CatnapTailStrip+Point"] = function (request, data, root) {
  var i5670 = root || request.c( 'Sandbox.Monster.CatnapTailStrip+Point' )
  var i5671 = data
  i5670.parent = i5671[0]
  i5670.child = i5671[1]
  i5670.parentLocal = new pc.Vec2( i5671[2], i5671[3] )
  i5670.childLocal = new pc.Vec2( i5671[4], i5671[5] )
  i5670.blend = i5671[6]
  i5670.halfWidth = i5671[7]
  i5670.along = i5671[8]
  return i5670
}

Deserializers["Sandbox.Monster.CatnapAttackEffects"] = function (request, data, root) {
  var i5672 = root || request.c( 'Sandbox.Monster.CatnapAttackEffects' )
  var i5673 = data
  request.r(i5673[0], i5673[1], 0, i5672, 'stance')
  var i5675 = i5673[2]
  var i5674 = []
  for(var i = 0; i < i5675.length; i += 2) {
  request.r(i5675[i + 0], i5675[i + 1], 2, i5674, '')
  }
  i5672.streaks = i5674
  var i5677 = i5673[3]
  var i5676 = []
  for(var i = 0; i < i5677.length; i += 2) {
  request.r(i5677[i + 0], i5677[i + 1], 2, i5676, '')
  }
  i5672.streakBodies = i5676
  i5672.streakSpeed = i5673[4]
  request.r(i5673[5], i5673[6], 0, i5672, 'rings')
  request.r(i5673[7], i5673[8], 0, i5672, 'dust')
  request.r(i5673[9], i5673[10], 0, i5672, 'flash')
  request.r(i5673[11], i5673[12], 0, i5672, 'sparks')
  i5672.shakes = new pc.Vec3( i5673[13], i5673[14], i5673[15] )
  return i5672
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CircleCollider2D"] = function (request, data, root) {
  var i5678 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CircleCollider2D' )
  var i5679 = data
  i5678.radius = i5679[0]
  i5678.enabled = !!i5679[1]
  i5678.isTrigger = !!i5679[2]
  i5678.usedByEffector = !!i5679[3]
  i5678.density = i5679[4]
  i5678.offset = new pc.Vec2( i5679[5], i5679[6] )
  request.r(i5679[7], i5679[8], 0, i5678, 'material')
  return i5678
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshFilter"] = function (request, data, root) {
  var i5680 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshFilter' )
  var i5681 = data
  request.r(i5681[0], i5681[1], 0, i5680, 'sharedMesh')
  return i5680
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshRenderer"] = function (request, data, root) {
  var i5682 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshRenderer' )
  var i5683 = data
  request.r(i5683[0], i5683[1], 0, i5682, 'additionalVertexStreams')
  i5682.enabled = !!i5683[2]
  request.r(i5683[3], i5683[4], 0, i5682, 'sharedMaterial')
  var i5685 = i5683[5]
  var i5684 = []
  for(var i = 0; i < i5685.length; i += 2) {
  request.r(i5685[i + 0], i5685[i + 1], 2, i5684, '')
  }
  i5682.sharedMaterials = i5684
  i5682.receiveShadows = !!i5683[6]
  i5682.shadowCastingMode = i5683[7]
  i5682.sortingLayerID = i5683[8]
  i5682.sortingOrder = i5683[9]
  i5682.lightmapIndex = i5683[10]
  i5682.lightmapSceneIndex = i5683[11]
  i5682.lightmapScaleOffset = new pc.Vec4( i5683[12], i5683[13], i5683[14], i5683[15] )
  i5682.lightProbeUsage = i5683[16]
  i5682.reflectionProbeUsage = i5683[17]
  return i5682
}

Deserializers["_Project.Scripts.Weapon.RangedWeapon"] = function (request, data, root) {
  var i5686 = root || request.c( '_Project.Scripts.Weapon.RangedWeapon' )
  var i5687 = data
  request.r(i5687[0], i5687[1], 0, i5686, 'bulletPrefab')
  request.r(i5687[2], i5687[3], 0, i5686, 'payload')
  request.r(i5687[4], i5687[5], 0, i5686, 'muzzle')
  i5686.pelletsMin = i5687[6]
  i5686.pelletsMax = i5687[7]
  i5686.spreadDegrees = i5687[8]
  i5686.manualCooldownMin = i5687[9]
  i5686.manualCooldownMax = i5687[10]
  i5686.autoCooldownMin = i5687[11]
  i5686.autoCooldownMax = i5687[12]
  i5686.manualRecoilTorque = i5687[13]
  i5686.autoHandRecoilImpulse = i5687[14]
  request.r(i5687[15], i5687[16], 0, i5686, 'muzzleEffect')
  var i5689 = i5687[17]
  var i5688 = []
  for(var i = 0; i < i5689.length; i += 2) {
  request.r(i5689[i + 0], i5689[i + 1], 2, i5688, '')
  }
  i5686.fireClips = i5688
  i5686.fireVolume = i5687[18]
  i5686.damage = i5687[19]
  request.r(i5687[20], i5687[21], 0, i5686, 'handHeldAnchor')
  i5686.aimRange = i5687[22]
  i5686.analyticsId = i5687[23]
  var i5691 = i5687[24]
  var i5690 = []
  for(var i = 0; i < i5691.length; i += 2) {
  request.r(i5691[i + 0], i5691[i + 1], 2, i5690, '')
  }
  i5686.equipClips = i5690
  i5686.equipVolume = i5687[25]
  return i5686
}

Deserializers["_Project.Scripts.Weapon.MuzzleEffect"] = function (request, data, root) {
  var i5694 = root || request.c( '_Project.Scripts.Weapon.MuzzleEffect' )
  var i5695 = data
  request.r(i5695[0], i5695[1], 0, i5694, 'particles')
  return i5694
}

Deserializers["_Project.Scripts.Weapon.BulletBody"] = function (request, data, root) {
  var i5696 = root || request.c( '_Project.Scripts.Weapon.BulletBody' )
  var i5697 = data
  i5696.speed = i5697[0]
  i5696.lifetimeSeconds = i5697[1]
  i5696.tipOffset = i5697[2]
  request.r(i5697[3], i5697[4], 0, i5696, 'body')
  request.r(i5697[5], i5697[6], 0, i5696, 'bulletCollider')
  request.r(i5697[7], i5697[8], 0, i5696, 'bulletRenderer')
  request.r(i5697[9], i5697[10], 0, i5696, 'hitBehaviour')
  return i5696
}

Deserializers["_Project.Scripts.Weapon.MeleeWeapon"] = function (request, data, root) {
  var i5698 = root || request.c( '_Project.Scripts.Weapon.MeleeWeapon' )
  var i5699 = data
  i5698.attackRange = i5699[0]
  i5698.looseHitSpeed = i5699[1]
  i5698.heldHitAngularSpeed = i5699[2]
  i5698.looseHitImpulse = i5699[3]
  i5698.heldHitImpulse = i5699[4]
  var i5701 = i5699[5]
  var i5700 = []
  for(var i = 0; i < i5701.length; i += 2) {
  request.r(i5701[i + 0], i5701[i + 1], 2, i5700, '')
  }
  i5698.hitClips = i5700
  i5698.hitVolume = i5699[6]
  i5698.damage = i5699[7]
  request.r(i5699[8], i5699[9], 0, i5698, 'handHeldAnchor')
  i5698.aimRange = i5699[10]
  i5698.analyticsId = i5699[11]
  var i5703 = i5699[12]
  var i5702 = []
  for(var i = 0; i < i5703.length; i += 2) {
  request.r(i5703[i + 0], i5703[i + 1], 2, i5702, '')
  }
  i5698.equipClips = i5702
  i5698.equipVolume = i5699[13]
  return i5698
}

Deserializers["_Project.Scripts.Ice.IceBulletHit"] = function (request, data, root) {
  var i5704 = root || request.c( '_Project.Scripts.Ice.IceBulletHit' )
  var i5705 = data
  i5704.freezeSeconds = i5705[0]
  return i5704
}

Deserializers["_Project.Scripts.Ricochet.RicochetPayload"] = function (request, data, root) {
  var i5706 = root || request.c( '_Project.Scripts.Ricochet.RicochetPayload' )
  var i5707 = data
  request.r(i5707[0], i5707[1], 0, i5706, 'roundPrefab')
  i5706.speed = i5707[2]
  i5706.lifetimeSeconds = i5707[3]
  i5706.bounceOffsetMinDegrees = i5707[4]
  i5706.bounceOffsetMaxDegrees = i5707[5]
  return i5706
}

Deserializers["_Project.Scripts.Ricochet.RicochetRound"] = function (request, data, root) {
  var i5708 = root || request.c( '_Project.Scripts.Ricochet.RicochetRound' )
  var i5709 = data
  i5708.radius = i5709[0]
  var i5711 = i5709[1]
  var i5710 = []
  for(var i = 0; i < i5711.length; i += 2) {
  request.r(i5711[i + 0], i5711[i + 1], 2, i5710, '')
  }
  i5708.trails = i5710
  return i5708
}

Deserializers["_Project.Scripts.Bomb.BombBody"] = function (request, data, root) {
  var i5712 = root || request.c( '_Project.Scripts.Bomb.BombBody' )
  var i5713 = data
  i5712.motionKind = i5713[0]
  i5712.launchDelaySeconds = i5713[1]
  i5712.launchSpeed = i5713[2]
  i5712.launchDirection = new pc.Vec2( i5713[3], i5713[4] )
  i5712.arcMinAngleDegrees = i5713[5]
  i5712.arcMaxAngleDegrees = i5713[6]
  i5712.arcSpeedJitter = i5713[7]
  i5712.arcCurveAcceleration = i5713[8]
  i5712.spawnSpinDegrees = i5713[9]
  i5712.graphicForwardOffsetDegrees = i5713[10]
  i5712.detonationMode = i5713[11]
  i5712.triggers = i5713[12]
  i5712.canExplode = !!i5713[13]
  i5712.impactSurfaces = UnityEngine.LayerMask.FromIntegerValue( i5713[14] )
  i5712.armingSurfaces = UnityEngine.LayerMask.FromIntegerValue( i5713[15] )
  i5712.impactImpulse = i5713[16]
  i5712.detonateWhileHeld = !!i5713[17]
  i5712.selfDetonateSeconds = i5713[18]
  i5712.maximumFuseSeconds = i5713[19]
  i5712.maxHp = i5713[20]
  i5712.acceptsProjectileDamage = !!i5713[21]
  i5712.acceptsExplosionDamage = !!i5713[22]
  i5712.vanishesWhenChained = !!i5713[23]
  i5712.acceptsMeleeDamage = !!i5713[24]
  i5712.acceptsAtomicDamage = !!i5713[25]
  i5712.collidesWithRicochet = !!i5713[26]
  i5712.isAtomic = !!i5713[27]
  i5712.fuseSeconds = i5713[28]
  i5712.blastRadius = i5713[29]
  i5712.actorBlastRadius = i5713[30]
  i5712.damage = i5713[31]
  i5712.damageArea = new pc.Vec2( i5713[32], i5713[33] )
  i5712.damagesTiles = !!i5713[34]
  i5712.damagesActors = !!i5713[35]
  i5712.affectsBreakables = !!i5713[36]
  i5712.damageLayers = UnityEngine.LayerMask.FromIntegerValue( i5713[37] )
  i5712.knockbackImpulse = i5713[38]
  request.r(i5713[39], i5713[40], 0, i5712, 'explosionVfx')
  i5712.vfxLifetime = i5713[41]
  var i5715 = i5713[42]
  var i5714 = []
  for(var i = 0; i < i5715.length; i += 2) {
  request.r(i5715[i + 0], i5715[i + 1], 2, i5714, '')
  }
  i5712.explodeClips = i5714
  i5712.explodeVolume = i5713[43]
  request.r(i5713[44], i5713[45], 0, i5712, 'startClip')
  i5712.startVolume = i5713[46]
  request.r(i5713[47], i5713[48], 0, i5712, 'fuseStartClip')
  i5712.fuseStartVolume = i5713[49]
  request.r(i5713[50], i5713[51], 0, i5712, 'graphic')
  i5712.cameraShakeMagnitude = i5713[52]
  i5712.analyticsId = i5713[53]
  return i5712
}

Deserializers["_Project.Scripts.Bomb.BombFrameBlink"] = function (request, data, root) {
  var i5716 = root || request.c( '_Project.Scripts.Bomb.BombFrameBlink' )
  var i5717 = data
  request.r(i5717[0], i5717[1], 0, i5716, 'target')
  request.r(i5717[2], i5717[3], 0, i5716, 'restFrame')
  request.r(i5717[4], i5717[5], 0, i5716, 'blinkFrame')
  i5716.intervalSeconds = i5717[6]
  return i5716
}

Deserializers["_Project.Scripts.Bomb.BombTriggeredFrame"] = function (request, data, root) {
  var i5718 = root || request.c( '_Project.Scripts.Bomb.BombTriggeredFrame' )
  var i5719 = data
  request.r(i5719[0], i5719[1], 0, i5718, 'target')
  request.r(i5719[2], i5719[3], 0, i5718, 'triggeredFrame')
  return i5718
}

Deserializers["_Project.Scripts.Breakable.BreakableBody"] = function (request, data, root) {
  var i5720 = root || request.c( '_Project.Scripts.Breakable.BreakableBody' )
  var i5721 = data
  i5720.immunity = i5721[0]
  request.r(i5721[1], i5721[2], 0, i5720, 'breakSound')
  i5720.breakVolume = i5721[3]
  return i5720
}

Deserializers["_Project.Scripts.Breakable.BreakablePiece"] = function (request, data, root) {
  var i5722 = root || request.c( '_Project.Scripts.Breakable.BreakablePiece' )
  var i5723 = data
  i5722.copyIndex = i5723[0]
  return i5722
}

Deserializers["Sandbox.Equipment.EquipmentBody"] = function (request, data, root) {
  var i5724 = root || request.c( 'Sandbox.Equipment.EquipmentBody' )
  var i5725 = data
  i5724.slot = i5725[0]
  i5724.protection = i5725[1]
  i5724.sortingOffset = i5725[2]
  var i5727 = i5725[3]
  var i5726 = []
  for(var i = 0; i < i5727.length; i += 2) {
  request.r(i5727[i + 0], i5727[i + 1], 2, i5726, '')
  }
  i5724.equipClips = i5726
  i5724.equipVolume = i5725[4]
  i5724.analyticsId = i5725[5]
  return i5724
}

Deserializers["_Project.Scripts.World.PlacedTile"] = function (request, data, root) {
  var i5728 = root || request.c( '_Project.Scripts.World.PlacedTile' )
  var i5729 = data
  return i5728
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i5730 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i5731 = data
  i5730.pivot = new pc.Vec2( i5731[0], i5731[1] )
  i5730.anchorMin = new pc.Vec2( i5731[2], i5731[3] )
  i5730.anchorMax = new pc.Vec2( i5731[4], i5731[5] )
  i5730.sizeDelta = new pc.Vec2( i5731[6], i5731[7] )
  i5730.anchoredPosition3D = new pc.Vec3( i5731[8], i5731[9], i5731[10] )
  i5730.rotation = new pc.Quat(i5731[11], i5731[12], i5731[13], i5731[14])
  i5730.scale = new pc.Vec3( i5731[15], i5731[16], i5731[17] )
  return i5730
}

Deserializers["_Project.Scripts.Tutorial.TutorialPanelView"] = function (request, data, root) {
  var i5732 = root || request.c( '_Project.Scripts.Tutorial.TutorialPanelView' )
  var i5733 = data
  request.r(i5733[0], i5733[1], 0, i5732, 'target')
  request.r(i5733[2], i5733[3], 0, i5732, 'content')
  request.r(i5733[4], i5733[5], 0, i5732, 'handPointer')
  i5732.handTipOffset = new pc.Vec2( i5733[6], i5733[7] )
  i5732.tapPulseSeconds = i5733[8]
  i5732.tapPulseScale = i5733[9]
  i5732.holdDragFadeSeconds = i5733[10]
  i5732.holdDragPressSeconds = i5733[11]
  i5732.holdDragHoldSeconds = i5733[12]
  i5732.holdDragMoveSeconds = i5733[13]
  i5732.holdDragPauseSeconds = i5733[14]
  i5732.holdDragPressScale = i5733[15]
  i5732.easeCurve = new pc.AnimationCurve( { keys_flow: i5733[16] } )
  i5732.portraitNotchOffset = i5733[17]
  return i5732
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i5734 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i5735 = data
  i5734.cullTransparentMesh = !!i5735[0]
  return i5734
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i5736 = root || request.c( 'UnityEngine.UI.Image' )
  var i5737 = data
  request.r(i5737[0], i5737[1], 0, i5736, 'm_Sprite')
  i5736.m_Type = i5737[2]
  i5736.m_PreserveAspect = !!i5737[3]
  i5736.m_FillCenter = !!i5737[4]
  i5736.m_FillMethod = i5737[5]
  i5736.m_FillAmount = i5737[6]
  i5736.m_FillClockwise = !!i5737[7]
  i5736.m_FillOrigin = i5737[8]
  i5736.m_UseSpriteMesh = !!i5737[9]
  i5736.m_PixelsPerUnitMultiplier = i5737[10]
  request.r(i5737[11], i5737[12], 0, i5736, 'm_Material')
  i5736.m_Maskable = !!i5737[13]
  i5736.m_Color = new pc.Color(i5737[14], i5737[15], i5737[16], i5737[17])
  i5736.m_RaycastTarget = !!i5737[18]
  i5736.m_RaycastPadding = new pc.Vec4( i5737[19], i5737[20], i5737[21], i5737[22] )
  return i5736
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i5738 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i5739 = data
  i5738.m_hasFontAssetChanged = !!i5739[0]
  request.r(i5739[1], i5739[2], 0, i5738, 'm_baseMaterial')
  i5738.m_maskOffset = new pc.Vec4( i5739[3], i5739[4], i5739[5], i5739[6] )
  i5738.m_text = i5739[7]
  i5738.m_isRightToLeft = !!i5739[8]
  request.r(i5739[9], i5739[10], 0, i5738, 'm_fontAsset')
  request.r(i5739[11], i5739[12], 0, i5738, 'm_sharedMaterial')
  var i5741 = i5739[13]
  var i5740 = []
  for(var i = 0; i < i5741.length; i += 2) {
  request.r(i5741[i + 0], i5741[i + 1], 2, i5740, '')
  }
  i5738.m_fontSharedMaterials = i5740
  request.r(i5739[14], i5739[15], 0, i5738, 'm_fontMaterial')
  var i5743 = i5739[16]
  var i5742 = []
  for(var i = 0; i < i5743.length; i += 2) {
  request.r(i5743[i + 0], i5743[i + 1], 2, i5742, '')
  }
  i5738.m_fontMaterials = i5742
  i5738.m_fontColor32 = UnityEngine.Color32.ConstructColor(i5739[17], i5739[18], i5739[19], i5739[20])
  i5738.m_fontColor = new pc.Color(i5739[21], i5739[22], i5739[23], i5739[24])
  i5738.m_enableVertexGradient = !!i5739[25]
  i5738.m_colorMode = i5739[26]
  i5738.m_fontColorGradient = request.d('TMPro.VertexGradient', i5739[27], i5738.m_fontColorGradient)
  request.r(i5739[28], i5739[29], 0, i5738, 'm_fontColorGradientPreset')
  request.r(i5739[30], i5739[31], 0, i5738, 'm_spriteAsset')
  i5738.m_tintAllSprites = !!i5739[32]
  request.r(i5739[33], i5739[34], 0, i5738, 'm_StyleSheet')
  i5738.m_TextStyleHashCode = i5739[35]
  i5738.m_overrideHtmlColors = !!i5739[36]
  i5738.m_faceColor = UnityEngine.Color32.ConstructColor(i5739[37], i5739[38], i5739[39], i5739[40])
  i5738.m_fontSize = i5739[41]
  i5738.m_fontSizeBase = i5739[42]
  i5738.m_fontWeight = i5739[43]
  i5738.m_enableAutoSizing = !!i5739[44]
  i5738.m_fontSizeMin = i5739[45]
  i5738.m_fontSizeMax = i5739[46]
  i5738.m_fontStyle = i5739[47]
  i5738.m_HorizontalAlignment = i5739[48]
  i5738.m_VerticalAlignment = i5739[49]
  i5738.m_textAlignment = i5739[50]
  i5738.m_characterSpacing = i5739[51]
  i5738.m_wordSpacing = i5739[52]
  i5738.m_lineSpacing = i5739[53]
  i5738.m_lineSpacingMax = i5739[54]
  i5738.m_paragraphSpacing = i5739[55]
  i5738.m_charWidthMaxAdj = i5739[56]
  i5738.m_TextWrappingMode = i5739[57]
  i5738.m_wordWrappingRatios = i5739[58]
  i5738.m_overflowMode = i5739[59]
  request.r(i5739[60], i5739[61], 0, i5738, 'm_linkedTextComponent')
  request.r(i5739[62], i5739[63], 0, i5738, 'parentLinkedComponent')
  i5738.m_enableKerning = !!i5739[64]
  var i5745 = i5739[65]
  var i5744 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i5745.length; i += 1) {
    i5744.add(i5745[i + 0]);
  }
  i5738.m_ActiveFontFeatures = i5744
  i5738.m_enableExtraPadding = !!i5739[66]
  i5738.checkPaddingRequired = !!i5739[67]
  i5738.m_isRichText = !!i5739[68]
  i5738.m_parseCtrlCharacters = !!i5739[69]
  i5738.m_isOrthographic = !!i5739[70]
  i5738.m_isCullingEnabled = !!i5739[71]
  i5738.m_horizontalMapping = i5739[72]
  i5738.m_verticalMapping = i5739[73]
  i5738.m_uvLineOffset = i5739[74]
  i5738.m_geometrySortingOrder = i5739[75]
  i5738.m_IsTextObjectScaleStatic = !!i5739[76]
  i5738.m_VertexBufferAutoSizeReduction = !!i5739[77]
  i5738.m_useMaxVisibleDescender = !!i5739[78]
  i5738.m_pageToDisplay = i5739[79]
  i5738.m_margin = new pc.Vec4( i5739[80], i5739[81], i5739[82], i5739[83] )
  i5738.m_isUsingLegacyAnimationComponent = !!i5739[84]
  i5738.m_isVolumetricText = !!i5739[85]
  request.r(i5739[86], i5739[87], 0, i5738, 'm_Material')
  i5738.m_EmojiFallbackSupport = !!i5739[88]
  i5738.m_Maskable = !!i5739[89]
  i5738.m_Color = new pc.Color(i5739[90], i5739[91], i5739[92], i5739[93])
  i5738.m_RaycastTarget = !!i5739[94]
  i5738.m_RaycastPadding = new pc.Vec4( i5739[95], i5739[96], i5739[97], i5739[98] )
  return i5738
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i5746 = root || request.c( 'TMPro.VertexGradient' )
  var i5747 = data
  i5746.topLeft = new pc.Color(i5747[0], i5747[1], i5747[2], i5747[3])
  i5746.topRight = new pc.Color(i5747[4], i5747[5], i5747[6], i5747[7])
  i5746.bottomLeft = new pc.Color(i5747[8], i5747[9], i5747[10], i5747[11])
  i5746.bottomRight = new pc.Color(i5747[12], i5747[13], i5747[14], i5747[15])
  return i5746
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i5750 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i5751 = data
  i5750.name = i5751[0]
  i5750.index = i5751[1]
  i5750.startup = !!i5751[2]
  return i5750
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i5752 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i5753 = data
  i5752.aspect = i5753[0]
  i5752.orthographic = !!i5753[1]
  i5752.orthographicSize = i5753[2]
  i5752.backgroundColor = new pc.Color(i5753[3], i5753[4], i5753[5], i5753[6])
  i5752.nearClipPlane = i5753[7]
  i5752.farClipPlane = i5753[8]
  i5752.fieldOfView = i5753[9]
  i5752.depth = i5753[10]
  i5752.clearFlags = i5753[11]
  i5752.cullingMask = i5753[12]
  i5752.rect = i5753[13]
  request.r(i5753[14], i5753[15], 0, i5752, 'targetTexture')
  i5752.usePhysicalProperties = !!i5753[16]
  i5752.focalLength = i5753[17]
  i5752.sensorSize = new pc.Vec2( i5753[18], i5753[19] )
  i5752.lensShift = new pc.Vec2( i5753[20], i5753[21] )
  i5752.gateFit = i5753[22]
  i5752.commandBufferCount = i5753[23]
  i5752.cameraType = i5753[24]
  i5752.enabled = !!i5753[25]
  return i5752
}

Deserializers["_Project.Scripts.Bomb.CameraShake"] = function (request, data, root) {
  var i5754 = root || request.c( '_Project.Scripts.Bomb.CameraShake' )
  var i5755 = data
  return i5754
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i5756 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i5757 = data
  request.r(i5757[0], i5757[1], 0, i5756, 'm_FirstSelected')
  i5756.m_sendNavigationEvents = !!i5757[2]
  i5756.m_DragThreshold = i5757[3]
  return i5756
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i5758 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i5759 = data
  i5758.m_HorizontalAxis = i5759[0]
  i5758.m_VerticalAxis = i5759[1]
  i5758.m_SubmitButton = i5759[2]
  i5758.m_CancelButton = i5759[3]
  i5758.m_InputActionsPerSecond = i5759[4]
  i5758.m_RepeatDelay = i5759[5]
  i5758.m_ForceModuleActive = !!i5759[6]
  i5758.m_SendPointerHoverToParent = !!i5759[7]
  return i5758
}

Deserializers["Sandbox.Core.CharacterTickSystem"] = function (request, data, root) {
  var i5760 = root || request.c( 'Sandbox.Core.CharacterTickSystem' )
  var i5761 = data
  return i5760
}

Deserializers["_Project.Scripts.Bomb.BlastQueueRunner"] = function (request, data, root) {
  var i5762 = root || request.c( '_Project.Scripts.Bomb.BlastQueueRunner' )
  var i5763 = data
  return i5762
}

Deserializers["Sandbox.Combat.BloodFx"] = function (request, data, root) {
  var i5764 = root || request.c( 'Sandbox.Combat.BloodFx' )
  var i5765 = data
  request.r(i5765[0], i5765[1], 0, i5764, 'prefab')
  i5764.capacity = i5765[2]
  i5764.lifetime = i5765[3]
  return i5764
}

Deserializers["_Project.Scripts.World.PlacedTileGrid"] = function (request, data, root) {
  var i5766 = root || request.c( '_Project.Scripts.World.PlacedTileGrid' )
  var i5767 = data
  request.r(i5767[0], i5767[1], 0, i5766, 'placement')
  request.r(i5767[2], i5767[3], 0, i5766, 'eraseTool')
  request.r(i5767[4], i5767[5], 0, i5766, 'tileRoot')
  return i5766
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i5768 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i5769 = data
  request.r(i5769[0], i5769[1], 0, i5768, 'clip')
  request.r(i5769[2], i5769[3], 0, i5768, 'outputAudioMixerGroup')
  i5768.playOnAwake = !!i5769[4]
  i5768.loop = !!i5769[5]
  i5768.time = i5769[6]
  i5768.volume = i5769[7]
  i5768.pitch = i5769[8]
  i5768.enabled = !!i5769[9]
  return i5768
}

Deserializers["Sandbox.Interaction.PointerGestureInput"] = function (request, data, root) {
  var i5770 = root || request.c( 'Sandbox.Interaction.PointerGestureInput' )
  var i5771 = data
  i5770.holdSeconds = i5771[0]
  i5770.dragThreshold = i5771[1]
  return i5770
}

Deserializers["Sandbox.Interaction.DragController"] = function (request, data, root) {
  var i5772 = root || request.c( 'Sandbox.Interaction.DragController' )
  var i5773 = data
  request.r(i5773[0], i5773[1], 0, i5772, 'cam')
  i5772.proxyMass = i5773[2]
  i5772.throwSpeedDivisor = i5773[3]
  i5772.referenceOrthographicSize = i5773[4]
  return i5772
}

Deserializers["_Project.Scripts.Interaction.CameraPanController"] = function (request, data, root) {
  var i5774 = root || request.c( '_Project.Scripts.Interaction.CameraPanController' )
  var i5775 = data
  request.r(i5775[0], i5775[1], 0, i5774, 'cam')
  request.r(i5775[2], i5775[3], 0, i5774, 'panTransform')
  i5774.panMin = new pc.Vec2( i5775[4], i5775[5] )
  i5774.panMax = new pc.Vec2( i5775[6], i5775[7] )
  i5774.smoothTime = i5775[8]
  return i5774
}

Deserializers["Sandbox.Character.CharacterPlacementController"] = function (request, data, root) {
  var i5776 = root || request.c( 'Sandbox.Character.CharacterPlacementController' )
  var i5777 = data
  request.r(i5777[0], i5777[1], 0, i5776, 'cam')
  request.r(i5777[2], i5777[3], 0, i5776, 'armedPrefab')
  i5776.armedKind = i5777[4]
  request.r(i5777[5], i5777[6], 0, i5776, 'placeSound')
  i5776.placeVolume = i5777[7]
  request.r(i5777[8], i5777[9], 0, i5776, 'audioSource')
  request.r(i5777[10], i5777[11], 0, i5776, 'spawnEffectPrefab')
  i5776.spawnEffectLifetime = i5777[12]
  request.r(i5777[13], i5777[14], 0, i5776, 'characterRoot')
  request.r(i5777[15], i5777[16], 0, i5776, 'itemRoot')
  request.r(i5777[17], i5777[18], 0, i5776, 'eraseTool')
  request.r(i5777[19], i5777[20], 0, i5776, 'ropeTool')
  return i5776
}

Deserializers["_Project.Scripts.World.EraseTool"] = function (request, data, root) {
  var i5778 = root || request.c( '_Project.Scripts.World.EraseTool' )
  var i5779 = data
  request.r(i5779[0], i5779[1], 0, i5778, 'drag')
  return i5778
}

Deserializers["_Project.Scripts.Rope.RopeTool"] = function (request, data, root) {
  var i5780 = root || request.c( '_Project.Scripts.Rope.RopeTool' )
  var i5781 = data
  request.r(i5781[0], i5781[1], 0, i5780, 'ropeSprite')
  request.r(i5781[2], i5781[3], 0, i5780, 'anchorSprite')
  request.r(i5781[4], i5781[5], 0, i5780, 'spriteMaterial')
  request.r(i5781[6], i5781[7], 0, i5780, 'root')
  return i5780
}

Deserializers["_Project.Scripts.CameraRig.CameraZoomController"] = function (request, data, root) {
  var i5782 = root || request.c( '_Project.Scripts.CameraRig.CameraZoomController' )
  var i5783 = data
  i5782.minOrthographicSize = i5783[0]
  i5782.maxOrthographicSize = i5783[1]
  request.r(i5783[2], i5783[3], 0, i5782, 'targetCamera')
  request.r(i5783[4], i5783[5], 0, i5782, 'zoomInput')
  return i5782
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i5784 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i5785 = data
  i5784.planeDistance = i5785[0]
  i5784.referencePixelsPerUnit = i5785[1]
  i5784.isFallbackOverlay = !!i5785[2]
  i5784.renderMode = i5785[3]
  i5784.renderOrder = i5785[4]
  i5784.sortingLayerName = i5785[5]
  i5784.sortingOrder = i5785[6]
  i5784.scaleFactor = i5785[7]
  request.r(i5785[8], i5785[9], 0, i5784, 'worldCamera')
  i5784.overrideSorting = !!i5785[10]
  i5784.pixelPerfect = !!i5785[11]
  i5784.targetDisplay = i5785[12]
  i5784.overridePixelPerfect = !!i5785[13]
  i5784.enabled = !!i5785[14]
  return i5784
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i5786 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i5787 = data
  i5786.m_UiScaleMode = i5787[0]
  i5786.m_ReferencePixelsPerUnit = i5787[1]
  i5786.m_ScaleFactor = i5787[2]
  i5786.m_ReferenceResolution = new pc.Vec2( i5787[3], i5787[4] )
  i5786.m_ScreenMatchMode = i5787[5]
  i5786.m_MatchWidthOrHeight = i5787[6]
  i5786.m_PhysicalUnit = i5787[7]
  i5786.m_FallbackScreenDPI = i5787[8]
  i5786.m_DefaultSpriteDPI = i5787[9]
  i5786.m_DynamicPixelsPerUnit = i5787[10]
  i5786.m_PresetInfoIsWorld = !!i5787[11]
  return i5786
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i5788 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i5789 = data
  i5788.m_IgnoreReversedGraphics = !!i5789[0]
  i5788.m_BlockingObjects = i5789[1]
  i5788.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i5789[2] )
  return i5788
}

Deserializers["N99.Playable.N99Layout"] = function (request, data, root) {
  var i5790 = root || request.c( 'N99.Playable.N99Layout' )
  var i5791 = data
  request.r(i5791[0], i5791[1], 0, i5790, 'scaler')
  request.r(i5791[2], i5791[3], 0, i5790, 'worldCamera')
  request.r(i5791[4], i5791[5], 0, i5790, 'paletteRoot')
  request.r(i5791[6], i5791[7], 0, i5790, 'categoryPane')
  request.r(i5791[8], i5791[9], 0, i5790, 'categoryContent')
  request.r(i5791[10], i5791[11], 0, i5790, 'itemPane')
  request.r(i5791[12], i5791[13], 0, i5790, 'itemViewport')
  request.r(i5791[14], i5791[15], 0, i5790, 'itemScroll')
  request.r(i5791[16], i5791[17], 0, i5790, 'itemContent')
  request.r(i5791[18], i5791[19], 0, i5790, 'scrollbar')
  request.r(i5791[20], i5791[21], 0, i5790, 'buttonColumn')
  request.r(i5791[22], i5791[23], 0, i5790, 'grid')
  request.r(i5791[24], i5791[25], 0, i5790, 'palette')
  request.r(i5791[26], i5791[27], 0, i5790, 'zoomSlider')
  request.r(i5791[28], i5791[29], 0, i5790, 'safeArea')
  i5790.portraitPanelHeight = i5791[30]
  i5790.portraitToolRow = i5791[31]
  i5790.portraitTabRow = i5791[32]
  i5790.portraitTopInset = i5791[33]
  i5790.portraitTopButtonsDrop = i5791[34]
  i5790.cell = i5791[35]
  i5790.spacing = i5791[36]
  i5790.padding = new pc.Vec4( i5791[37], i5791[38], i5791[39], i5791[40] )
  return i5790
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i5792 = root || request.c( 'UnityEngine.UI.Slider' )
  var i5793 = data
  request.r(i5793[0], i5793[1], 0, i5792, 'm_FillRect')
  request.r(i5793[2], i5793[3], 0, i5792, 'm_HandleRect')
  i5792.m_Direction = i5793[4]
  i5792.m_MinValue = i5793[5]
  i5792.m_MaxValue = i5793[6]
  i5792.m_WholeNumbers = !!i5793[7]
  i5792.m_Value = i5793[8]
  i5792.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i5793[9], i5792.m_OnValueChanged)
  i5792.m_Navigation = request.d('UnityEngine.UI.Navigation', i5793[10], i5792.m_Navigation)
  i5792.m_Transition = i5793[11]
  i5792.m_Colors = request.d('UnityEngine.UI.ColorBlock', i5793[12], i5792.m_Colors)
  i5792.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i5793[13], i5792.m_SpriteState)
  i5792.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i5793[14], i5792.m_AnimationTriggers)
  i5792.m_Interactable = !!i5793[15]
  request.r(i5793[16], i5793[17], 0, i5792, 'm_TargetGraphic')
  return i5792
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i5794 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i5795 = data
  i5794.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i5795[0], i5794.m_PersistentCalls)
  return i5794
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i5796 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i5797 = data
  var i5799 = i5797[0]
  var i5798 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i5799.length; i += 1) {
    i5798.add(request.d('UnityEngine.Events.PersistentCall', i5799[i + 0]));
  }
  i5796.m_Calls = i5798
  return i5796
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i5802 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i5803 = data
  request.r(i5803[0], i5803[1], 0, i5802, 'm_Target')
  i5802.m_TargetAssemblyTypeName = i5803[2]
  i5802.m_MethodName = i5803[3]
  i5802.m_Mode = i5803[4]
  i5802.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i5803[5], i5802.m_Arguments)
  i5802.m_CallState = i5803[6]
  return i5802
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i5804 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i5805 = data
  i5804.m_Mode = i5805[0]
  i5804.m_WrapAround = !!i5805[1]
  request.r(i5805[2], i5805[3], 0, i5804, 'm_SelectOnUp')
  request.r(i5805[4], i5805[5], 0, i5804, 'm_SelectOnDown')
  request.r(i5805[6], i5805[7], 0, i5804, 'm_SelectOnLeft')
  request.r(i5805[8], i5805[9], 0, i5804, 'm_SelectOnRight')
  return i5804
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i5806 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i5807 = data
  i5806.m_NormalColor = new pc.Color(i5807[0], i5807[1], i5807[2], i5807[3])
  i5806.m_HighlightedColor = new pc.Color(i5807[4], i5807[5], i5807[6], i5807[7])
  i5806.m_PressedColor = new pc.Color(i5807[8], i5807[9], i5807[10], i5807[11])
  i5806.m_SelectedColor = new pc.Color(i5807[12], i5807[13], i5807[14], i5807[15])
  i5806.m_DisabledColor = new pc.Color(i5807[16], i5807[17], i5807[18], i5807[19])
  i5806.m_ColorMultiplier = i5807[20]
  i5806.m_FadeDuration = i5807[21]
  return i5806
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i5808 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i5809 = data
  request.r(i5809[0], i5809[1], 0, i5808, 'm_HighlightedSprite')
  request.r(i5809[2], i5809[3], 0, i5808, 'm_PressedSprite')
  request.r(i5809[4], i5809[5], 0, i5808, 'm_SelectedSprite')
  request.r(i5809[6], i5809[7], 0, i5808, 'm_DisabledSprite')
  return i5808
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i5810 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i5811 = data
  i5810.m_NormalTrigger = i5811[0]
  i5810.m_HighlightedTrigger = i5811[1]
  i5810.m_PressedTrigger = i5811[2]
  i5810.m_SelectedTrigger = i5811[3]
  i5810.m_DisabledTrigger = i5811[4]
  return i5810
}

Deserializers["_Project.Scripts.CameraRig.UI.ZoomSliderInput"] = function (request, data, root) {
  var i5812 = root || request.c( '_Project.Scripts.CameraRig.UI.ZoomSliderInput' )
  var i5813 = data
  request.r(i5813[0], i5813[1], 0, i5812, 'slider')
  i5812.zoomSmoothFactor = i5813[2]
  return i5812
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i5814 = root || request.c( 'UnityEngine.UI.Button' )
  var i5815 = data
  i5814.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i5815[0], i5814.m_OnClick)
  i5814.m_Navigation = request.d('UnityEngine.UI.Navigation', i5815[1], i5814.m_Navigation)
  i5814.m_Transition = i5815[2]
  i5814.m_Colors = request.d('UnityEngine.UI.ColorBlock', i5815[3], i5814.m_Colors)
  i5814.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i5815[4], i5814.m_SpriteState)
  i5814.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i5815[5], i5814.m_AnimationTriggers)
  i5814.m_Interactable = !!i5815[6]
  request.r(i5815[7], i5815[8], 0, i5814, 'm_TargetGraphic')
  return i5814
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i5816 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i5817 = data
  i5816.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i5817[0], i5816.m_PersistentCalls)
  return i5816
}

Deserializers["N99.Playable.ButtonPressEffect"] = function (request, data, root) {
  var i5818 = root || request.c( 'N99.Playable.ButtonPressEffect' )
  var i5819 = data
  request.r(i5819[0], i5819[1], 0, i5818, 'target')
  i5818.pressedScale = i5819[2]
  i5818.pressDuration = i5819[3]
  i5818.releaseDuration = i5819[4]
  return i5818
}

Deserializers["_Project.Scripts.Palette.UI.PalettePanelController"] = function (request, data, root) {
  var i5820 = root || request.c( '_Project.Scripts.Palette.UI.PalettePanelController' )
  var i5821 = data
  request.r(i5821[0], i5821[1], 0, i5820, 'placement')
  var i5823 = i5821[2]
  var i5822 = new (System.Collections.Generic.List$1(Bridge.ns('_Project.Scripts.Palette.UI.PaletteTab')))
  for(var i = 0; i < i5823.length; i += 1) {
    i5822.add(request.d('_Project.Scripts.Palette.UI.PaletteTab', i5823[i + 0]));
  }
  i5820.tabs = i5822
  request.r(i5821[3], i5821[4], 0, i5820, 'grid')
  i5820.activeTab = i5821[5]
  return i5820
}

Deserializers["_Project.Scripts.Palette.UI.PaletteTab"] = function (request, data, root) {
  var i5826 = root || request.c( '_Project.Scripts.Palette.UI.PaletteTab' )
  var i5827 = data
  i5826.categoryId = i5827[0]
  request.r(i5827[1], i5827[2], 0, i5826, 'tabButton')
  request.r(i5827[3], i5827[4], 0, i5826, 'selectionOutline')
  var i5829 = i5827[5]
  var i5828 = new (System.Collections.Generic.List$1(Bridge.ns('_Project.Scripts.Palette.UI.PaletteCell')))
  for(var i = 0; i < i5829.length; i += 1) {
    i5828.add(request.d('_Project.Scripts.Palette.UI.PaletteCell', i5829[i + 0]));
  }
  i5826.cells = i5828
  return i5826
}

Deserializers["_Project.Scripts.Palette.UI.PaletteCell"] = function (request, data, root) {
  var i5832 = root || request.c( '_Project.Scripts.Palette.UI.PaletteCell' )
  var i5833 = data
  i5832.displayName = i5833[0]
  i5832.kind = i5833[1]
  request.r(i5833[2], i5833[3], 0, i5832, 'prefab')
  request.r(i5833[4], i5833[5], 0, i5832, 'icon')
  request.r(i5833[6], i5833[7], 0, i5832, 'button')
  request.r(i5833[8], i5833[9], 0, i5832, 'selectedOutline')
  request.r(i5833[10], i5833[11], 0, i5832, 'rect')
  return i5832
}

Deserializers["N99.Playable.N99PaletteTools"] = function (request, data, root) {
  var i5834 = root || request.c( 'N99.Playable.N99PaletteTools' )
  var i5835 = data
  request.r(i5835[0], i5835[1], 0, i5834, 'palette')
  request.r(i5835[2], i5835[3], 0, i5834, 'placement')
  request.r(i5835[4], i5835[5], 0, i5834, 'layout')
  request.r(i5835[6], i5835[7], 0, i5834, 'slidingRoot')
  request.r(i5835[8], i5835[9], 0, i5834, 'paletteRoot')
  request.r(i5835[10], i5835[11], 0, i5834, 'toggleButton')
  request.r(i5835[12], i5835[13], 0, i5834, 'modeButton')
  request.r(i5835[14], i5835[15], 0, i5834, 'modeFill')
  var i5837 = i5835[16]
  var i5836 = []
  for(var i = 0; i < i5837.length; i += 2) {
  request.r(i5837[i + 0], i5837[i + 1], 2, i5836, '')
  }
  i5834.inertButtons = i5836
  i5834.slideSeconds = i5835[17]
  i5834.activeFill = new pc.Color(i5835[18], i5835[19], i5835[20], i5835[21])
  request.r(i5835[22], i5835[23], 0, i5834, 'eraseTool')
  request.r(i5835[24], i5835[25], 0, i5834, 'eraseButton')
  request.r(i5835[26], i5835[27], 0, i5834, 'eraseFill')
  request.r(i5835[28], i5835[29], 0, i5834, 'resetButton')
  request.r(i5835[30], i5835[31], 0, i5834, 'ropeTool')
  request.r(i5835[32], i5835[33], 0, i5834, 'ropeButton')
  request.r(i5835[34], i5835[35], 0, i5834, 'ropeFill')
  return i5834
}

Deserializers["UnityEngine.UI.ScrollRect"] = function (request, data, root) {
  var i5840 = root || request.c( 'UnityEngine.UI.ScrollRect' )
  var i5841 = data
  request.r(i5841[0], i5841[1], 0, i5840, 'm_Content')
  i5840.m_Horizontal = !!i5841[2]
  i5840.m_Vertical = !!i5841[3]
  i5840.m_MovementType = i5841[4]
  i5840.m_Elasticity = i5841[5]
  i5840.m_Inertia = !!i5841[6]
  i5840.m_DecelerationRate = i5841[7]
  i5840.m_ScrollSensitivity = i5841[8]
  request.r(i5841[9], i5841[10], 0, i5840, 'm_Viewport')
  request.r(i5841[11], i5841[12], 0, i5840, 'm_HorizontalScrollbar')
  request.r(i5841[13], i5841[14], 0, i5840, 'm_VerticalScrollbar')
  i5840.m_HorizontalScrollbarVisibility = i5841[15]
  i5840.m_VerticalScrollbarVisibility = i5841[16]
  i5840.m_HorizontalScrollbarSpacing = i5841[17]
  i5840.m_VerticalScrollbarSpacing = i5841[18]
  i5840.m_OnValueChanged = request.d('UnityEngine.UI.ScrollRect+ScrollRectEvent', i5841[19], i5840.m_OnValueChanged)
  return i5840
}

Deserializers["UnityEngine.UI.ScrollRect+ScrollRectEvent"] = function (request, data, root) {
  var i5842 = root || request.c( 'UnityEngine.UI.ScrollRect+ScrollRectEvent' )
  var i5843 = data
  i5842.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i5843[0], i5842.m_PersistentCalls)
  return i5842
}

Deserializers["UnityEngine.UI.RectMask2D"] = function (request, data, root) {
  var i5844 = root || request.c( 'UnityEngine.UI.RectMask2D' )
  var i5845 = data
  i5844.m_Padding = new pc.Vec4( i5845[0], i5845[1], i5845[2], i5845[3] )
  i5844.m_Softness = new pc.Vec2( i5845[4], i5845[5] )
  return i5844
}

Deserializers["UnityEngine.UI.VerticalLayoutGroup"] = function (request, data, root) {
  var i5846 = root || request.c( 'UnityEngine.UI.VerticalLayoutGroup' )
  var i5847 = data
  i5846.m_Spacing = i5847[0]
  i5846.m_ChildForceExpandWidth = !!i5847[1]
  i5846.m_ChildForceExpandHeight = !!i5847[2]
  i5846.m_ChildControlWidth = !!i5847[3]
  i5846.m_ChildControlHeight = !!i5847[4]
  i5846.m_ChildScaleWidth = !!i5847[5]
  i5846.m_ChildScaleHeight = !!i5847[6]
  i5846.m_ReverseArrangement = !!i5847[7]
  i5846.m_Padding = UnityEngine.RectOffset.FromPaddings(i5847[8], i5847[9], i5847[10], i5847[11])
  i5846.m_ChildAlignment = i5847[12]
  return i5846
}

Deserializers["UnityEngine.UI.ContentSizeFitter"] = function (request, data, root) {
  var i5848 = root || request.c( 'UnityEngine.UI.ContentSizeFitter' )
  var i5849 = data
  i5848.m_HorizontalFit = i5849[0]
  i5848.m_VerticalFit = i5849[1]
  return i5848
}

Deserializers["UnityEngine.UI.LayoutElement"] = function (request, data, root) {
  var i5850 = root || request.c( 'UnityEngine.UI.LayoutElement' )
  var i5851 = data
  i5850.m_IgnoreLayout = !!i5851[0]
  i5850.m_MinWidth = i5851[1]
  i5850.m_MinHeight = i5851[2]
  i5850.m_PreferredWidth = i5851[3]
  i5850.m_PreferredHeight = i5851[4]
  i5850.m_FlexibleWidth = i5851[5]
  i5850.m_FlexibleHeight = i5851[6]
  i5850.m_LayoutPriority = i5851[7]
  return i5850
}

Deserializers["_Project.Scripts.Interaction.CameraViewObstruction"] = function (request, data, root) {
  var i5852 = root || request.c( '_Project.Scripts.Interaction.CameraViewObstruction' )
  var i5853 = data
  i5852.edge = i5853[0]
  return i5852
}

Deserializers["UnityEngine.UI.Scrollbar"] = function (request, data, root) {
  var i5854 = root || request.c( 'UnityEngine.UI.Scrollbar' )
  var i5855 = data
  request.r(i5855[0], i5855[1], 0, i5854, 'm_HandleRect')
  i5854.m_Direction = i5855[2]
  i5854.m_Value = i5855[3]
  i5854.m_Size = i5855[4]
  i5854.m_NumberOfSteps = i5855[5]
  i5854.m_OnValueChanged = request.d('UnityEngine.UI.Scrollbar+ScrollEvent', i5855[6], i5854.m_OnValueChanged)
  i5854.m_Navigation = request.d('UnityEngine.UI.Navigation', i5855[7], i5854.m_Navigation)
  i5854.m_Transition = i5855[8]
  i5854.m_Colors = request.d('UnityEngine.UI.ColorBlock', i5855[9], i5854.m_Colors)
  i5854.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i5855[10], i5854.m_SpriteState)
  i5854.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i5855[11], i5854.m_AnimationTriggers)
  i5854.m_Interactable = !!i5855[12]
  request.r(i5855[13], i5855[14], 0, i5854, 'm_TargetGraphic')
  return i5854
}

Deserializers["UnityEngine.UI.Scrollbar+ScrollEvent"] = function (request, data, root) {
  var i5856 = root || request.c( 'UnityEngine.UI.Scrollbar+ScrollEvent' )
  var i5857 = data
  i5856.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i5857[0], i5856.m_PersistentCalls)
  return i5856
}

Deserializers["_Project.Scripts.Palette.UI.PaletteItemGridAdapter"] = function (request, data, root) {
  var i5858 = root || request.c( '_Project.Scripts.Palette.UI.PaletteItemGridAdapter' )
  var i5859 = data
  request.r(i5859[0], i5859[1], 0, i5858, 'scroll')
  var i5861 = i5859[2]
  var i5860 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.RectTransform')))
  for(var i = 0; i < i5861.length; i += 2) {
  request.r(i5861[i + 0], i5861[i + 1], 1, i5860, '')
  }
  i5858.cells = i5860
  return i5858
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i5864 = root || request.c( 'UnityEngine.UI.Mask' )
  var i5865 = data
  i5864.m_ShowMaskGraphic = !!i5865[0]
  return i5864
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i5866 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i5867 = data
  i5866.m_Alpha = i5867[0]
  i5866.m_Interactable = !!i5867[1]
  i5866.m_BlocksRaycasts = !!i5867[2]
  i5866.m_IgnoreParentGroups = !!i5867[3]
  i5866.enabled = !!i5867[4]
  return i5866
}

Deserializers["N99.Playable.N99TutorialRunner"] = function (request, data, root) {
  var i5868 = root || request.c( 'N99.Playable.N99TutorialRunner' )
  var i5869 = data
  request.r(i5869[0], i5869[1], 0, i5868, 'onboardingConfig')
  request.r(i5869[2], i5869[3], 0, i5868, 'referenceCanvas')
  request.r(i5869[4], i5869[5], 0, i5868, 'worldCamera')
  request.r(i5869[6], i5869[7], 0, i5868, 'palettePanel')
  request.r(i5869[8], i5869[9], 0, i5868, 'paletteGrid')
  request.r(i5869[10], i5869[11], 0, i5868, 'characterPlacement')
  request.r(i5869[12], i5869[13], 0, i5868, 'pointerGesture')
  request.r(i5869[14], i5869[15], 0, i5868, 'cameraPan')
  return i5868
}

Deserializers["N99.Playable.N99EndgameView"] = function (request, data, root) {
  var i5870 = root || request.c( 'N99.Playable.N99EndgameView' )
  var i5871 = data
  request.r(i5871[0], i5871[1], 0, i5870, 'root')
  request.r(i5871[2], i5871[3], 0, i5870, 'playNowButton')
  request.r(i5871[4], i5871[5], 0, i5870, 'pulseTarget')
  request.r(i5871[6], i5871[7], 0, i5870, 'group')
  request.r(i5871[8], i5871[9], 0, i5870, 'scaler')
  return i5870
}

Deserializers["N99.Playable.N99Playable"] = function (request, data, root) {
  var i5872 = root || request.c( 'N99.Playable.N99Playable' )
  var i5873 = data
  i5872.EndMode = i5873[0]
  i5872.ClickCount = i5873[1]
  i5872.TimeLimit = i5873[2]
  i5872.ShowEndgame = !!i5873[3]
  i5872.EndgameAutoStore = i5873[4]
  request.r(i5873[5], i5873[6], 0, i5872, 'BGM')
  request.r(i5873[7], i5873[8], 0, i5872, 'Background')
  request.r(i5873[9], i5873[10], 0, i5872, 'tutorial')
  request.r(i5873[11], i5873[12], 0, i5872, 'palette')
  request.r(i5873[13], i5873[14], 0, i5872, 'placement')
  request.r(i5873[15], i5873[16], 0, i5872, 'drag')
  request.r(i5873[17], i5873[18], 0, i5872, 'gesture')
  request.r(i5873[19], i5873[20], 0, i5872, 'endgame')
  request.r(i5873[21], i5873[22], 0, i5872, 'backgroundRenderer')
  request.r(i5873[23], i5873[24], 0, i5872, 'sfxSource')
  request.r(i5873[25], i5873[26], 0, i5872, 'musicSource')
  request.r(i5873[27], i5873[28], 0, i5872, 'clickSound')
  i5872.clickVolume = i5873[29]
  request.r(i5873[30], i5873[31], 0, i5872, 'impactSound')
  i5872.impactVolume = i5873[32]
  return i5872
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i5874 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i5875 = data
  i5874.ambientIntensity = i5875[0]
  i5874.reflectionIntensity = i5875[1]
  i5874.ambientMode = i5875[2]
  i5874.ambientLight = new pc.Color(i5875[3], i5875[4], i5875[5], i5875[6])
  i5874.ambientSkyColor = new pc.Color(i5875[7], i5875[8], i5875[9], i5875[10])
  i5874.ambientGroundColor = new pc.Color(i5875[11], i5875[12], i5875[13], i5875[14])
  i5874.ambientEquatorColor = new pc.Color(i5875[15], i5875[16], i5875[17], i5875[18])
  i5874.fogColor = new pc.Color(i5875[19], i5875[20], i5875[21], i5875[22])
  i5874.fogEndDistance = i5875[23]
  i5874.fogStartDistance = i5875[24]
  i5874.fogDensity = i5875[25]
  i5874.fog = !!i5875[26]
  request.r(i5875[27], i5875[28], 0, i5874, 'skybox')
  i5874.fogMode = i5875[29]
  var i5877 = i5875[30]
  var i5876 = []
  for(var i = 0; i < i5877.length; i += 1) {
    i5876.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i5877[i + 0]) );
  }
  i5874.lightmaps = i5876
  i5874.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i5875[31], i5874.lightProbes)
  i5874.lightmapsMode = i5875[32]
  i5874.mixedBakeMode = i5875[33]
  i5874.environmentLightingMode = i5875[34]
  i5874.ambientProbe = new pc.SphericalHarmonicsL2(i5875[35])
  request.r(i5875[36], i5875[37], 0, i5874, 'customReflection')
  request.r(i5875[38], i5875[39], 0, i5874, 'defaultReflection')
  i5874.defaultReflectionMode = i5875[40]
  i5874.defaultReflectionResolution = i5875[41]
  i5874.sunLightObjectId = i5875[42]
  i5874.pixelLightCount = i5875[43]
  i5874.defaultReflectionHDR = !!i5875[44]
  i5874.hasLightDataAsset = !!i5875[45]
  i5874.hasManualGenerate = !!i5875[46]
  return i5874
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i5880 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i5881 = data
  request.r(i5881[0], i5881[1], 0, i5880, 'lightmapColor')
  request.r(i5881[2], i5881[3], 0, i5880, 'lightmapDirection')
  request.r(i5881[4], i5881[5], 0, i5880, 'shadowMask')
  return i5880
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i5882 = root || new UnityEngine.LightProbes()
  var i5883 = data
  return i5882
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.PhysicsMaterial2D"] = function (request, data, root) {
  var i5888 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.PhysicsMaterial2D' )
  var i5889 = data
  i5888.name = i5889[0]
  i5888.bounciness = i5889[1]
  i5888.friction = i5889[2]
  return i5888
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i5890 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i5891 = data
  var i5893 = i5891[0]
  var i5892 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i5893.length; i += 1) {
    i5892.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i5893[i + 0]));
  }
  i5890.ShaderCompilationErrors = i5892
  i5890.name = i5891[1]
  i5890.guid = i5891[2]
  var i5895 = i5891[3]
  var i5894 = []
  for(var i = 0; i < i5895.length; i += 1) {
    i5894.push( i5895[i + 0] );
  }
  i5890.shaderDefinedKeywords = i5894
  var i5897 = i5891[4]
  var i5896 = []
  for(var i = 0; i < i5897.length; i += 1) {
    i5896.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i5897[i + 0]) );
  }
  i5890.passes = i5896
  var i5899 = i5891[5]
  var i5898 = []
  for(var i = 0; i < i5899.length; i += 1) {
    i5898.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i5899[i + 0]) );
  }
  i5890.usePasses = i5898
  var i5901 = i5891[6]
  var i5900 = []
  for(var i = 0; i < i5901.length; i += 1) {
    i5900.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i5901[i + 0]) );
  }
  i5890.defaultParameterValues = i5900
  request.r(i5891[7], i5891[8], 0, i5890, 'unityFallbackShader')
  i5890.readDepth = !!i5891[9]
  i5890.hasDepthOnlyPass = !!i5891[10]
  i5890.isCreatedByShaderGraph = !!i5891[11]
  i5890.disableBatching = !!i5891[12]
  i5890.compiled = !!i5891[13]
  return i5890
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i5904 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i5905 = data
  i5904.shaderName = i5905[0]
  i5904.errorMessage = i5905[1]
  return i5904
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i5910 = root || new pc.UnityShaderPass()
  var i5911 = data
  i5910.id = i5911[0]
  i5910.subShaderIndex = i5911[1]
  i5910.name = i5911[2]
  i5910.passType = i5911[3]
  i5910.grabPassTextureName = i5911[4]
  i5910.usePass = !!i5911[5]
  i5910.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5911[6], i5910.zTest)
  i5910.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5911[7], i5910.zWrite)
  i5910.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5911[8], i5910.culling)
  i5910.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i5911[9], i5910.blending)
  i5910.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i5911[10], i5910.alphaBlending)
  i5910.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5911[11], i5910.colorWriteMask)
  i5910.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5911[12], i5910.offsetUnits)
  i5910.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5911[13], i5910.offsetFactor)
  i5910.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5911[14], i5910.stencilRef)
  i5910.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5911[15], i5910.stencilReadMask)
  i5910.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5911[16], i5910.stencilWriteMask)
  i5910.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i5911[17], i5910.stencilOp)
  i5910.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i5911[18], i5910.stencilOpFront)
  i5910.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i5911[19], i5910.stencilOpBack)
  var i5913 = i5911[20]
  var i5912 = []
  for(var i = 0; i < i5913.length; i += 1) {
    i5912.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i5913[i + 0]) );
  }
  i5910.tags = i5912
  var i5915 = i5911[21]
  var i5914 = []
  for(var i = 0; i < i5915.length; i += 1) {
    i5914.push( i5915[i + 0] );
  }
  i5910.passDefinedKeywords = i5914
  var i5917 = i5911[22]
  var i5916 = []
  for(var i = 0; i < i5917.length; i += 1) {
    i5916.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i5917[i + 0]) );
  }
  i5910.passDefinedKeywordGroups = i5916
  var i5919 = i5911[23]
  var i5918 = []
  for(var i = 0; i < i5919.length; i += 1) {
    i5918.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i5919[i + 0]) );
  }
  i5910.variants = i5918
  var i5921 = i5911[24]
  var i5920 = []
  for(var i = 0; i < i5921.length; i += 1) {
    i5920.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i5921[i + 0]) );
  }
  i5910.excludedVariants = i5920
  i5910.hasDepthReader = !!i5911[25]
  return i5910
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i5922 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i5923 = data
  i5922.val = i5923[0]
  i5922.name = i5923[1]
  return i5922
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i5924 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i5925 = data
  i5924.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5925[0], i5924.src)
  i5924.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5925[1], i5924.dst)
  i5924.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5925[2], i5924.op)
  return i5924
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i5926 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i5927 = data
  i5926.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5927[0], i5926.pass)
  i5926.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5927[1], i5926.fail)
  i5926.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5927[2], i5926.zFail)
  i5926.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5927[3], i5926.comp)
  return i5926
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i5930 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i5931 = data
  i5930.name = i5931[0]
  i5930.value = i5931[1]
  return i5930
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i5934 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i5935 = data
  var i5937 = i5935[0]
  var i5936 = []
  for(var i = 0; i < i5937.length; i += 1) {
    i5936.push( i5937[i + 0] );
  }
  i5934.keywords = i5936
  i5934.hasDiscard = !!i5935[1]
  return i5934
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i5940 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i5941 = data
  i5940.passId = i5941[0]
  i5940.subShaderIndex = i5941[1]
  var i5943 = i5941[2]
  var i5942 = []
  for(var i = 0; i < i5943.length; i += 1) {
    i5942.push( i5943[i + 0] );
  }
  i5940.keywords = i5942
  i5940.vertexProgram = i5941[3]
  i5940.fragmentProgram = i5941[4]
  i5940.exportedForWebGl2 = !!i5941[5]
  i5940.readDepth = !!i5941[6]
  return i5940
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i5946 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i5947 = data
  request.r(i5947[0], i5947[1], 0, i5946, 'shader')
  i5946.pass = i5947[2]
  return i5946
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i5950 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i5951 = data
  i5950.name = i5951[0]
  i5950.type = i5951[1]
  i5950.value = new pc.Vec4( i5951[2], i5951[3], i5951[4], i5951[5] )
  i5950.textureValue = i5951[6]
  i5950.shaderPropertyFlag = i5951[7]
  return i5950
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i5952 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i5953 = data
  i5952.name = i5953[0]
  request.r(i5953[1], i5953[2], 0, i5952, 'texture')
  i5952.aabb = i5953[3]
  i5952.vertices = i5953[4]
  i5952.triangles = i5953[5]
  i5952.textureRect = UnityEngine.Rect.MinMaxRect(i5953[6], i5953[7], i5953[8], i5953[9])
  i5952.packedRect = UnityEngine.Rect.MinMaxRect(i5953[10], i5953[11], i5953[12], i5953[13])
  i5952.border = new pc.Vec4( i5953[14], i5953[15], i5953[16], i5953[17] )
  i5952.transparency = i5953[18]
  i5952.bounds = i5953[19]
  i5952.pixelsPerUnit = i5953[20]
  i5952.textureWidth = i5953[21]
  i5952.textureHeight = i5953[22]
  i5952.nativeSize = new pc.Vec2( i5953[23], i5953[24] )
  i5952.pivot = new pc.Vec2( i5953[25], i5953[26] )
  i5952.textureRectOffset = new pc.Vec2( i5953[27], i5953[28] )
  return i5952
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i5954 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i5955 = data
  i5954.name = i5955[0]
  return i5954
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i5956 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i5957 = data
  i5956.name = i5957[0]
  i5956.wrapMode = i5957[1]
  i5956.isLooping = !!i5957[2]
  i5956.length = i5957[3]
  var i5959 = i5957[4]
  var i5958 = []
  for(var i = 0; i < i5959.length; i += 1) {
    i5958.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i5959[i + 0]) );
  }
  i5956.curves = i5958
  var i5961 = i5957[5]
  var i5960 = []
  for(var i = 0; i < i5961.length; i += 1) {
    i5960.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i5961[i + 0]) );
  }
  i5956.events = i5960
  i5956.halfPrecision = !!i5957[6]
  i5956._frameRate = i5957[7]
  i5956.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i5957[8], i5956.localBounds)
  i5956.hasMuscleCurves = !!i5957[9]
  var i5963 = i5957[10]
  var i5962 = []
  for(var i = 0; i < i5963.length; i += 1) {
    i5962.push( i5963[i + 0] );
  }
  i5956.clipMuscleConstant = i5962
  i5956.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i5957[11], i5956.clipBindingConstant)
  return i5956
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i5966 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i5967 = data
  i5966.path = i5967[0]
  i5966.hash = i5967[1]
  i5966.componentType = i5967[2]
  i5966.property = i5967[3]
  i5966.keys = i5967[4]
  var i5969 = i5967[5]
  var i5968 = []
  for(var i = 0; i < i5969.length; i += 1) {
    i5968.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i5969[i + 0]) );
  }
  i5966.objectReferenceKeys = i5968
  return i5966
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i5972 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i5973 = data
  i5972.time = i5973[0]
  request.r(i5973[1], i5973[2], 0, i5972, 'value')
  return i5972
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i5976 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i5977 = data
  i5976.functionName = i5977[0]
  i5976.floatParameter = i5977[1]
  i5976.intParameter = i5977[2]
  i5976.stringParameter = i5977[3]
  request.r(i5977[4], i5977[5], 0, i5976, 'objectReferenceParameter')
  i5976.time = i5977[6]
  return i5976
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i5978 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i5979 = data
  i5978.center = new pc.Vec3( i5979[0], i5979[1], i5979[2] )
  i5978.extends = new pc.Vec3( i5979[3], i5979[4], i5979[5] )
  return i5978
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i5982 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i5983 = data
  var i5985 = i5983[0]
  var i5984 = []
  for(var i = 0; i < i5985.length; i += 1) {
    i5984.push( i5985[i + 0] );
  }
  i5982.genericBindings = i5984
  var i5987 = i5983[1]
  var i5986 = []
  for(var i = 0; i < i5987.length; i += 1) {
    i5986.push( i5987[i + 0] );
  }
  i5982.pptrCurveMapping = i5986
  return i5982
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i5988 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i5989 = data
  i5988.name = i5989[0]
  i5988.ascent = i5989[1]
  i5988.originalLineHeight = i5989[2]
  i5988.fontSize = i5989[3]
  var i5991 = i5989[4]
  var i5990 = []
  for(var i = 0; i < i5991.length; i += 1) {
    i5990.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i5991[i + 0]) );
  }
  i5988.characterInfo = i5990
  request.r(i5989[5], i5989[6], 0, i5988, 'texture')
  i5988.originalFontSize = i5989[7]
  return i5988
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i5994 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i5995 = data
  i5994.index = i5995[0]
  i5994.advance = i5995[1]
  i5994.bearing = i5995[2]
  i5994.glyphWidth = i5995[3]
  i5994.glyphHeight = i5995[4]
  i5994.minX = i5995[5]
  i5994.maxX = i5995[6]
  i5994.minY = i5995[7]
  i5994.maxY = i5995[8]
  i5994.uvBottomLeftX = i5995[9]
  i5994.uvBottomLeftY = i5995[10]
  i5994.uvBottomRightX = i5995[11]
  i5994.uvBottomRightY = i5995[12]
  i5994.uvTopLeftX = i5995[13]
  i5994.uvTopLeftY = i5995[14]
  i5994.uvTopRightX = i5995[15]
  i5994.uvTopRightY = i5995[16]
  return i5994
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i5996 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i5997 = data
  i5996.name = i5997[0]
  var i5999 = i5997[1]
  var i5998 = []
  for(var i = 0; i < i5999.length; i += 1) {
    i5998.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i5999[i + 0]) );
  }
  i5996.layers = i5998
  var i6001 = i5997[2]
  var i6000 = []
  for(var i = 0; i < i6001.length; i += 1) {
    i6000.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i6001[i + 0]) );
  }
  i5996.parameters = i6000
  i5996.animationClips = i5997[3]
  i5996.avatarUnsupported = i5997[4]
  return i5996
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i6004 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i6005 = data
  i6004.name = i6005[0]
  i6004.defaultWeight = i6005[1]
  i6004.blendingMode = i6005[2]
  i6004.avatarMask = i6005[3]
  i6004.syncedLayerIndex = i6005[4]
  i6004.syncedLayerAffectsTiming = !!i6005[5]
  i6004.syncedLayers = i6005[6]
  i6004.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i6005[7], i6004.stateMachine)
  return i6004
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i6006 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i6007 = data
  i6006.id = i6007[0]
  i6006.name = i6007[1]
  i6006.path = i6007[2]
  var i6009 = i6007[3]
  var i6008 = []
  for(var i = 0; i < i6009.length; i += 1) {
    i6008.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i6009[i + 0]) );
  }
  i6006.states = i6008
  var i6011 = i6007[4]
  var i6010 = []
  for(var i = 0; i < i6011.length; i += 1) {
    i6010.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i6011[i + 0]) );
  }
  i6006.machines = i6010
  var i6013 = i6007[5]
  var i6012 = []
  for(var i = 0; i < i6013.length; i += 1) {
    i6012.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i6013[i + 0]) );
  }
  i6006.entryStateTransitions = i6012
  var i6015 = i6007[6]
  var i6014 = []
  for(var i = 0; i < i6015.length; i += 1) {
    i6014.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i6015[i + 0]) );
  }
  i6006.exitStateTransitions = i6014
  var i6017 = i6007[7]
  var i6016 = []
  for(var i = 0; i < i6017.length; i += 1) {
    i6016.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i6017[i + 0]) );
  }
  i6006.anyStateTransitions = i6016
  i6006.defaultStateId = i6007[8]
  return i6006
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i6020 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i6021 = data
  i6020.id = i6021[0]
  i6020.name = i6021[1]
  i6020.cycleOffset = i6021[2]
  i6020.cycleOffsetParameter = i6021[3]
  i6020.cycleOffsetParameterActive = !!i6021[4]
  i6020.mirror = !!i6021[5]
  i6020.mirrorParameter = i6021[6]
  i6020.mirrorParameterActive = !!i6021[7]
  i6020.motionId = i6021[8]
  i6020.nameHash = i6021[9]
  i6020.fullPathHash = i6021[10]
  i6020.speed = i6021[11]
  i6020.speedParameter = i6021[12]
  i6020.speedParameterActive = !!i6021[13]
  i6020.tag = i6021[14]
  i6020.tagHash = i6021[15]
  i6020.writeDefaultValues = !!i6021[16]
  var i6023 = i6021[17]
  var i6022 = []
  for(var i = 0; i < i6023.length; i += 2) {
  request.r(i6023[i + 0], i6023[i + 1], 2, i6022, '')
  }
  i6020.behaviours = i6022
  var i6025 = i6021[18]
  var i6024 = []
  for(var i = 0; i < i6025.length; i += 1) {
    i6024.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i6025[i + 0]) );
  }
  i6020.transitions = i6024
  return i6020
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i6030 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i6031 = data
  i6030.fullPath = i6031[0]
  i6030.canTransitionToSelf = !!i6031[1]
  i6030.duration = i6031[2]
  i6030.exitTime = i6031[3]
  i6030.hasExitTime = !!i6031[4]
  i6030.hasFixedDuration = !!i6031[5]
  i6030.interruptionSource = i6031[6]
  i6030.offset = i6031[7]
  i6030.orderedInterruption = !!i6031[8]
  i6030.destinationStateId = i6031[9]
  i6030.isExit = !!i6031[10]
  i6030.mute = !!i6031[11]
  i6030.solo = !!i6031[12]
  var i6033 = i6031[13]
  var i6032 = []
  for(var i = 0; i < i6033.length; i += 1) {
    i6032.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i6033[i + 0]) );
  }
  i6030.conditions = i6032
  return i6030
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i6036 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i6037 = data
  i6036.mode = i6037[0]
  i6036.parameter = i6037[1]
  i6036.threshold = i6037[2]
  return i6036
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i6042 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i6043 = data
  i6042.destinationStateId = i6043[0]
  i6042.isExit = !!i6043[1]
  i6042.mute = !!i6043[2]
  i6042.solo = !!i6043[3]
  var i6045 = i6043[4]
  var i6044 = []
  for(var i = 0; i < i6045.length; i += 1) {
    i6044.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i6045[i + 0]) );
  }
  i6042.conditions = i6044
  return i6042
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i6048 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i6049 = data
  i6048.defaultBool = !!i6049[0]
  i6048.defaultFloat = i6049[1]
  i6048.defaultInt = i6049[2]
  i6048.name = i6049[3]
  i6048.nameHash = i6049[4]
  i6048.type = i6049[5]
  return i6048
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i6050 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i6051 = data
  i6050.name = i6051[0]
  i6050.bytes64 = i6051[1]
  i6050.data = i6051[2]
  return i6050
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i6052 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i6053 = data
  i6052.normalStyle = i6053[0]
  i6052.normalSpacingOffset = i6053[1]
  i6052.boldStyle = i6053[2]
  i6052.boldSpacing = i6053[3]
  i6052.italicStyle = i6053[4]
  i6052.tabSize = i6053[5]
  request.r(i6053[6], i6053[7], 0, i6052, 'atlas')
  i6052.m_SourceFontFileGUID = i6053[8]
  i6052.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i6053[9], i6052.m_CreationSettings)
  request.r(i6053[10], i6053[11], 0, i6052, 'm_SourceFontFile')
  i6052.m_SourceFontFilePath = i6053[12]
  i6052.m_AtlasPopulationMode = i6053[13]
  i6052.InternalDynamicOS = !!i6053[14]
  var i6055 = i6053[15]
  var i6054 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i6055.length; i += 1) {
    i6054.add(request.d('UnityEngine.TextCore.Glyph', i6055[i + 0]));
  }
  i6052.m_GlyphTable = i6054
  var i6057 = i6053[16]
  var i6056 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i6057.length; i += 1) {
    i6056.add(request.d('TMPro.TMP_Character', i6057[i + 0]));
  }
  i6052.m_CharacterTable = i6056
  var i6059 = i6053[17]
  var i6058 = []
  for(var i = 0; i < i6059.length; i += 2) {
  request.r(i6059[i + 0], i6059[i + 1], 2, i6058, '')
  }
  i6052.m_AtlasTextures = i6058
  i6052.m_AtlasTextureIndex = i6053[18]
  i6052.m_IsMultiAtlasTexturesEnabled = !!i6053[19]
  i6052.m_GetFontFeatures = !!i6053[20]
  i6052.m_ClearDynamicDataOnBuild = !!i6053[21]
  i6052.m_AtlasWidth = i6053[22]
  i6052.m_AtlasHeight = i6053[23]
  i6052.m_AtlasPadding = i6053[24]
  i6052.m_AtlasRenderMode = i6053[25]
  var i6061 = i6053[26]
  var i6060 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i6061.length; i += 1) {
    i6060.add(request.d('UnityEngine.TextCore.GlyphRect', i6061[i + 0]));
  }
  i6052.m_UsedGlyphRects = i6060
  var i6063 = i6053[27]
  var i6062 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i6063.length; i += 1) {
    i6062.add(request.d('UnityEngine.TextCore.GlyphRect', i6063[i + 0]));
  }
  i6052.m_FreeGlyphRects = i6062
  i6052.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i6053[28], i6052.m_FontFeatureTable)
  i6052.m_ShouldReimportFontFeatures = !!i6053[29]
  var i6065 = i6053[30]
  var i6064 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i6065.length; i += 2) {
  request.r(i6065[i + 0], i6065[i + 1], 1, i6064, '')
  }
  i6052.m_FallbackFontAssetTable = i6064
  var i6067 = i6053[31]
  var i6066 = []
  for(var i = 0; i < i6067.length; i += 1) {
    i6066.push( request.d('TMPro.TMP_FontWeightPair', i6067[i + 0]) );
  }
  i6052.m_FontWeightTable = i6066
  var i6069 = i6053[32]
  var i6068 = []
  for(var i = 0; i < i6069.length; i += 1) {
    i6068.push( request.d('TMPro.TMP_FontWeightPair', i6069[i + 0]) );
  }
  i6052.fontWeights = i6068
  i6052.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i6053[33], i6052.m_fontInfo)
  var i6071 = i6053[34]
  var i6070 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i6071.length; i += 1) {
    i6070.add(request.d('TMPro.TMP_Glyph', i6071[i + 0]));
  }
  i6052.m_glyphInfoList = i6070
  i6052.m_KerningTable = request.d('TMPro.KerningTable', i6053[35], i6052.m_KerningTable)
  var i6073 = i6053[36]
  var i6072 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i6073.length; i += 2) {
  request.r(i6073[i + 0], i6073[i + 1], 1, i6072, '')
  }
  i6052.fallbackFontAssets = i6072
  i6052.m_Version = i6053[37]
  i6052.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i6053[38], i6052.m_FaceInfo)
  request.r(i6053[39], i6053[40], 0, i6052, 'm_Material')
  return i6052
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i6074 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i6075 = data
  i6074.sourceFontFileName = i6075[0]
  i6074.sourceFontFileGUID = i6075[1]
  i6074.faceIndex = i6075[2]
  i6074.pointSizeSamplingMode = i6075[3]
  i6074.pointSize = i6075[4]
  i6074.padding = i6075[5]
  i6074.paddingMode = i6075[6]
  i6074.packingMode = i6075[7]
  i6074.atlasWidth = i6075[8]
  i6074.atlasHeight = i6075[9]
  i6074.characterSetSelectionMode = i6075[10]
  i6074.characterSequence = i6075[11]
  i6074.referencedFontAssetGUID = i6075[12]
  i6074.referencedTextAssetGUID = i6075[13]
  i6074.fontStyle = i6075[14]
  i6074.fontStyleModifier = i6075[15]
  i6074.renderMode = i6075[16]
  i6074.includeFontFeatures = !!i6075[17]
  return i6074
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i6078 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i6079 = data
  i6078.m_Index = i6079[0]
  i6078.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i6079[1], i6078.m_Metrics)
  i6078.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i6079[2], i6078.m_GlyphRect)
  i6078.m_Scale = i6079[3]
  i6078.m_AtlasIndex = i6079[4]
  i6078.m_ClassDefinitionType = i6079[5]
  return i6078
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i6080 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i6081 = data
  i6080.m_Width = i6081[0]
  i6080.m_Height = i6081[1]
  i6080.m_HorizontalBearingX = i6081[2]
  i6080.m_HorizontalBearingY = i6081[3]
  i6080.m_HorizontalAdvance = i6081[4]
  return i6080
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i6082 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i6083 = data
  i6082.m_X = i6083[0]
  i6082.m_Y = i6083[1]
  i6082.m_Width = i6083[2]
  i6082.m_Height = i6083[3]
  return i6082
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i6086 = root || request.c( 'TMPro.TMP_Character' )
  var i6087 = data
  i6086.m_ElementType = i6087[0]
  i6086.m_Unicode = i6087[1]
  i6086.m_GlyphIndex = i6087[2]
  i6086.m_Scale = i6087[3]
  return i6086
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i6092 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i6093 = data
  var i6095 = i6093[0]
  var i6094 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i6095.length; i += 1) {
    i6094.add(request.d('TMPro.MultipleSubstitutionRecord', i6095[i + 0]));
  }
  i6092.m_MultipleSubstitutionRecords = i6094
  var i6097 = i6093[1]
  var i6096 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i6097.length; i += 1) {
    i6096.add(request.d('TMPro.LigatureSubstitutionRecord', i6097[i + 0]));
  }
  i6092.m_LigatureSubstitutionRecords = i6096
  var i6099 = i6093[2]
  var i6098 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i6099.length; i += 1) {
    i6098.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i6099[i + 0]));
  }
  i6092.m_GlyphPairAdjustmentRecords = i6098
  var i6101 = i6093[3]
  var i6100 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i6101.length; i += 1) {
    i6100.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i6101[i + 0]));
  }
  i6092.m_MarkToBaseAdjustmentRecords = i6100
  var i6103 = i6093[4]
  var i6102 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i6103.length; i += 1) {
    i6102.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i6103[i + 0]));
  }
  i6092.m_MarkToMarkAdjustmentRecords = i6102
  return i6092
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i6106 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i6107 = data
  i6106.m_TargetGlyphID = i6107[0]
  i6106.m_SubstituteGlyphIDs = i6107[1]
  return i6106
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i6110 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i6111 = data
  i6110.m_ComponentGlyphIDs = i6111[0]
  i6110.m_LigatureGlyphID = i6111[1]
  return i6110
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i6114 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i6115 = data
  i6114.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i6115[0], i6114.m_FirstAdjustmentRecord)
  i6114.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i6115[1], i6114.m_SecondAdjustmentRecord)
  i6114.m_FeatureLookupFlags = i6115[2]
  return i6114
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i6118 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i6119 = data
  i6118.m_BaseGlyphID = i6119[0]
  i6118.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i6119[1], i6118.m_BaseGlyphAnchorPoint)
  i6118.m_MarkGlyphID = i6119[2]
  i6118.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i6119[3], i6118.m_MarkPositionAdjustment)
  return i6118
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i6122 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i6123 = data
  i6122.m_BaseMarkGlyphID = i6123[0]
  i6122.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i6123[1], i6122.m_BaseMarkGlyphAnchorPoint)
  i6122.m_CombiningMarkGlyphID = i6123[2]
  i6122.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i6123[3], i6122.m_CombiningMarkPositionAdjustment)
  return i6122
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i6128 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i6129 = data
  request.r(i6129[0], i6129[1], 0, i6128, 'regularTypeface')
  request.r(i6129[2], i6129[3], 0, i6128, 'italicTypeface')
  return i6128
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i6130 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i6131 = data
  i6130.Name = i6131[0]
  i6130.PointSize = i6131[1]
  i6130.Scale = i6131[2]
  i6130.CharacterCount = i6131[3]
  i6130.LineHeight = i6131[4]
  i6130.Baseline = i6131[5]
  i6130.Ascender = i6131[6]
  i6130.CapHeight = i6131[7]
  i6130.Descender = i6131[8]
  i6130.CenterLine = i6131[9]
  i6130.SuperscriptOffset = i6131[10]
  i6130.SubscriptOffset = i6131[11]
  i6130.SubSize = i6131[12]
  i6130.Underline = i6131[13]
  i6130.UnderlineThickness = i6131[14]
  i6130.strikethrough = i6131[15]
  i6130.strikethroughThickness = i6131[16]
  i6130.TabWidth = i6131[17]
  i6130.Padding = i6131[18]
  i6130.AtlasWidth = i6131[19]
  i6130.AtlasHeight = i6131[20]
  return i6130
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i6134 = root || request.c( 'TMPro.TMP_Glyph' )
  var i6135 = data
  i6134.id = i6135[0]
  i6134.x = i6135[1]
  i6134.y = i6135[2]
  i6134.width = i6135[3]
  i6134.height = i6135[4]
  i6134.xOffset = i6135[5]
  i6134.yOffset = i6135[6]
  i6134.xAdvance = i6135[7]
  i6134.scale = i6135[8]
  return i6134
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i6136 = root || request.c( 'TMPro.KerningTable' )
  var i6137 = data
  var i6139 = i6137[0]
  var i6138 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i6139.length; i += 1) {
    i6138.add(request.d('TMPro.KerningPair', i6139[i + 0]));
  }
  i6136.kerningPairs = i6138
  return i6136
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i6142 = root || request.c( 'TMPro.KerningPair' )
  var i6143 = data
  i6142.xOffset = i6143[0]
  i6142.m_FirstGlyph = i6143[1]
  i6142.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i6143[2], i6142.m_FirstGlyphAdjustments)
  i6142.m_SecondGlyph = i6143[3]
  i6142.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i6143[4], i6142.m_SecondGlyphAdjustments)
  i6142.m_IgnoreSpacingAdjustments = !!i6143[5]
  return i6142
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i6144 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i6145 = data
  i6144.m_FaceIndex = i6145[0]
  i6144.m_FamilyName = i6145[1]
  i6144.m_StyleName = i6145[2]
  i6144.m_PointSize = i6145[3]
  i6144.m_Scale = i6145[4]
  i6144.m_UnitsPerEM = i6145[5]
  i6144.m_LineHeight = i6145[6]
  i6144.m_AscentLine = i6145[7]
  i6144.m_CapLine = i6145[8]
  i6144.m_MeanLine = i6145[9]
  i6144.m_Baseline = i6145[10]
  i6144.m_DescentLine = i6145[11]
  i6144.m_SuperscriptOffset = i6145[12]
  i6144.m_SuperscriptSize = i6145[13]
  i6144.m_SubscriptOffset = i6145[14]
  i6144.m_SubscriptSize = i6145[15]
  i6144.m_UnderlineOffset = i6145[16]
  i6144.m_UnderlineThickness = i6145[17]
  i6144.m_StrikethroughOffset = i6145[18]
  i6144.m_StrikethroughThickness = i6145[19]
  i6144.m_TabWidth = i6145[20]
  return i6144
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i6146 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i6147 = data
  i6146.m_GlyphIndex = i6147[0]
  i6146.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i6147[1], i6146.m_GlyphValueRecord)
  return i6146
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i6148 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i6149 = data
  i6148.m_XPlacement = i6149[0]
  i6148.m_YPlacement = i6149[1]
  i6148.m_XAdvance = i6149[2]
  i6148.m_YAdvance = i6149[3]
  return i6148
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i6150 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i6151 = data
  i6150.m_XCoordinate = i6151[0]
  i6150.m_YCoordinate = i6151[1]
  return i6150
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i6152 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i6153 = data
  i6152.m_XPositionAdjustment = i6153[0]
  i6152.m_YPositionAdjustment = i6153[1]
  return i6152
}

Deserializers["Sandbox.Ragdoll.RagdollConfig"] = function (request, data, root) {
  var i6154 = root || request.c( 'Sandbox.Ragdoll.RagdollConfig' )
  var i6155 = data
  i6154.MaxBalanceGain = i6155[0]
  i6154.BalanceGainRamp = i6155[1]
  i6154.SleepTiltTolerance = i6155[2]
  i6154.SpawnLimbTorque = i6155[3]
  i6154.GravityScale = i6155[4]
  i6154.NeckAngleMin = i6155[5]
  i6154.NeckAngleMax = i6155[6]
  i6154.LegAngleLimit = i6155[7]
  return i6154
}

Deserializers["Sandbox.Character.CharacterImpactConfig"] = function (request, data, root) {
  var i6156 = root || request.c( 'Sandbox.Character.CharacterImpactConfig' )
  var i6157 = data
  i6156.MinTorsoImpulse = i6157[0]
  i6156.CooldownSeconds = i6157[1]
  return i6156
}

Deserializers["Sandbox.Character.CharacterRoster"] = function (request, data, root) {
  var i6158 = root || request.c( 'Sandbox.Character.CharacterRoster' )
  var i6159 = data
  var i6161 = i6159[0]
  var i6160 = new (System.Collections.Generic.List$1(Bridge.ns('Sandbox.Character.CharacterRoster+Entry')))
  for(var i = 0; i < i6161.length; i += 1) {
    i6160.add(request.d('Sandbox.Character.CharacterRoster+Entry', i6161[i + 0]));
  }
  i6158.Entries = i6160
  return i6158
}

Deserializers["Sandbox.Character.CharacterRoster+Entry"] = function (request, data, root) {
  var i6164 = root || request.c( 'Sandbox.Character.CharacterRoster+Entry' )
  var i6165 = data
  i6164.VariantId = i6165[0]
  request.r(i6165[1], i6165[2], 0, i6164, 'HumanPrefab')
  request.r(i6165[3], i6165[4], 0, i6164, 'ZombiePrefab')
  return i6164
}

Deserializers["_Project.Scripts.Tutorial.Config.TutorialConfig"] = function (request, data, root) {
  var i6166 = root || request.c( '_Project.Scripts.Tutorial.Config.TutorialConfig' )
  var i6167 = data
  i6166.tutorialId = i6167[0]
  i6166.savePolicy = i6167[1]
  request.r(i6167[2], i6167[3], 0, i6166, 'panelPrefab')
  i6166.canvasSortingOrder = i6167[4]
  i6166.shouldBlockInput = !!i6167[5]
  i6166.blockerColor = new pc.Color(i6167[6], i6167[7], i6167[8], i6167[9])
  request.r(i6167[10], i6167[11], 0, i6166, 'holeCircleSprite')
  i6166.dimColor = new pc.Color(i6167[12], i6167[13], i6167[14], i6167[15])
  var i6169 = i6167[16]
  var i6168 = new (System.Collections.Generic.List$1(Bridge.ns('_Project.Scripts.Tutorial.Config.TutorialStepConfig')))
  for(var i = 0; i < i6169.length; i += 1) {
    i6168.add(request.d('_Project.Scripts.Tutorial.Config.TutorialStepConfig', i6169[i + 0]));
  }
  i6166.steps = i6168
  return i6166
}

Deserializers["_Project.Scripts.Tutorial.Config.TutorialStepConfig"] = function (request, data, root) {
  var i6172 = root || request.c( '_Project.Scripts.Tutorial.Config.TutorialStepConfig' )
  var i6173 = data
  i6172.instructionText = i6173[0]
  i6172.handGesture = i6173[1]
  i6172.handDragOffset = new pc.Vec2( i6173[2], i6173[3] )
  i6172.holePadding = new pc.Vec2( i6173[4], i6173[5] )
  i6172.holeWorldSize = new pc.Vec2( i6173[6], i6173[7] )
  i6172.worldPoint = new pc.Vec2( i6173[8], i6173[9] )
  i6172.shouldDimBackground = !!i6173[10]
  i6172.isHoleCircular = !!i6173[11]
  i6172.analyticsId = i6173[12]
  return i6172
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i6174 = root || request.c( 'TMPro.TMP_Settings' )
  var i6175 = data
  i6174.assetVersion = i6175[0]
  i6174.m_TextWrappingMode = i6175[1]
  i6174.m_enableKerning = !!i6175[2]
  var i6177 = i6175[3]
  var i6176 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i6177.length; i += 1) {
    i6176.add(i6177[i + 0]);
  }
  i6174.m_ActiveFontFeatures = i6176
  i6174.m_enableExtraPadding = !!i6175[4]
  i6174.m_enableTintAllSprites = !!i6175[5]
  i6174.m_enableParseEscapeCharacters = !!i6175[6]
  i6174.m_EnableRaycastTarget = !!i6175[7]
  i6174.m_GetFontFeaturesAtRuntime = !!i6175[8]
  i6174.m_missingGlyphCharacter = i6175[9]
  i6174.m_ClearDynamicDataOnBuild = !!i6175[10]
  i6174.m_warningsDisabled = !!i6175[11]
  request.r(i6175[12], i6175[13], 0, i6174, 'm_defaultFontAsset')
  i6174.m_defaultFontAssetPath = i6175[14]
  i6174.m_defaultFontSize = i6175[15]
  i6174.m_defaultAutoSizeMinRatio = i6175[16]
  i6174.m_defaultAutoSizeMaxRatio = i6175[17]
  i6174.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i6175[18], i6175[19] )
  i6174.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i6175[20], i6175[21] )
  i6174.m_autoSizeTextContainer = !!i6175[22]
  i6174.m_IsTextObjectScaleStatic = !!i6175[23]
  var i6179 = i6175[24]
  var i6178 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i6179.length; i += 2) {
  request.r(i6179[i + 0], i6179[i + 1], 1, i6178, '')
  }
  i6174.m_fallbackFontAssets = i6178
  i6174.m_matchMaterialPreset = !!i6175[25]
  i6174.m_HideSubTextObjects = !!i6175[26]
  request.r(i6175[27], i6175[28], 0, i6174, 'm_defaultSpriteAsset')
  i6174.m_defaultSpriteAssetPath = i6175[29]
  i6174.m_enableEmojiSupport = !!i6175[30]
  i6174.m_MissingCharacterSpriteUnicode = i6175[31]
  var i6181 = i6175[32]
  var i6180 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i6181.length; i += 2) {
  request.r(i6181[i + 0], i6181[i + 1], 1, i6180, '')
  }
  i6174.m_EmojiFallbackTextAssets = i6180
  i6174.m_defaultColorGradientPresetsPath = i6175[33]
  request.r(i6175[34], i6175[35], 0, i6174, 'm_defaultStyleSheet')
  i6174.m_StyleSheetsResourcePath = i6175[36]
  request.r(i6175[37], i6175[38], 0, i6174, 'm_leadingCharacters')
  request.r(i6175[39], i6175[40], 0, i6174, 'm_followingCharacters')
  i6174.m_UseModernHangulLineBreakingRules = !!i6175[41]
  return i6174
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i6184 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i6185 = data
  request.r(i6185[0], i6185[1], 0, i6184, 'spriteSheet')
  var i6187 = i6185[2]
  var i6186 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i6187.length; i += 1) {
    i6186.add(request.d('TMPro.TMP_Sprite', i6187[i + 0]));
  }
  i6184.spriteInfoList = i6186
  var i6189 = i6185[3]
  var i6188 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i6189.length; i += 2) {
  request.r(i6189[i + 0], i6189[i + 1], 1, i6188, '')
  }
  i6184.fallbackSpriteAssets = i6188
  var i6191 = i6185[4]
  var i6190 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i6191.length; i += 1) {
    i6190.add(request.d('TMPro.TMP_SpriteCharacter', i6191[i + 0]));
  }
  i6184.m_SpriteCharacterTable = i6190
  var i6193 = i6185[5]
  var i6192 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i6193.length; i += 1) {
    i6192.add(request.d('TMPro.TMP_SpriteGlyph', i6193[i + 0]));
  }
  i6184.m_GlyphTable = i6192
  i6184.m_Version = i6185[6]
  i6184.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i6185[7], i6184.m_FaceInfo)
  request.r(i6185[8], i6185[9], 0, i6184, 'm_Material')
  return i6184
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i6196 = root || request.c( 'TMPro.TMP_Sprite' )
  var i6197 = data
  i6196.name = i6197[0]
  i6196.hashCode = i6197[1]
  i6196.unicode = i6197[2]
  i6196.pivot = new pc.Vec2( i6197[3], i6197[4] )
  request.r(i6197[5], i6197[6], 0, i6196, 'sprite')
  i6196.id = i6197[7]
  i6196.x = i6197[8]
  i6196.y = i6197[9]
  i6196.width = i6197[10]
  i6196.height = i6197[11]
  i6196.xOffset = i6197[12]
  i6196.yOffset = i6197[13]
  i6196.xAdvance = i6197[14]
  i6196.scale = i6197[15]
  return i6196
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i6202 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i6203 = data
  i6202.m_Name = i6203[0]
  i6202.m_ElementType = i6203[1]
  i6202.m_Unicode = i6203[2]
  i6202.m_GlyphIndex = i6203[3]
  i6202.m_Scale = i6203[4]
  return i6202
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i6206 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i6207 = data
  request.r(i6207[0], i6207[1], 0, i6206, 'sprite')
  i6206.m_Index = i6207[2]
  i6206.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i6207[3], i6206.m_Metrics)
  i6206.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i6207[4], i6206.m_GlyphRect)
  i6206.m_Scale = i6207[5]
  i6206.m_AtlasIndex = i6207[6]
  i6206.m_ClassDefinitionType = i6207[7]
  return i6206
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i6208 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i6209 = data
  var i6211 = i6209[0]
  var i6210 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i6211.length; i += 1) {
    i6210.add(request.d('TMPro.TMP_Style', i6211[i + 0]));
  }
  i6208.m_StyleList = i6210
  return i6208
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i6214 = root || request.c( 'TMPro.TMP_Style' )
  var i6215 = data
  i6214.m_Name = i6215[0]
  i6214.m_HashCode = i6215[1]
  i6214.m_OpeningDefinition = i6215[2]
  i6214.m_ClosingDefinition = i6215[3]
  i6214.m_OpeningTagArray = i6215[4]
  i6214.m_ClosingTagArray = i6215[5]
  return i6214
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i6216 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i6217 = data
  var i6219 = i6217[0]
  var i6218 = []
  for(var i = 0; i < i6219.length; i += 1) {
    i6218.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i6219[i + 0]) );
  }
  i6216.files = i6218
  i6216.componentToPrefabIds = i6217[1]
  return i6216
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i6222 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i6223 = data
  i6222.path = i6223[0]
  request.r(i6223[1], i6223[2], 0, i6222, 'unityObject')
  return i6222
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i6224 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i6225 = data
  var i6227 = i6225[0]
  var i6226 = []
  for(var i = 0; i < i6227.length; i += 1) {
    i6226.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i6227[i + 0]) );
  }
  i6224.scriptsExecutionOrder = i6226
  var i6229 = i6225[1]
  var i6228 = []
  for(var i = 0; i < i6229.length; i += 1) {
    i6228.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i6229[i + 0]) );
  }
  i6224.sortingLayers = i6228
  var i6231 = i6225[2]
  var i6230 = []
  for(var i = 0; i < i6231.length; i += 1) {
    i6230.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i6231[i + 0]) );
  }
  i6224.cullingLayers = i6230
  i6224.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i6225[3], i6224.timeSettings)
  i6224.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i6225[4], i6224.physicsSettings)
  i6224.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i6225[5], i6224.physics2DSettings)
  i6224.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i6225[6], i6224.qualitySettings)
  i6224.enableRealtimeShadows = !!i6225[7]
  i6224.enableAutoInstancing = !!i6225[8]
  i6224.enableStaticBatching = !!i6225[9]
  i6224.enableDynamicBatching = !!i6225[10]
  i6224.usePreservativeDynamicBatching = !!i6225[11]
  i6224.lightmapEncodingQuality = i6225[12]
  i6224.desiredColorSpace = i6225[13]
  var i6233 = i6225[14]
  var i6232 = []
  for(var i = 0; i < i6233.length; i += 1) {
    i6232.push( i6233[i + 0] );
  }
  i6224.allTags = i6232
  return i6224
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i6236 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i6237 = data
  i6236.name = i6237[0]
  i6236.value = i6237[1]
  return i6236
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i6240 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i6241 = data
  i6240.id = i6241[0]
  i6240.name = i6241[1]
  i6240.value = i6241[2]
  return i6240
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i6244 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i6245 = data
  i6244.id = i6245[0]
  i6244.name = i6245[1]
  return i6244
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i6246 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i6247 = data
  i6246.fixedDeltaTime = i6247[0]
  i6246.maximumDeltaTime = i6247[1]
  i6246.timeScale = i6247[2]
  i6246.maximumParticleTimestep = i6247[3]
  return i6246
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i6248 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i6249 = data
  i6248.gravity = new pc.Vec3( i6249[0], i6249[1], i6249[2] )
  i6248.defaultSolverIterations = i6249[3]
  i6248.bounceThreshold = i6249[4]
  i6248.autoSyncTransforms = !!i6249[5]
  i6248.autoSimulation = !!i6249[6]
  var i6251 = i6249[7]
  var i6250 = []
  for(var i = 0; i < i6251.length; i += 1) {
    i6250.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i6251[i + 0]) );
  }
  i6248.collisionMatrix = i6250
  return i6248
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i6254 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i6255 = data
  i6254.enabled = !!i6255[0]
  i6254.layerId = i6255[1]
  i6254.otherLayerId = i6255[2]
  return i6254
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i6256 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i6257 = data
  request.r(i6257[0], i6257[1], 0, i6256, 'material')
  i6256.gravity = new pc.Vec2( i6257[2], i6257[3] )
  i6256.positionIterations = i6257[4]
  i6256.velocityIterations = i6257[5]
  i6256.velocityThreshold = i6257[6]
  i6256.maxLinearCorrection = i6257[7]
  i6256.maxAngularCorrection = i6257[8]
  i6256.maxTranslationSpeed = i6257[9]
  i6256.maxRotationSpeed = i6257[10]
  i6256.baumgarteScale = i6257[11]
  i6256.baumgarteTOIScale = i6257[12]
  i6256.timeToSleep = i6257[13]
  i6256.linearSleepTolerance = i6257[14]
  i6256.angularSleepTolerance = i6257[15]
  i6256.defaultContactOffset = i6257[16]
  i6256.autoSimulation = !!i6257[17]
  i6256.queriesHitTriggers = !!i6257[18]
  i6256.queriesStartInColliders = !!i6257[19]
  i6256.callbacksOnDisable = !!i6257[20]
  i6256.reuseCollisionCallbacks = !!i6257[21]
  i6256.autoSyncTransforms = !!i6257[22]
  var i6259 = i6257[23]
  var i6258 = []
  for(var i = 0; i < i6259.length; i += 1) {
    i6258.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i6259[i + 0]) );
  }
  i6256.collisionMatrix = i6258
  return i6256
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i6262 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i6263 = data
  i6262.enabled = !!i6263[0]
  i6262.layerId = i6263[1]
  i6262.otherLayerId = i6263[2]
  return i6262
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i6264 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i6265 = data
  var i6267 = i6265[0]
  var i6266 = []
  for(var i = 0; i < i6267.length; i += 1) {
    i6266.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i6267[i + 0]) );
  }
  i6264.qualityLevels = i6266
  var i6269 = i6265[1]
  var i6268 = []
  for(var i = 0; i < i6269.length; i += 1) {
    i6268.push( i6269[i + 0] );
  }
  i6264.names = i6268
  i6264.shadows = i6265[2]
  i6264.anisotropicFiltering = i6265[3]
  i6264.antiAliasing = i6265[4]
  i6264.lodBias = i6265[5]
  i6264.shadowCascades = i6265[6]
  i6264.shadowDistance = i6265[7]
  i6264.shadowmaskMode = i6265[8]
  i6264.shadowProjection = i6265[9]
  i6264.shadowResolution = i6265[10]
  i6264.softParticles = !!i6265[11]
  i6264.softVegetation = !!i6265[12]
  i6264.activeColorSpace = i6265[13]
  i6264.desiredColorSpace = i6265[14]
  i6264.masterTextureLimit = i6265[15]
  i6264.maxQueuedFrames = i6265[16]
  i6264.particleRaycastBudget = i6265[17]
  i6264.pixelLightCount = i6265[18]
  i6264.realtimeReflectionProbes = !!i6265[19]
  i6264.shadowCascade2Split = i6265[20]
  i6264.shadowCascade4Split = new pc.Vec3( i6265[21], i6265[22], i6265[23] )
  i6264.streamingMipmapsActive = !!i6265[24]
  i6264.vSyncCount = i6265[25]
  i6264.asyncUploadBufferSize = i6265[26]
  i6264.asyncUploadTimeSlice = i6265[27]
  i6264.billboardsFaceCameraPosition = !!i6265[28]
  i6264.shadowNearPlaneOffset = i6265[29]
  i6264.streamingMipmapsMemoryBudget = i6265[30]
  i6264.maximumLODLevel = i6265[31]
  i6264.streamingMipmapsAddAllCameras = !!i6265[32]
  i6264.streamingMipmapsMaxLevelReduction = i6265[33]
  i6264.streamingMipmapsRenderersPerFrame = i6265[34]
  i6264.resolutionScalingFixedDPIFactor = i6265[35]
  i6264.streamingMipmapsMaxFileIORequests = i6265[36]
  i6264.currentQualityLevel = i6265[37]
  return i6264
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i6272 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i6273 = data
  request.r(i6273[0], i6273[1], 0, i6272, 'm_ObjectArgument')
  i6272.m_ObjectArgumentAssemblyTypeName = i6273[2]
  i6272.m_IntArgument = i6273[3]
  i6272.m_FloatArgument = i6273[4]
  i6272.m_StringArgument = i6273[5]
  i6272.m_BoolArgument = !!i6273[6]
  return i6272
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i6274 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i6275 = data
  i6274.xPlacement = i6275[0]
  i6274.yPlacement = i6275[1]
  i6274.xAdvance = i6275[2]
  i6274.yAdvance = i6275[3]
  return i6274
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystem":{"main":0,"colorBySpeed":1,"colorOverLifetime":2,"emission":3,"rotationBySpeed":4,"rotationOverLifetime":5,"shape":6,"sizeBySpeed":7,"sizeOverLifetime":8,"textureSheetAnimation":9,"velocityOverLifetime":10,"noise":11,"inheritVelocity":12,"forceOverLifetime":13,"limitVelocityOverLifetime":14,"useAutoRandomSeed":15,"randomSeed":16},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule":{"duration":0,"loop":1,"prewarm":2,"startDelay":3,"startLifetime":4,"startSpeed":5,"startSize3D":6,"startSizeX":7,"startSizeY":8,"startSizeZ":9,"startRotation3D":10,"startRotationX":11,"startRotationY":12,"startRotationZ":13,"startColor":14,"gravityModifier":15,"simulationSpace":16,"customSimulationSpace":17,"simulationSpeed":19,"useUnscaledTime":20,"scalingMode":21,"playOnAwake":22,"maxParticles":23,"emitterVelocityMode":24,"stopAction":25},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve":{"mode":0,"curveMin":1,"curveMax":2,"curveMultiplier":3,"constantMin":4,"constantMax":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient":{"mode":0,"gradientMin":1,"gradientMax":2,"colorMin":3,"colorMax":7},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient":{"mode":0,"colorKeys":1,"alphaKeys":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule":{"enabled":0,"color":1,"range":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey":{"color":0,"time":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey":{"alpha":0,"time":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule":{"enabled":0,"color":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule":{"enabled":0,"rateOverTime":1,"rateOverDistance":2,"bursts":3},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst":{"count":0,"cycleCount":1,"minCount":2,"maxCount":3,"repeatInterval":4,"time":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule":{"enabled":0,"shapeType":1,"randomDirectionAmount":2,"sphericalDirectionAmount":3,"randomPositionAmount":4,"alignToDirection":5,"radius":6,"radiusMode":7,"radiusSpread":8,"radiusSpeed":9,"radiusThickness":10,"angle":11,"length":12,"boxThickness":13,"meshShapeType":16,"mesh":17,"meshRenderer":19,"skinnedMeshRenderer":21,"useMeshMaterialIndex":23,"meshMaterialIndex":24,"useMeshColors":25,"normalOffset":26,"arc":27,"arcMode":28,"arcSpread":29,"arcSpeed":30,"donutRadius":31,"position":32,"rotation":35,"scale":38},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule":{"enabled":0,"mode":1,"animation":2,"numTilesX":3,"numTilesY":4,"useRandomRow":5,"frameOverTime":6,"startFrame":7,"cycleCount":8,"rowIndex":9,"flipU":10,"flipV":11,"spriteCount":12,"sprites":13},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"radial":4,"speedModifier":5,"space":6,"orbitalX":7,"orbitalY":8,"orbitalZ":9,"orbitalOffsetX":10,"orbitalOffsetY":11,"orbitalOffsetZ":12},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule":{"enabled":0,"separateAxes":1,"strengthX":2,"strengthY":3,"strengthZ":4,"frequency":5,"damping":6,"octaveCount":7,"octaveMultiplier":8,"octaveScale":9,"quality":10,"scrollSpeed":11,"scrollSpeedMultiplier":12,"remapEnabled":13,"remapX":14,"remapY":15,"remapZ":16,"positionAmount":17,"rotationAmount":18,"sizeAmount":19},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule":{"enabled":0,"mode":1,"curve":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"space":4,"randomized":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule":{"enabled":0,"limit":1,"limitX":2,"limitY":3,"limitZ":4,"dampen":5,"separateAxes":6,"space":7,"drag":8,"multiplyDragByParticleSize":9,"multiplyDragByParticleVelocity":10},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer":{"mesh":0,"meshCount":2,"activeVertexStreamsCount":3,"alignment":4,"renderMode":5,"sortMode":6,"lengthScale":7,"velocityScale":8,"cameraVelocityScale":9,"normalDirection":10,"sortingFudge":11,"minParticleSize":12,"maxParticleSize":13,"pivot":14,"trailMaterial":17,"applyActiveColorSpace":19,"enabled":20,"sharedMaterial":21,"sharedMaterials":23,"receiveShadows":24,"shadowCastingMode":25,"sortingLayerID":26,"sortingOrder":27,"lightmapIndex":28,"lightmapSceneIndex":29,"lightmapScaleOffset":30,"lightProbeUsage":34,"reflectionProbeUsage":35},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Components.SortingGroup":{"sortingLayerIndex":0,"sortingOrder":1,"sortingLayerName":2,"enabled":3},"Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer":{"color":0,"sprite":4,"flipX":6,"flipY":7,"drawMode":8,"size":9,"tileMode":11,"adaptiveModeThreshold":12,"maskInteraction":13,"spriteSortPoint":14,"enabled":15,"sharedMaterial":16,"sharedMaterials":18,"receiveShadows":19,"shadowCastingMode":20,"sortingLayerID":21,"sortingOrder":22,"lightmapIndex":23,"lightmapSceneIndex":24,"lightmapScaleOffset":25,"lightProbeUsage":29,"reflectionProbeUsage":30},"Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D":{"bodyType":0,"material":1,"simulated":3,"useAutoMass":4,"mass":5,"drag":6,"angularDrag":7,"gravityScale":8,"collisionDetectionMode":9,"sleepMode":10,"constraints":11},"Luna.Unity.DTO.UnityEngine.Components.PolygonCollider2D":{"usedByComposite":0,"autoTiling":1,"points":2,"enabled":3,"isTrigger":4,"usedByEffector":5,"density":6,"offset":7,"material":9},"Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D":{"useLimits":0,"limits":1,"useMotor":2,"motor":3,"anchor":4,"connectedAnchor":6,"autoConfigureConnectedAnchor":8,"connectedBody":9,"breakForce":11,"breakTorque":12,"enableCollision":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D":{"usedByComposite":0,"autoTiling":1,"size":2,"edgeRadius":4,"enabled":5,"isTrigger":6,"usedByEffector":7,"density":8,"offset":9,"material":11},"Luna.Unity.DTO.UnityEngine.Components.Animator":{"animatorController":0,"avatar":2,"updateMode":4,"hasTransformHierarchy":5,"applyRootMotion":6,"humanBones":7,"enabled":8},"Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider2D":{"size":0,"direction":2,"enabled":3,"isTrigger":4,"usedByEffector":5,"density":6,"offset":7,"material":9},"Luna.Unity.DTO.UnityEngine.Components.TrailRenderer":{"positions":0,"positionCount":1,"time":2,"startWidth":3,"endWidth":4,"widthMultiplier":5,"autodestruct":6,"emitting":7,"numCornerVertices":8,"numCapVertices":9,"minVertexDistance":10,"colorGradient":11,"startColor":12,"endColor":16,"generateLightingData":20,"textureMode":21,"alignment":22,"widthCurve":23,"enabled":24,"sharedMaterial":25,"sharedMaterials":27,"receiveShadows":28,"shadowCastingMode":29,"sortingLayerID":30,"sortingOrder":31,"lightmapIndex":32,"lightmapSceneIndex":33,"lightmapScaleOffset":34,"lightProbeUsage":38,"reflectionProbeUsage":39},"Luna.Unity.DTO.UnityEngine.Components.CircleCollider2D":{"radius":0,"enabled":1,"isTrigger":2,"usedByEffector":3,"density":4,"offset":5,"material":7},"Luna.Unity.DTO.UnityEngine.Components.MeshFilter":{"sharedMesh":0},"Luna.Unity.DTO.UnityEngine.Components.MeshRenderer":{"additionalVertexStreams":0,"enabled":2,"sharedMaterial":3,"sharedMaterials":5,"receiveShadows":6,"shadowCastingMode":7,"sortingLayerID":8,"sortingOrder":9,"lightmapIndex":10,"lightmapSceneIndex":11,"lightmapScaleOffset":12,"lightProbeUsage":16,"reflectionProbeUsage":17},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasGroup":{"m_Alpha":0,"m_Interactable":1,"m_BlocksRaycasts":2,"m_IgnoreParentGroups":3,"enabled":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.PhysicsMaterial2D":{"name":0,"bounciness":1,"friction":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip":{"name":0,"wrapMode":1,"isLooping":2,"length":3,"curves":4,"events":5,"halfPrecision":6,"_frameRate":7,"localBounds":8,"hasMuscleCurves":9,"clipMuscleConstant":10,"clipBindingConstant":11},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve":{"path":0,"hash":1,"componentType":2,"property":3,"keys":4,"objectReferenceKeys":5},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey":{"time":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent":{"functionName":0,"floatParameter":1,"intParameter":2,"stringParameter":3,"objectReferenceParameter":4,"time":6},"Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds":{"center":0,"extends":3},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant":{"genericBindings":0,"pptrCurveMapping":1},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController":{"name":0,"layers":1,"parameters":2,"animationClips":3,"avatarUnsupported":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer":{"name":0,"defaultWeight":1,"blendingMode":2,"avatarMask":3,"syncedLayerIndex":4,"syncedLayerAffectsTiming":5,"syncedLayers":6,"stateMachine":7},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine":{"id":0,"name":1,"path":2,"states":3,"machines":4,"entryStateTransitions":5,"exitStateTransitions":6,"anyStateTransitions":7,"defaultStateId":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState":{"id":0,"name":1,"cycleOffset":2,"cycleOffsetParameter":3,"cycleOffsetParameterActive":4,"mirror":5,"mirrorParameter":6,"mirrorParameterActive":7,"motionId":8,"nameHash":9,"fullPathHash":10,"speed":11,"speedParameter":12,"speedParameterActive":13,"tag":14,"tagHash":15,"writeDefaultValues":16,"behaviours":17,"transitions":18},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition":{"fullPath":0,"canTransitionToSelf":1,"duration":2,"exitTime":3,"hasExitTime":4,"hasFixedDuration":5,"interruptionSource":6,"offset":7,"orderedInterruption":8,"destinationStateId":9,"isExit":10,"mute":11,"solo":12,"conditions":13},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition":{"mode":0,"parameter":1,"threshold":2},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition":{"destinationStateId":0,"isExit":1,"mute":2,"solo":3,"conditions":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter":{"defaultBool":0,"defaultFloat":1,"defaultInt":2,"name":3,"nameHash":4,"type":5},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"121":[122],"123":[122],"124":[122],"125":[122],"126":[122],"127":[122],"128":[129],"130":[75],"131":[132],"133":[132],"134":[132],"135":[132],"136":[132],"137":[132],"138":[20],"139":[20],"140":[20],"141":[20],"142":[20],"143":[20],"26":[20],"144":[20],"145":[20],"146":[20],"147":[20],"148":[20],"149":[20],"150":[75],"151":[52],"152":[153],"154":[153],"93":[68],"28":[8],"29":[8],"36":[33],"40":[20],"41":[40],"66":[20,18],"12":[8],"84":[87],"56":[20],"53":[20],"155":[20],"156":[68],"157":[73],"98":[97],"89":[87],"108":[68],"158":[20],"92":[100],"64":[20],"65":[20],"60":[20],"159":[75],"160":[73],"161":[18],"162":[75],"163":[164],"165":[78],"166":[93],"167":[68],"168":[52,68],"70":[68,71],"169":[68],"170":[71,68],"171":[52],"172":[71,68],"173":[68],"174":[175],"176":[175],"177":[175],"178":[68],"179":[68],"95":[93],"73":[71,68],"180":[68],"94":[93],"106":[68],"181":[68],"182":[68],"183":[68],"107":[68],"184":[68],"105":[68],"110":[68],"185":[68],"186":[71,68],"104":[68],"109":[68],"97":[68],"100":[68],"187":[71,68],"188":[68],"189":[78],"190":[78],"79":[78],"191":[78],"192":[75],"193":[75]}

Deserializers.types = ["UnityEngine.Transform","UnityEngine.ParticleSystem","UnityEngine.ParticleSystemRenderer","UnityEngine.Material","UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Rendering.SortingGroup","UnityEngine.MonoBehaviour","Sandbox.Ragdoll.Ragdoll","Sandbox.Ragdoll.RagdollConfig","Sandbox.Character.CharacterIdentity","Sandbox.Character.CharacterHandle","Sandbox.Character.CharacterImpactSensor","Sandbox.Character.CharacterImpactConfig","Sandbox.Combat.CharacterLife","Sandbox.Zombie.HumanInfection","Sandbox.Character.CharacterRoster","_Project.Scripts.Ice.CharacterIce","UnityEngine.SpriteRenderer","UnityEngine.Sprite","UnityEngine.Rigidbody2D","Sandbox.Ragdoll.RagdollPart","UnityEngine.PolygonCollider2D","UnityEngine.PhysicsMaterial2D","Sandbox.Combat.PartHealth","Sandbox.Zombie.InfectionCounter","UnityEngine.HingeJoint2D","UnityEngine.BoxCollider2D","Sandbox.Zombie.ZombieChaseAgent","Sandbox.Zombie.ZombieInfector","Sandbox.Zombie.ZombiePartContact","UnityEngine.Animator","UnityEditor.Animations.AnimatorController","Sandbox.Monster.MonsterStance","Sandbox.Monster.MonsterBrain","Sandbox.Monster.MonsterHealth","Sandbox.Monster.MonsterFistSprites","Sandbox.Monster.MonsterSounds","UnityEngine.AudioClip","UnityEngine.CapsuleCollider2D","Sandbox.Monster.MonsterPart","Sandbox.Monster.MonsterPartHealth","Sandbox.Monster.MonsterSweepEffects","UnityEngine.TrailRenderer","Sandbox.Monster.MonsterArmStretch","Sandbox.Monster.MonsterPoundEffects","Sandbox.Monster.CatnapStance","Sandbox.Monster.CatnapTail","Sandbox.Monster.CatnapTailStrip","UnityEngine.MeshFilter","Sandbox.Monster.CatnapAttackEffects","UnityEngine.CircleCollider2D","UnityEngine.MeshRenderer","_Project.Scripts.Weapon.RangedWeapon","_Project.Scripts.Weapon.BulletBody","_Project.Scripts.Weapon.MuzzleEffect","_Project.Scripts.Weapon.MeleeWeapon","_Project.Scripts.Ice.IceBulletHit","_Project.Scripts.Ricochet.RicochetPayload","_Project.Scripts.Ricochet.RicochetRound","_Project.Scripts.Bomb.BombBody","UnityEngine.GameObject","_Project.Scripts.Bomb.BombFrameBlink","_Project.Scripts.Bomb.BombTriggeredFrame","_Project.Scripts.Breakable.BreakableBody","_Project.Scripts.Breakable.BreakablePiece","Sandbox.Equipment.EquipmentBody","_Project.Scripts.World.PlacedTile","UnityEngine.RectTransform","_Project.Scripts.Tutorial.TutorialPanelView","TMPro.TextMeshProUGUI","UnityEngine.CanvasRenderer","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.Image","TMPro.TMP_FontAsset","UnityEngine.Camera","UnityEngine.AudioListener","_Project.Scripts.Bomb.CameraShake","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","Sandbox.Core.CharacterTickSystem","_Project.Scripts.Bomb.BlastQueueRunner","Sandbox.Combat.BloodFx","_Project.Scripts.World.PlacedTileGrid","Sandbox.Character.CharacterPlacementController","_Project.Scripts.World.EraseTool","UnityEngine.AudioSource","Sandbox.Interaction.PointerGestureInput","Sandbox.Interaction.DragController","_Project.Scripts.Interaction.CameraPanController","_Project.Scripts.Rope.RopeTool","_Project.Scripts.CameraRig.CameraZoomController","_Project.Scripts.CameraRig.UI.ZoomSliderInput","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","N99.Playable.N99Layout","UnityEngine.UI.ScrollRect","_Project.Scripts.Palette.UI.PaletteItemGridAdapter","_Project.Scripts.Palette.UI.PalettePanelController","UnityEngine.UI.Slider","UnityEngine.UI.Button","N99.Playable.ButtonPressEffect","N99.Playable.N99PaletteTools","UnityEngine.UI.RectMask2D","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.LayoutElement","_Project.Scripts.Interaction.CameraViewObstruction","UnityEngine.UI.Scrollbar","UnityEngine.UI.Mask","UnityEngine.CanvasGroup","N99.Playable.N99TutorialRunner","_Project.Scripts.Tutorial.Config.TutorialConfig","N99.Playable.N99EndgameView","N99.Playable.N99Playable","UnityEngine.Font","TMPro.TMP_Settings","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","_Project.Scripts.Weapon.WeaponBody","_Project.Scripts.Tutorial.TutorialDimmer","_Project.Scripts.Tutorial.TutorialInputBlocker","_Project.Scripts.Interaction.PointerAnchor","MelonAd.CameraFit","MelonAd.CtaOverlay","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","UnityEngine.InputSystem.UI.InputSystemUIInputModule","UnityEngine.InputSystem.UI.TrackedDeviceRaycaster","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.60f1";

Deserializers.productName = "SRP_V05";

Deserializers.lunaInitializationTime = "10/12/2026 09:00:17";

Deserializers.lunaDaysRunning = "57.9";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_HuyNQ_RSFN2_V01_DungNV";

Deserializers.lunaAppID = "44783";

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

Deserializers.runtimeAnalysisExcludedClassesCount = "1636";

Deserializers.runtimeAnalysisExcludedMethodsCount = "5235";

Deserializers.runtimeAnalysisExcludedModules = "physics3d, reflection";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "False";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "StandaloneWindows64";

Deserializers.applicationIdentifier = "com.DefaultCompany.2D-Project";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 24;

Deserializers.linearColorSpace = false;

Deserializers.buildID = "16461596-2279-4c3f-968b-eee508894042";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["Sandbox","Core","CharacterTickSystem","CreateDriver"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","InputSystem","InputSystem","RunInitialUpdate"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","InputSystem","Plugins","InputForUI","InputSystemProvider","Bootstrap"],["UnityEngine","InputSystem","UI","InputSystemUIInputModule","ResetDefaultActions"],["UnityEngine","InputSystem","InputSystem","RunInitializeInPlayer"],["_Project","Scripts","Ricochet","RicochetSystem","ResetStatics"],["_Project","Scripts","Bomb","CameraShake","ResetStatics"],["Sandbox","Equipment","EquipmentBody","ResetStatics"],["Sandbox","Monster","MonsterBrain","ResetStatics"],["Sandbox","Monster","MonsterSounds","ResetStatics"],["_Project","Scripts","Weapon","WeaponBody","ResetStatics"],["Sandbox","Interaction","DragController","ResetLiveControllers"],["Sandbox","Character","CharacterConverter","ResetStatics"],["_Project","Scripts","Breakable","BreakableBody","ResetStatics"],["Sandbox","Character","CharacterSorting","ResetStatics"],["_Project","Scripts","World","PlacedObjects","ResetStatics"],["_Project","Scripts","Interaction","CameraViewObstruction","ResetStatics"],["_Project","Scripts","Breakable","BreakablePiece","ResetStatics"],["_Project","Scripts","Bomb","BombBody","ResetStatics"],["Sandbox","Monster","MonsterAttackEvents","ResetStatics"],["Sandbox","Interaction","TwoFingerPinch","ResetStatics"],["_Project","Scripts","Weapon","WeaponSystem","ResetStatics"],["_Project","Scripts","Bomb","BlastQueue","ResetStatics"],["_Project","Scripts","Rope","RopeLink","ResetStatics"],["Sandbox","Combat","Damage","ResetStatics"],["Sandbox","Ragdoll","Ragdoll","ResetStatics"],["_Project","Scripts","Rope","RopeTool","ResetStatics"],["_Project","Scripts","Weapon","BulletBody","ResetStatics"],["Sandbox","Character","CharacterSystem","ResetStatics"],["Sandbox","Zombie","ZombieTargeting","ResetStatics"],["Sandbox","Combat","BloodFx","ResetStatics"],["_Project","Scripts","Weapon","MuzzleEffect","ResetStatics"],["_Project","Scripts","Bomb","BombBlast","ResetStatics"],["Sandbox","Core","CharacterTickSystem","ResetStatics"],["Sandbox","Zombie","ZombieInfector","ResetStatics"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

