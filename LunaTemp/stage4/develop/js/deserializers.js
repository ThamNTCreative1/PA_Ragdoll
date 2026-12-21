var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i558 = root || request.c( 'UnityEngine.JointSpring' )
  var i559 = data
  i558.spring = i559[0]
  i558.damper = i559[1]
  i558.targetPosition = i559[2]
  return i558
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i560 = root || request.c( 'UnityEngine.JointMotor' )
  var i561 = data
  i560.m_TargetVelocity = i561[0]
  i560.m_Force = i561[1]
  i560.m_FreeSpin = i561[2]
  return i560
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i562 = root || request.c( 'UnityEngine.JointLimits' )
  var i563 = data
  i562.m_Min = i563[0]
  i562.m_Max = i563[1]
  i562.m_Bounciness = i563[2]
  i562.m_BounceMinVelocity = i563[3]
  i562.m_ContactDistance = i563[4]
  i562.minBounce = i563[5]
  i562.maxBounce = i563[6]
  return i562
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i564 = root || request.c( 'UnityEngine.JointDrive' )
  var i565 = data
  i564.m_PositionSpring = i565[0]
  i564.m_PositionDamper = i565[1]
  i564.m_MaximumForce = i565[2]
  i564.m_UseAcceleration = i565[3]
  return i564
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i566 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i567 = data
  i566.m_Spring = i567[0]
  i566.m_Damper = i567[1]
  return i566
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i568 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i569 = data
  i568.m_Limit = i569[0]
  i568.m_Bounciness = i569[1]
  i568.m_ContactDistance = i569[2]
  return i568
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i570 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i571 = data
  i570.m_ExtremumSlip = i571[0]
  i570.m_ExtremumValue = i571[1]
  i570.m_AsymptoteSlip = i571[2]
  i570.m_AsymptoteValue = i571[3]
  i570.m_Stiffness = i571[4]
  return i570
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i572 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i573 = data
  i572.m_LowerAngle = i573[0]
  i572.m_UpperAngle = i573[1]
  return i572
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i574 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i575 = data
  i574.m_MotorSpeed = i575[0]
  i574.m_MaximumMotorTorque = i575[1]
  return i574
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i576 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i577 = data
  i576.m_DampingRatio = i577[0]
  i576.m_Frequency = i577[1]
  i576.m_Angle = i577[2]
  return i576
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i578 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i579 = data
  i578.m_LowerTranslation = i579[0]
  i578.m_UpperTranslation = i579[1]
  return i578
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i580 = root || new pc.UnityMaterial()
  var i581 = data
  i580.name = i581[0]
  request.r(i581[1], i581[2], 0, i580, 'shader')
  i580.renderQueue = i581[3]
  i580.enableInstancing = !!i581[4]
  var i583 = i581[5]
  var i582 = []
  for(var i = 0; i < i583.length; i += 1) {
    i582.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i583[i + 0]) );
  }
  i580.floatParameters = i582
  var i585 = i581[6]
  var i584 = []
  for(var i = 0; i < i585.length; i += 1) {
    i584.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i585[i + 0]) );
  }
  i580.colorParameters = i584
  var i587 = i581[7]
  var i586 = []
  for(var i = 0; i < i587.length; i += 1) {
    i586.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i587[i + 0]) );
  }
  i580.vectorParameters = i586
  var i589 = i581[8]
  var i588 = []
  for(var i = 0; i < i589.length; i += 1) {
    i588.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i589[i + 0]) );
  }
  i580.textureParameters = i588
  var i591 = i581[9]
  var i590 = []
  for(var i = 0; i < i591.length; i += 1) {
    i590.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i591[i + 0]) );
  }
  i580.materialFlags = i590
  return i580
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i594 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i595 = data
  i594.name = i595[0]
  i594.value = i595[1]
  return i594
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i598 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i599 = data
  i598.name = i599[0]
  i598.value = new pc.Color(i599[1], i599[2], i599[3], i599[4])
  return i598
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i602 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i603 = data
  i602.name = i603[0]
  i602.value = new pc.Vec4( i603[1], i603[2], i603[3], i603[4] )
  return i602
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i606 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i607 = data
  i606.name = i607[0]
  request.r(i607[1], i607[2], 0, i606, 'value')
  return i606
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i610 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i611 = data
  i610.name = i611[0]
  i610.enabled = !!i611[1]
  return i610
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i612 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i613 = data
  i612.name = i613[0]
  i612.width = i613[1]
  i612.height = i613[2]
  i612.mipmapCount = i613[3]
  i612.anisoLevel = i613[4]
  i612.filterMode = i613[5]
  i612.hdr = !!i613[6]
  i612.format = i613[7]
  i612.wrapMode = i613[8]
  i612.alphaIsTransparency = !!i613[9]
  i612.alphaSource = i613[10]
  i612.graphicsFormat = i613[11]
  i612.sRGBTexture = !!i613[12]
  i612.desiredColorSpace = i613[13]
  i612.wrapU = i613[14]
  i612.wrapV = i613[15]
  return i612
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i614 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i615 = data
  i614.position = new pc.Vec3( i615[0], i615[1], i615[2] )
  i614.scale = new pc.Vec3( i615[3], i615[4], i615[5] )
  i614.rotation = new pc.Quat(i615[6], i615[7], i615[8], i615[9])
  return i614
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i616 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i617 = data
  i616.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i617[0], i616.main)
  i616.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i617[1], i616.colorBySpeed)
  i616.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i617[2], i616.colorOverLifetime)
  i616.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i617[3], i616.emission)
  i616.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i617[4], i616.rotationBySpeed)
  i616.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i617[5], i616.rotationOverLifetime)
  i616.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i617[6], i616.shape)
  i616.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i617[7], i616.sizeBySpeed)
  i616.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i617[8], i616.sizeOverLifetime)
  i616.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i617[9], i616.textureSheetAnimation)
  i616.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i617[10], i616.velocityOverLifetime)
  i616.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i617[11], i616.noise)
  i616.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i617[12], i616.inheritVelocity)
  i616.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i617[13], i616.forceOverLifetime)
  i616.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i617[14], i616.limitVelocityOverLifetime)
  i616.useAutoRandomSeed = !!i617[15]
  i616.randomSeed = i617[16]
  return i616
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i618 = root || new pc.ParticleSystemMain()
  var i619 = data
  i618.duration = i619[0]
  i618.loop = !!i619[1]
  i618.prewarm = !!i619[2]
  i618.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i619[3], i618.startDelay)
  i618.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i619[4], i618.startLifetime)
  i618.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i619[5], i618.startSpeed)
  i618.startSize3D = !!i619[6]
  i618.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i619[7], i618.startSizeX)
  i618.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i619[8], i618.startSizeY)
  i618.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i619[9], i618.startSizeZ)
  i618.startRotation3D = !!i619[10]
  i618.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i619[11], i618.startRotationX)
  i618.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i619[12], i618.startRotationY)
  i618.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i619[13], i618.startRotationZ)
  i618.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i619[14], i618.startColor)
  i618.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i619[15], i618.gravityModifier)
  i618.simulationSpace = i619[16]
  request.r(i619[17], i619[18], 0, i618, 'customSimulationSpace')
  i618.simulationSpeed = i619[19]
  i618.useUnscaledTime = !!i619[20]
  i618.scalingMode = i619[21]
  i618.playOnAwake = !!i619[22]
  i618.maxParticles = i619[23]
  i618.emitterVelocityMode = i619[24]
  i618.stopAction = i619[25]
  return i618
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i620 = root || new pc.MinMaxCurve()
  var i621 = data
  i620.mode = i621[0]
  i620.curveMin = new pc.AnimationCurve( { keys_flow: i621[1] } )
  i620.curveMax = new pc.AnimationCurve( { keys_flow: i621[2] } )
  i620.curveMultiplier = i621[3]
  i620.constantMin = i621[4]
  i620.constantMax = i621[5]
  return i620
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i622 = root || new pc.MinMaxGradient()
  var i623 = data
  i622.mode = i623[0]
  i622.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i623[1], i622.gradientMin)
  i622.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i623[2], i622.gradientMax)
  i622.colorMin = new pc.Color(i623[3], i623[4], i623[5], i623[6])
  i622.colorMax = new pc.Color(i623[7], i623[8], i623[9], i623[10])
  return i622
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i624 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i625 = data
  i624.mode = i625[0]
  var i627 = i625[1]
  var i626 = []
  for(var i = 0; i < i627.length; i += 1) {
    i626.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i627[i + 0]) );
  }
  i624.colorKeys = i626
  var i629 = i625[2]
  var i628 = []
  for(var i = 0; i < i629.length; i += 1) {
    i628.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i629[i + 0]) );
  }
  i624.alphaKeys = i628
  return i624
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i630 = root || new pc.ParticleSystemColorBySpeed()
  var i631 = data
  i630.enabled = !!i631[0]
  i630.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i631[1], i630.color)
  i630.range = new pc.Vec2( i631[2], i631[3] )
  return i630
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i634 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i635 = data
  i634.color = new pc.Color(i635[0], i635[1], i635[2], i635[3])
  i634.time = i635[4]
  return i634
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i638 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i639 = data
  i638.alpha = i639[0]
  i638.time = i639[1]
  return i638
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i640 = root || new pc.ParticleSystemColorOverLifetime()
  var i641 = data
  i640.enabled = !!i641[0]
  i640.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i641[1], i640.color)
  return i640
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i642 = root || new pc.ParticleSystemEmitter()
  var i643 = data
  i642.enabled = !!i643[0]
  i642.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i643[1], i642.rateOverTime)
  i642.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i643[2], i642.rateOverDistance)
  var i645 = i643[3]
  var i644 = []
  for(var i = 0; i < i645.length; i += 1) {
    i644.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i645[i + 0]) );
  }
  i642.bursts = i644
  return i642
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i648 = root || new pc.ParticleSystemBurst()
  var i649 = data
  i648.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i649[0], i648.count)
  i648.cycleCount = i649[1]
  i648.minCount = i649[2]
  i648.maxCount = i649[3]
  i648.repeatInterval = i649[4]
  i648.time = i649[5]
  return i648
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i650 = root || new pc.ParticleSystemRotationBySpeed()
  var i651 = data
  i650.enabled = !!i651[0]
  i650.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i651[1], i650.x)
  i650.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i651[2], i650.y)
  i650.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i651[3], i650.z)
  i650.separateAxes = !!i651[4]
  i650.range = new pc.Vec2( i651[5], i651[6] )
  return i650
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i652 = root || new pc.ParticleSystemRotationOverLifetime()
  var i653 = data
  i652.enabled = !!i653[0]
  i652.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i653[1], i652.x)
  i652.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i653[2], i652.y)
  i652.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i653[3], i652.z)
  i652.separateAxes = !!i653[4]
  return i652
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i654 = root || new pc.ParticleSystemShape()
  var i655 = data
  i654.enabled = !!i655[0]
  i654.shapeType = i655[1]
  i654.randomDirectionAmount = i655[2]
  i654.sphericalDirectionAmount = i655[3]
  i654.randomPositionAmount = i655[4]
  i654.alignToDirection = !!i655[5]
  i654.radius = i655[6]
  i654.radiusMode = i655[7]
  i654.radiusSpread = i655[8]
  i654.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i655[9], i654.radiusSpeed)
  i654.radiusThickness = i655[10]
  i654.angle = i655[11]
  i654.length = i655[12]
  i654.boxThickness = new pc.Vec3( i655[13], i655[14], i655[15] )
  i654.meshShapeType = i655[16]
  request.r(i655[17], i655[18], 0, i654, 'mesh')
  request.r(i655[19], i655[20], 0, i654, 'meshRenderer')
  request.r(i655[21], i655[22], 0, i654, 'skinnedMeshRenderer')
  i654.useMeshMaterialIndex = !!i655[23]
  i654.meshMaterialIndex = i655[24]
  i654.useMeshColors = !!i655[25]
  i654.normalOffset = i655[26]
  i654.arc = i655[27]
  i654.arcMode = i655[28]
  i654.arcSpread = i655[29]
  i654.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i655[30], i654.arcSpeed)
  i654.donutRadius = i655[31]
  i654.position = new pc.Vec3( i655[32], i655[33], i655[34] )
  i654.rotation = new pc.Vec3( i655[35], i655[36], i655[37] )
  i654.scale = new pc.Vec3( i655[38], i655[39], i655[40] )
  return i654
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i656 = root || new pc.ParticleSystemSizeBySpeed()
  var i657 = data
  i656.enabled = !!i657[0]
  i656.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i657[1], i656.x)
  i656.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i657[2], i656.y)
  i656.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i657[3], i656.z)
  i656.separateAxes = !!i657[4]
  i656.range = new pc.Vec2( i657[5], i657[6] )
  return i656
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i658 = root || new pc.ParticleSystemSizeOverLifetime()
  var i659 = data
  i658.enabled = !!i659[0]
  i658.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i659[1], i658.x)
  i658.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i659[2], i658.y)
  i658.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i659[3], i658.z)
  i658.separateAxes = !!i659[4]
  return i658
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i660 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i661 = data
  i660.enabled = !!i661[0]
  i660.mode = i661[1]
  i660.animation = i661[2]
  i660.numTilesX = i661[3]
  i660.numTilesY = i661[4]
  i660.useRandomRow = !!i661[5]
  i660.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i661[6], i660.frameOverTime)
  i660.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i661[7], i660.startFrame)
  i660.cycleCount = i661[8]
  i660.rowIndex = i661[9]
  i660.flipU = i661[10]
  i660.flipV = i661[11]
  i660.spriteCount = i661[12]
  var i663 = i661[13]
  var i662 = []
  for(var i = 0; i < i663.length; i += 2) {
  request.r(i663[i + 0], i663[i + 1], 2, i662, '')
  }
  i660.sprites = i662
  return i660
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i666 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i667 = data
  i666.enabled = !!i667[0]
  i666.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i667[1], i666.x)
  i666.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i667[2], i666.y)
  i666.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i667[3], i666.z)
  i666.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i667[4], i666.radial)
  i666.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i667[5], i666.speedModifier)
  i666.space = i667[6]
  i666.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i667[7], i666.orbitalX)
  i666.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i667[8], i666.orbitalY)
  i666.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i667[9], i666.orbitalZ)
  i666.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i667[10], i666.orbitalOffsetX)
  i666.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i667[11], i666.orbitalOffsetY)
  i666.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i667[12], i666.orbitalOffsetZ)
  return i666
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i668 = root || new pc.ParticleSystemNoise()
  var i669 = data
  i668.enabled = !!i669[0]
  i668.separateAxes = !!i669[1]
  i668.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i669[2], i668.strengthX)
  i668.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i669[3], i668.strengthY)
  i668.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i669[4], i668.strengthZ)
  i668.frequency = i669[5]
  i668.damping = !!i669[6]
  i668.octaveCount = i669[7]
  i668.octaveMultiplier = i669[8]
  i668.octaveScale = i669[9]
  i668.quality = i669[10]
  i668.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i669[11], i668.scrollSpeed)
  i668.scrollSpeedMultiplier = i669[12]
  i668.remapEnabled = !!i669[13]
  i668.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i669[14], i668.remapX)
  i668.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i669[15], i668.remapY)
  i668.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i669[16], i668.remapZ)
  i668.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i669[17], i668.positionAmount)
  i668.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i669[18], i668.rotationAmount)
  i668.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i669[19], i668.sizeAmount)
  return i668
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i670 = root || new pc.ParticleSystemInheritVelocity()
  var i671 = data
  i670.enabled = !!i671[0]
  i670.mode = i671[1]
  i670.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i671[2], i670.curve)
  return i670
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i672 = root || new pc.ParticleSystemForceOverLifetime()
  var i673 = data
  i672.enabled = !!i673[0]
  i672.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i673[1], i672.x)
  i672.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i673[2], i672.y)
  i672.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i673[3], i672.z)
  i672.space = i673[4]
  i672.randomized = !!i673[5]
  return i672
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i674 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i675 = data
  i674.enabled = !!i675[0]
  i674.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i675[1], i674.limit)
  i674.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i675[2], i674.limitX)
  i674.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i675[3], i674.limitY)
  i674.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i675[4], i674.limitZ)
  i674.dampen = i675[5]
  i674.separateAxes = !!i675[6]
  i674.space = i675[7]
  i674.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i675[8], i674.drag)
  i674.multiplyDragByParticleSize = !!i675[9]
  i674.multiplyDragByParticleVelocity = !!i675[10]
  return i674
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i676 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i677 = data
  request.r(i677[0], i677[1], 0, i676, 'mesh')
  i676.meshCount = i677[2]
  i676.activeVertexStreamsCount = i677[3]
  i676.alignment = i677[4]
  i676.renderMode = i677[5]
  i676.sortMode = i677[6]
  i676.lengthScale = i677[7]
  i676.velocityScale = i677[8]
  i676.cameraVelocityScale = i677[9]
  i676.normalDirection = i677[10]
  i676.sortingFudge = i677[11]
  i676.minParticleSize = i677[12]
  i676.maxParticleSize = i677[13]
  i676.pivot = new pc.Vec3( i677[14], i677[15], i677[16] )
  request.r(i677[17], i677[18], 0, i676, 'trailMaterial')
  i676.applyActiveColorSpace = !!i677[19]
  i676.enabled = !!i677[20]
  request.r(i677[21], i677[22], 0, i676, 'sharedMaterial')
  var i679 = i677[23]
  var i678 = []
  for(var i = 0; i < i679.length; i += 2) {
  request.r(i679[i + 0], i679[i + 1], 2, i678, '')
  }
  i676.sharedMaterials = i678
  i676.receiveShadows = !!i677[24]
  i676.shadowCastingMode = i677[25]
  i676.sortingLayerID = i677[26]
  i676.sortingOrder = i677[27]
  i676.lightmapIndex = i677[28]
  i676.lightmapSceneIndex = i677[29]
  i676.lightmapScaleOffset = new pc.Vec4( i677[30], i677[31], i677[32], i677[33] )
  i676.lightProbeUsage = i677[34]
  i676.reflectionProbeUsage = i677[35]
  return i676
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i682 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i683 = data
  i682.name = i683[0]
  i682.tagId = i683[1]
  i682.enabled = !!i683[2]
  i682.isStatic = !!i683[3]
  i682.layer = i683[4]
  return i682
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i684 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i685 = data
  i684.name = i685[0]
  i684.index = i685[1]
  i684.startup = !!i685[2]
  return i684
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i686 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i687 = data
  i686.aspect = i687[0]
  i686.orthographic = !!i687[1]
  i686.orthographicSize = i687[2]
  i686.backgroundColor = new pc.Color(i687[3], i687[4], i687[5], i687[6])
  i686.nearClipPlane = i687[7]
  i686.farClipPlane = i687[8]
  i686.fieldOfView = i687[9]
  i686.depth = i687[10]
  i686.clearFlags = i687[11]
  i686.cullingMask = i687[12]
  i686.rect = i687[13]
  request.r(i687[14], i687[15], 0, i686, 'targetTexture')
  i686.usePhysicalProperties = !!i687[16]
  i686.focalLength = i687[17]
  i686.sensorSize = new pc.Vec2( i687[18], i687[19] )
  i686.lensShift = new pc.Vec2( i687[20], i687[21] )
  i686.gateFit = i687[22]
  i686.commandBufferCount = i687[23]
  i686.cameraType = i687[24]
  i686.enabled = !!i687[25]
  return i686
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i688 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i689 = data
  request.r(i689[0], i689[1], 0, i688, 'm_FirstSelected')
  i688.m_sendNavigationEvents = !!i689[2]
  i688.m_DragThreshold = i689[3]
  return i688
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i690 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i691 = data
  i690.m_HorizontalAxis = i691[0]
  i690.m_VerticalAxis = i691[1]
  i690.m_SubmitButton = i691[2]
  i690.m_CancelButton = i691[3]
  i690.m_InputActionsPerSecond = i691[4]
  i690.m_RepeatDelay = i691[5]
  i690.m_ForceModuleActive = !!i691[6]
  i690.m_SendPointerHoverToParent = !!i691[7]
  return i690
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i692 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i693 = data
  i692.pivot = new pc.Vec2( i693[0], i693[1] )
  i692.anchorMin = new pc.Vec2( i693[2], i693[3] )
  i692.anchorMax = new pc.Vec2( i693[4], i693[5] )
  i692.sizeDelta = new pc.Vec2( i693[6], i693[7] )
  i692.anchoredPosition3D = new pc.Vec3( i693[8], i693[9], i693[10] )
  i692.rotation = new pc.Quat(i693[11], i693[12], i693[13], i693[14])
  i692.scale = new pc.Vec3( i693[15], i693[16], i693[17] )
  return i692
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i694 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i695 = data
  i694.planeDistance = i695[0]
  i694.referencePixelsPerUnit = i695[1]
  i694.isFallbackOverlay = !!i695[2]
  i694.renderMode = i695[3]
  i694.renderOrder = i695[4]
  i694.sortingLayerName = i695[5]
  i694.sortingOrder = i695[6]
  i694.scaleFactor = i695[7]
  request.r(i695[8], i695[9], 0, i694, 'worldCamera')
  i694.overrideSorting = !!i695[10]
  i694.pixelPerfect = !!i695[11]
  i694.targetDisplay = i695[12]
  i694.overridePixelPerfect = !!i695[13]
  i694.enabled = !!i695[14]
  return i694
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i696 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i697 = data
  i696.m_UiScaleMode = i697[0]
  i696.m_ReferencePixelsPerUnit = i697[1]
  i696.m_ScaleFactor = i697[2]
  i696.m_ReferenceResolution = new pc.Vec2( i697[3], i697[4] )
  i696.m_ScreenMatchMode = i697[5]
  i696.m_MatchWidthOrHeight = i697[6]
  i696.m_PhysicalUnit = i697[7]
  i696.m_FallbackScreenDPI = i697[8]
  i696.m_DefaultSpriteDPI = i697[9]
  i696.m_DynamicPixelsPerUnit = i697[10]
  i696.m_PresetInfoIsWorld = !!i697[11]
  return i696
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i698 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i699 = data
  i698.m_IgnoreReversedGraphics = !!i699[0]
  i698.m_BlockingObjects = i699[1]
  i698.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i699[2] )
  return i698
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i700 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i701 = data
  i700.cullTransparentMesh = !!i701[0]
  return i700
}

Deserializers["UnityEngine.UI.AspectRatioFitter"] = function (request, data, root) {
  var i702 = root || request.c( 'UnityEngine.UI.AspectRatioFitter' )
  var i703 = data
  i702.m_AspectMode = i703[0]
  i702.m_AspectRatio = i703[1]
  return i702
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i704 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i705 = data
  request.r(i705[0], i705[1], 0, i704, 'm_Texture')
  i704.m_UVRect = UnityEngine.Rect.MinMaxRect(i705[2], i705[3], i705[4], i705[5])
  request.r(i705[6], i705[7], 0, i704, 'm_Material')
  i704.m_Maskable = !!i705[8]
  i704.m_Color = new pc.Color(i705[9], i705[10], i705[11], i705[12])
  i704.m_RaycastTarget = !!i705[13]
  i704.m_RaycastPadding = new pc.Vec4( i705[14], i705[15], i705[16], i705[17] )
  return i704
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SortingGroup"] = function (request, data, root) {
  var i706 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SortingGroup' )
  var i707 = data
  i706.sortingLayerIndex = i707[0]
  i706.sortingOrder = i707[1]
  i706.sortingLayerName = i707[2]
  i706.enabled = !!i707[3]
  return i706
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D"] = function (request, data, root) {
  var i708 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D' )
  var i709 = data
  i708.bodyType = i709[0]
  request.r(i709[1], i709[2], 0, i708, 'material')
  i708.simulated = !!i709[3]
  i708.useAutoMass = !!i709[4]
  i708.mass = i709[5]
  i708.drag = i709[6]
  i708.angularDrag = i709[7]
  i708.gravityScale = i709[8]
  i708.collisionDetectionMode = i709[9]
  i708.sleepMode = i709[10]
  i708.constraints = i709[11]
  return i708
}

Deserializers["MonsterController"] = function (request, data, root) {
  var i710 = root || request.c( 'MonsterController' )
  var i711 = data
  var i713 = i711[0]
  var i712 = new (System.Collections.Generic.List$1(Bridge.ns('BodySprite')))
  for(var i = 0; i < i713.length; i += 1) {
    i712.add(request.d('BodySprite', i713[i + 0]));
  }
  i710.body = i712
  request.r(i711[1], i711[2], 0, i710, 'joint')
  var i715 = i711[3]
  var i714 = []
  for(var i = 0; i < i715.length; i += 2) {
  request.r(i715[i + 0], i715[i + 1], 2, i714, '')
  }
  i710.handSupports = i714
  var i717 = i711[4]
  var i716 = []
  for(var i = 0; i < i717.length; i += 2) {
  request.r(i717[i + 0], i717[i + 1], 2, i716, '')
  }
  i710.ropeStrands = i716
  request.r(i711[5], i711[6], 0, i710, 'rb')
  request.r(i711[7], i711[8], 0, i710, 'deadSFX')
  i710.force = new pc.Vec2( i711[9], i711[10] )
  return i710
}

Deserializers["BodySprite"] = function (request, data, root) {
  var i720 = root || request.c( 'BodySprite' )
  var i721 = data
  request.r(i721[0], i721[1], 0, i720, 'Renderer')
  request.r(i721[2], i721[3], 0, i720, 'ZombieSprite')
  return i720
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i726 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i727 = data
  i726.color = new pc.Color(i727[0], i727[1], i727[2], i727[3])
  request.r(i727[4], i727[5], 0, i726, 'sprite')
  i726.flipX = !!i727[6]
  i726.flipY = !!i727[7]
  i726.drawMode = i727[8]
  i726.size = new pc.Vec2( i727[9], i727[10] )
  i726.tileMode = i727[11]
  i726.adaptiveModeThreshold = i727[12]
  i726.maskInteraction = i727[13]
  i726.spriteSortPoint = i727[14]
  i726.enabled = !!i727[15]
  request.r(i727[16], i727[17], 0, i726, 'sharedMaterial')
  var i729 = i727[18]
  var i728 = []
  for(var i = 0; i < i729.length; i += 2) {
  request.r(i729[i + 0], i729[i + 1], 2, i728, '')
  }
  i726.sharedMaterials = i728
  i726.receiveShadows = !!i727[19]
  i726.shadowCastingMode = i727[20]
  i726.sortingLayerID = i727[21]
  i726.sortingOrder = i727[22]
  i726.lightmapIndex = i727[23]
  i726.lightmapSceneIndex = i727[24]
  i726.lightmapScaleOffset = new pc.Vec4( i727[25], i727[26], i727[27], i727[28] )
  i726.lightProbeUsage = i727[29]
  i726.reflectionProbeUsage = i727[30]
  return i726
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D"] = function (request, data, root) {
  var i730 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D' )
  var i731 = data
  i730.usedByComposite = !!i731[0]
  i730.autoTiling = !!i731[1]
  i730.size = new pc.Vec2( i731[2], i731[3] )
  i730.edgeRadius = i731[4]
  i730.enabled = !!i731[5]
  i730.isTrigger = !!i731[6]
  i730.usedByEffector = !!i731[7]
  i730.density = i731[8]
  i730.offset = new pc.Vec2( i731[9], i731[10] )
  request.r(i731[11], i731[12], 0, i730, 'material')
  return i730
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D"] = function (request, data, root) {
  var i732 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D' )
  var i733 = data
  i732.useLimits = !!i733[0]
  i732.limits = request.d('UnityEngine.JointAngleLimits2D', i733[1], i732.limits)
  i732.useMotor = !!i733[2]
  i732.motor = request.d('UnityEngine.JointMotor2D', i733[3], i732.motor)
  i732.anchor = new pc.Vec2( i733[4], i733[5] )
  i732.connectedAnchor = new pc.Vec2( i733[6], i733[7] )
  i732.autoConfigureConnectedAnchor = !!i733[8]
  request.r(i733[9], i733[10], 0, i732, 'connectedBody')
  i732.breakForce = i733[11]
  i732.breakTorque = i733[12]
  i732.enableCollision = !!i733[13]
  i732.enabled = !!i733[14]
  return i732
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.TargetJoint2D"] = function (request, data, root) {
  var i734 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.TargetJoint2D' )
  var i735 = data
  i734.autoConfigureTarget = !!i735[0]
  i734.target = new pc.Vec2( i735[1], i735[2] )
  i734.anchor = new pc.Vec2( i735[3], i735[4] )
  i734.maxForce = i735[5]
  i734.dampingRatio = i735[6]
  i734.frequency = i735[7]
  request.r(i735[8], i735[9], 0, i734, 'connectedBody')
  i734.breakForce = i735[10]
  i734.breakTorque = i735[11]
  i734.enableCollision = !!i735[12]
  i734.enabled = !!i735[13]
  return i734
}

Deserializers["BonkController"] = function (request, data, root) {
  var i736 = root || request.c( 'BonkController' )
  var i737 = data
  i736.target = i737[0]
  i736.maxBonk = i737[1]
  request.r(i737[2], i737[3], 0, i736, 'hitSound')
  request.r(i737[4], i737[5], 0, i736, 'sawBlade')
  return i736
}

Deserializers["ActiveOnActive"] = function (request, data, root) {
  var i738 = root || request.c( 'ActiveOnActive' )
  var i739 = data
  var i741 = i739[0]
  var i740 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i741.length; i += 2) {
  request.r(i741[i + 0], i741[i + 1], 1, i740, '')
  }
  i738.active = i740
  return i738
}

Deserializers["DropPiece"] = function (request, data, root) {
  var i744 = root || request.c( 'DropPiece' )
  var i745 = data
  request.r(i745[0], i745[1], 0, i744, 'joint')
  return i744
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.DistanceJoint2D"] = function (request, data, root) {
  var i746 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.DistanceJoint2D' )
  var i747 = data
  i746.distance = i747[0]
  i746.maxDistanceOnly = !!i747[1]
  i746.autoConfigureDistance = !!i747[2]
  i746.anchor = new pc.Vec2( i747[3], i747[4] )
  i746.connectedAnchor = new pc.Vec2( i747[5], i747[6] )
  i746.autoConfigureConnectedAnchor = !!i747[7]
  request.r(i747[8], i747[9], 0, i746, 'connectedBody')
  i746.breakForce = i747[10]
  i746.breakTorque = i747[11]
  i746.enableCollision = !!i747[12]
  i746.enabled = !!i747[13]
  return i746
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i748 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i749 = data
  request.r(i749[0], i749[1], 0, i748, 'animatorController')
  request.r(i749[2], i749[3], 0, i748, 'avatar')
  i748.updateMode = i749[4]
  i748.hasTransformHierarchy = !!i749[5]
  i748.applyRootMotion = !!i749[6]
  var i751 = i749[7]
  var i750 = []
  for(var i = 0; i < i751.length; i += 2) {
  request.r(i751[i + 0], i751[i + 1], 2, i750, '')
  }
  i748.humanBones = i750
  i748.enabled = !!i749[8]
  return i748
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i752 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i753 = data
  request.r(i753[0], i753[1], 0, i752, 'clip')
  request.r(i753[2], i753[3], 0, i752, 'outputAudioMixerGroup')
  i752.playOnAwake = !!i753[4]
  i752.loop = !!i753[5]
  i752.time = i753[6]
  i752.volume = i753[7]
  i752.pitch = i753[8]
  i752.enabled = !!i753[9]
  return i752
}

Deserializers["LabRagdoll"] = function (request, data, root) {
  var i754 = root || request.c( 'LabRagdoll' )
  var i755 = data
  request.r(i755[0], i755[1], 0, i754, 'torso')
  var i757 = i755[2]
  var i756 = []
  for(var i = 0; i < i757.length; i += 1) {
    i756.push( request.d('LabRagdoll+BodyPart', i757[i + 0]) );
  }
  i754.parts = i756
  i754.pixelsPerUnit = i755[3]
  i754.shockImpulse = new pc.Vec2( i755[4], i755[5] )
  return i754
}

Deserializers["LabRagdoll+BodyPart"] = function (request, data, root) {
  var i760 = root || request.c( 'LabRagdoll+BodyPart' )
  var i761 = data
  request.r(i761[0], i761[1], 0, i760, 'body')
  request.r(i761[2], i761[3], 0, i760, 'image')
  request.r(i761[4], i761[5], 0, i760, 'hinge')
  i760.hybridAnchor = new pc.Vec2( i761[6], i761[7] )
  return i760
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i762 = root || request.c( 'UnityEngine.UI.Button' )
  var i763 = data
  i762.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i763[0], i762.m_OnClick)
  i762.m_Navigation = request.d('UnityEngine.UI.Navigation', i763[1], i762.m_Navigation)
  i762.m_Transition = i763[2]
  i762.m_Colors = request.d('UnityEngine.UI.ColorBlock', i763[3], i762.m_Colors)
  i762.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i763[4], i762.m_SpriteState)
  i762.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i763[5], i762.m_AnimationTriggers)
  i762.m_Interactable = !!i763[6]
  request.r(i763[7], i763[8], 0, i762, 'm_TargetGraphic')
  return i762
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i764 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i765 = data
  i764.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i765[0], i764.m_PersistentCalls)
  return i764
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i766 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i767 = data
  var i769 = i767[0]
  var i768 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i769.length; i += 1) {
    i768.add(request.d('UnityEngine.Events.PersistentCall', i769[i + 0]));
  }
  i766.m_Calls = i768
  return i766
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i772 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i773 = data
  request.r(i773[0], i773[1], 0, i772, 'm_Target')
  i772.m_TargetAssemblyTypeName = i773[2]
  i772.m_MethodName = i773[3]
  i772.m_Mode = i773[4]
  i772.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i773[5], i772.m_Arguments)
  i772.m_CallState = i773[6]
  return i772
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i774 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i775 = data
  i774.m_Mode = i775[0]
  i774.m_WrapAround = !!i775[1]
  request.r(i775[2], i775[3], 0, i774, 'm_SelectOnUp')
  request.r(i775[4], i775[5], 0, i774, 'm_SelectOnDown')
  request.r(i775[6], i775[7], 0, i774, 'm_SelectOnLeft')
  request.r(i775[8], i775[9], 0, i774, 'm_SelectOnRight')
  return i774
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i776 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i777 = data
  i776.m_NormalColor = new pc.Color(i777[0], i777[1], i777[2], i777[3])
  i776.m_HighlightedColor = new pc.Color(i777[4], i777[5], i777[6], i777[7])
  i776.m_PressedColor = new pc.Color(i777[8], i777[9], i777[10], i777[11])
  i776.m_SelectedColor = new pc.Color(i777[12], i777[13], i777[14], i777[15])
  i776.m_DisabledColor = new pc.Color(i777[16], i777[17], i777[18], i777[19])
  i776.m_ColorMultiplier = i777[20]
  i776.m_FadeDuration = i777[21]
  return i776
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i778 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i779 = data
  request.r(i779[0], i779[1], 0, i778, 'm_HighlightedSprite')
  request.r(i779[2], i779[3], 0, i778, 'm_PressedSprite')
  request.r(i779[4], i779[5], 0, i778, 'm_SelectedSprite')
  request.r(i779[6], i779[7], 0, i778, 'm_DisabledSprite')
  return i778
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i780 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i781 = data
  i780.m_NormalTrigger = i781[0]
  i780.m_HighlightedTrigger = i781[1]
  i780.m_PressedTrigger = i781[2]
  i780.m_SelectedTrigger = i781[3]
  i780.m_DisabledTrigger = i781[4]
  return i780
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i782 = root || request.c( 'UnityEngine.UI.Image' )
  var i783 = data
  request.r(i783[0], i783[1], 0, i782, 'm_Sprite')
  i782.m_Type = i783[2]
  i782.m_PreserveAspect = !!i783[3]
  i782.m_FillCenter = !!i783[4]
  i782.m_FillMethod = i783[5]
  i782.m_FillAmount = i783[6]
  i782.m_FillClockwise = !!i783[7]
  i782.m_FillOrigin = i783[8]
  i782.m_UseSpriteMesh = !!i783[9]
  i782.m_PixelsPerUnitMultiplier = i783[10]
  request.r(i783[11], i783[12], 0, i782, 'm_Material')
  i782.m_Maskable = !!i783[13]
  i782.m_Color = new pc.Color(i783[14], i783[15], i783[16], i783[17])
  i782.m_RaycastTarget = !!i783[18]
  i782.m_RaycastPadding = new pc.Vec4( i783[19], i783[20], i783[21], i783[22] )
  return i782
}

Deserializers["ActiveOnClick"] = function (request, data, root) {
  var i784 = root || request.c( 'ActiveOnClick' )
  var i785 = data
  request.r(i785[0], i785[1], 0, i784, 'button')
  request.r(i785[2], i785[3], 0, i784, 'clickSound')
  var i787 = i785[4]
  var i786 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i787.length; i += 2) {
  request.r(i787[i + 0], i787[i + 1], 1, i786, '')
  }
  i784.active = i786
  return i784
}

Deserializers["DG.Tweening.DOTweenAnimation"] = function (request, data, root) {
  var i788 = root || request.c( 'DG.Tweening.DOTweenAnimation' )
  var i789 = data
  i788.targetIsSelf = !!i789[0]
  request.r(i789[1], i789[2], 0, i788, 'targetGO')
  i788.tweenTargetIsTargetGO = !!i789[3]
  i788.delay = i789[4]
  i788.duration = i789[5]
  i788.easeType = i789[6]
  i788.easeCurve = new pc.AnimationCurve( { keys_flow: i789[7] } )
  i788.loopType = i789[8]
  i788.loops = i789[9]
  i788.id = i789[10]
  i788.isRelative = !!i789[11]
  i788.isFrom = !!i789[12]
  i788.isIndependentUpdate = !!i789[13]
  i788.autoKill = !!i789[14]
  i788.autoGenerate = !!i789[15]
  i788.isActive = !!i789[16]
  i788.isValid = !!i789[17]
  request.r(i789[18], i789[19], 0, i788, 'target')
  i788.animationType = i789[20]
  i788.targetType = i789[21]
  i788.forcedTargetType = i789[22]
  i788.autoPlay = !!i789[23]
  i788.useTargetAsV3 = !!i789[24]
  i788.endValueFloat = i789[25]
  i788.endValueV3 = new pc.Vec3( i789[26], i789[27], i789[28] )
  i788.endValueV2 = new pc.Vec2( i789[29], i789[30] )
  i788.endValueColor = new pc.Color(i789[31], i789[32], i789[33], i789[34])
  i788.endValueString = i789[35]
  i788.endValueRect = UnityEngine.Rect.MinMaxRect(i789[36], i789[37], i789[38], i789[39])
  request.r(i789[40], i789[41], 0, i788, 'endValueTransform')
  i788.optionalBool0 = !!i789[42]
  i788.optionalBool1 = !!i789[43]
  i788.optionalFloat0 = i789[44]
  i788.optionalInt0 = i789[45]
  i788.optionalRotationMode = i789[46]
  i788.optionalScrambleMode = i789[47]
  i788.optionalShakeRandomnessMode = i789[48]
  i788.optionalString = i789[49]
  i788.updateType = i789[50]
  i788.isSpeedBased = !!i789[51]
  i788.hasOnStart = !!i789[52]
  i788.hasOnPlay = !!i789[53]
  i788.hasOnUpdate = !!i789[54]
  i788.hasOnStepComplete = !!i789[55]
  i788.hasOnComplete = !!i789[56]
  i788.hasOnTweenCreated = !!i789[57]
  i788.hasOnRewind = !!i789[58]
  i788.onStart = request.d('UnityEngine.Events.UnityEvent', i789[59], i788.onStart)
  i788.onPlay = request.d('UnityEngine.Events.UnityEvent', i789[60], i788.onPlay)
  i788.onUpdate = request.d('UnityEngine.Events.UnityEvent', i789[61], i788.onUpdate)
  i788.onStepComplete = request.d('UnityEngine.Events.UnityEvent', i789[62], i788.onStepComplete)
  i788.onComplete = request.d('UnityEngine.Events.UnityEvent', i789[63], i788.onComplete)
  i788.onTweenCreated = request.d('UnityEngine.Events.UnityEvent', i789[64], i788.onTweenCreated)
  i788.onRewind = request.d('UnityEngine.Events.UnityEvent', i789[65], i788.onRewind)
  return i788
}

Deserializers["UnityEngine.Events.UnityEvent"] = function (request, data, root) {
  var i790 = root || request.c( 'UnityEngine.Events.UnityEvent' )
  var i791 = data
  i790.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i791[0], i790.m_PersistentCalls)
  return i790
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i792 = root || request.c( 'UnityEngine.UI.Text' )
  var i793 = data
  i792.m_FontData = request.d('UnityEngine.UI.FontData', i793[0], i792.m_FontData)
  i792.m_Text = i793[1]
  request.r(i793[2], i793[3], 0, i792, 'm_Material')
  i792.m_Maskable = !!i793[4]
  i792.m_Color = new pc.Color(i793[5], i793[6], i793[7], i793[8])
  i792.m_RaycastTarget = !!i793[9]
  i792.m_RaycastPadding = new pc.Vec4( i793[10], i793[11], i793[12], i793[13] )
  return i792
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i794 = root || request.c( 'UnityEngine.UI.FontData' )
  var i795 = data
  request.r(i795[0], i795[1], 0, i794, 'm_Font')
  i794.m_FontSize = i795[2]
  i794.m_FontStyle = i795[3]
  i794.m_BestFit = !!i795[4]
  i794.m_MinSize = i795[5]
  i794.m_MaxSize = i795[6]
  i794.m_Alignment = i795[7]
  i794.m_AlignByGeometry = !!i795[8]
  i794.m_RichText = !!i795[9]
  i794.m_HorizontalOverflow = i795[10]
  i794.m_VerticalOverflow = i795[11]
  i794.m_LineSpacing = i795[12]
  return i794
}

Deserializers["GameController"] = function (request, data, root) {
  var i796 = root || request.c( 'GameController' )
  var i797 = data
  i796.OnNextLevel = request.d('System.Action', i797[0], i796.OnNextLevel)
  request.r(i797[1], i797[2], 0, i796, 'lab')
  request.r(i797[3], i797[4], 0, i796, 'sawStage')
  request.r(i797[5], i797[6], 0, i796, 'sawControls')
  request.r(i797[7], i797[8], 0, i796, 'acidStage')
  request.r(i797[9], i797[10], 0, i796, 'serumStage')
  request.r(i797[11], i797[12], 0, i796, 'sharedGround')
  var i799 = i797[13]
  var i798 = []
  for(var i = 0; i < i799.length; i += 2) {
  request.r(i799[i + 0], i799[i + 1], 2, i798, '')
  }
  i796.dna = i798
  var i801 = i797[14]
  var i800 = []
  for(var i = 0; i < i801.length; i += 1) {
    i800.push( request.d('ForestVariant', i801[i + 0]) );
  }
  i796.variants = i800
  request.r(i797[15], i797[16], 0, i796, 'acidSpecimen')
  var i803 = i797[17]
  var i802 = []
  for(var i = 0; i < i803.length; i += 2) {
  request.r(i803[i + 0], i803[i + 1], 2, i802, '')
  }
  i796.serumRagdoll = i802
  var i805 = i797[18]
  var i804 = []
  for(var i = 0; i < i805.length; i += 2) {
  request.r(i805[i + 0], i805[i + 1], 2, i804, '')
  }
  i796.ragdollRoots = i804
  request.r(i797[19], i797[20], 0, i796, 'labWorld')
  request.r(i797[21], i797[22], 0, i796, 'acidWorld')
  request.r(i797[23], i797[24], 0, i796, 'serumWorld')
  request.r(i797[25], i797[26], 0, i796, 'dnaSelectSound')
  request.r(i797[27], i797[28], 0, i796, 'sawMotor')
  request.r(i797[29], i797[30], 0, i796, 'acidMotion')
  request.r(i797[31], i797[32], 0, i796, 'fusion')
  var i807 = i797[33]
  var i806 = []
  for(var i = 0; i < i807.length; i += 2) {
  request.r(i807[i + 0], i807[i + 1], 2, i806, '')
  }
  i796.ragdoll = i806
  request.r(i797[34], i797[35], 0, i796, 'victim')
  request.r(i797[36], i797[37], 0, i796, 'surface')
  request.r(i797[38], i797[39], 0, i796, 'saw')
  request.r(i797[40], i797[41], 0, i796, 'hanging')
  var i809 = i797[42]
  var i808 = []
  for(var i = 0; i < i809.length; i += 2) {
  request.r(i809[i + 0], i809[i + 1], 2, i808, '')
  }
  i796.tutorialHands = i808
  request.r(i797[43], i797[44], 0, i796, 'acidBody')
  var i811 = i797[45]
  var i810 = []
  for(var i = 0; i < i811.length; i += 2) {
  request.r(i811[i + 0], i811[i + 1], 2, i810, '')
  }
  i796.serumChoices = i810
  return i796
}

Deserializers["System.Action"] = function (request, data, root) {
  var i812 = root || request.c( 'System.Action' )
  var i813 = data
  return i812
}

Deserializers["ForestVariant"] = function (request, data, root) {
  var i818 = root || request.c( 'ForestVariant' )
  var i819 = data
  request.r(i819[0], i819[1], 0, i818, 'dnaIcon')
  request.r(i819[2], i819[3], 0, i818, 'tail')
  var i821 = i819[4]
  var i820 = []
  for(var i = 0; i < i821.length; i += 2) {
    i820.push( new pc.Vec2( i821[i + 0], i821[i + 1] ) );
  }
  i818.labPivots = i820
  var i823 = i819[5]
  var i822 = []
  for(var i = 0; i < i823.length; i += 2) {
  request.r(i823[i + 0], i823[i + 1], 2, i822, '')
  }
  i818.parts = i822
  return i818
}

Deserializers["TargetController"] = function (request, data, root) {
  var i830 = root || request.c( 'TargetController' )
  var i831 = data
  var i833 = i831[0]
  var i832 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TargetJoint2D')))
  for(var i = 0; i < i833.length; i += 2) {
  request.r(i833[i + 0], i833[i + 1], 1, i832, '')
  }
  i830.listTarget = i832
  request.r(i831[1], i831[2], 0, i830, 'currentTarget')
  i830.index = i831[3]
  request.r(i831[4], i831[5], 0, i830, 'tut')
  request.r(i831[6], i831[7], 0, i830, 'tut2')
  request.r(i831[8], i831[9], 0, i830, 'tut3')
  return i830
}

Deserializers["LunaController"] = function (request, data, root) {
  var i836 = root || request.c( 'LunaController' )
  var i837 = data
  request.r(i837[0], i837[1], 0, i836, 'BGTexture')
  i836.UseTime = !!i837[2]
  i836.TimePlay = i837[3]
  i836.NumberLevel = i837[4]
  request.r(i837[5], i837[6], 0, i836, 'BGImage')
  var i839 = i837[7]
  var i838 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i839.length; i += 2) {
  request.r(i839[i + 0], i839[i + 1], 1, i838, '')
  }
  i836.CTA = i838
  request.r(i837[8], i837[9], 0, i836, 'choiceClick')
  request.r(i837[10], i837[11], 0, i836, 'endCard')
  return i836
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i842 = root || request.c( 'LayoutController' )
  var i843 = data
  request.r(i843[0], i843[1], 0, i842, 'mainCamera')
  i842.limitRatio = i843[2]
  i842.porPos = new pc.Vec3( i843[3], i843[4], i843[5] )
  i842.porSize = i843[6]
  i842.landPos = new pc.Vec3( i843[7], i843[8], i843[9] )
  i842.landSize = i843[10]
  return i842
}

Deserializers["AudioController"] = function (request, data, root) {
  var i844 = root || request.c( 'AudioController' )
  var i845 = data
  request.r(i845[0], i845[1], 0, i844, 'BGM')
  request.r(i845[2], i845[3], 0, i844, 'musicSource')
  request.r(i845[4], i845[5], 0, i844, 'pool')
  return i844
}

Deserializers["VFXController"] = function (request, data, root) {
  var i846 = root || request.c( 'VFXController' )
  var i847 = data
  request.r(i847[0], i847[1], 0, i846, 'bloodPrefab')
  request.r(i847[2], i847[3], 0, i846, 'pool')
  return i846
}

Deserializers["ForestPointer"] = function (request, data, root) {
  var i848 = root || request.c( 'ForestPointer' )
  var i849 = data
  request.r(i849[0], i849[1], 0, i848, 'game')
  return i848
}

Deserializers["LabFusion"] = function (request, data, root) {
  var i850 = root || request.c( 'LabFusion' )
  var i851 = data
  request.r(i851[0], i851[1], 0, i850, 'specimen')
  request.r(i851[2], i851[3], 0, i850, 'puppet')
  request.r(i851[4], i851[5], 0, i850, 'motion')
  request.r(i851[6], i851[7], 0, i850, 'electricity')
  request.r(i851[8], i851[9], 0, i850, 'shockSound')
  request.r(i851[10], i851[11], 0, i850, 'transformationSound')
  request.r(i851[12], i851[13], 0, i850, 'choiceTitle')
  var i853 = i851[14]
  var i852 = []
  for(var i = 0; i < i853.length; i += 2) {
  request.r(i853[i + 0], i853[i + 1], 2, i852, '')
  }
  i850.vials = i852
  var i855 = i851[15]
  var i854 = []
  for(var i = 0; i < i855.length; i += 2) {
  request.r(i855[i + 0], i855[i + 1], 2, i854, '')
  }
  i850.pipeMouths = i854
  return i850
}

Deserializers["AcidSpecimen"] = function (request, data, root) {
  var i856 = root || request.c( 'AcidSpecimen' )
  var i857 = data
  var i859 = i857[0]
  var i858 = []
  for(var i = 0; i < i859.length; i += 1) {
    i858.push( request.d('AcidSpecimen+Part', i859[i + 0]) );
  }
  i856.parts = i858
  request.r(i857[1], i857[2], 0, i856, 'atlas')
  i856.atlasPixelSize = new pc.Vec2( i857[3], i857[4] )
  request.r(i857[5], i857[6], 0, i856, 'liquidArtwork')
  request.r(i857[7], i857[8], 0, i856, 'bathArrow')
  request.r(i857[9], i857[10], 0, i856, 'acidSizzle')
  return i856
}

Deserializers["AcidSpecimen+Part"] = function (request, data, root) {
  var i862 = root || request.c( 'AcidSpecimen+Part' )
  var i863 = data
  request.r(i863[0], i863[1], 0, i862, 'joint')
  i862.pixelBounds = UnityEngine.Rect.MinMaxRect(i863[2], i863[3], i863[4], i863[5])
  var i865 = i863[6]
  var i864 = []
  for(var i = 0; i < i865.length; i += 4) {
    i864.push( new pc.Vec4( i865[i + 0], i865[i + 1], i865[i + 2], i865[i + 3] ) );
  }
  i862.layerOrigins = i864
  i862.boneOrigin = new pc.Vec2( i863[7], i863[8] )
  return i862
}

Deserializers["JointedSpecimen"] = function (request, data, root) {
  var i868 = root || request.c( 'JointedSpecimen' )
  var i869 = data
  var i871 = i869[0]
  var i870 = []
  for(var i = 0; i < i871.length; i += 1) {
    i870.push( request.d('JointedSpecimen+Joint', i871[i + 0]) );
  }
  i868.joints = i870
  request.r(i869[1], i869[2], 0, i868, 'torso')
  request.r(i869[3], i869[4], 0, i868, 'ropeAnchor')
  request.r(i869[5], i869[6], 0, i868, 'rope')
  request.r(i869[7], i869[8], 0, i868, 'tankArtwork')
  return i868
}

Deserializers["JointedSpecimen+Joint"] = function (request, data, root) {
  var i874 = root || request.c( 'JointedSpecimen+Joint' )
  var i875 = data
  request.r(i875[0], i875[1], 0, i874, 'part')
  i874.mass = i875[2]
  i874.colliderSize = new pc.Vec2( i875[3], i875[4] )
  i874.colliderCenter = new pc.Vec2( i875[5], i875[6] )
  i874.angleLimit = i875[7]
  return i874
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i876 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i877 = data
  i876.ambientIntensity = i877[0]
  i876.reflectionIntensity = i877[1]
  i876.ambientMode = i877[2]
  i876.ambientLight = new pc.Color(i877[3], i877[4], i877[5], i877[6])
  i876.ambientSkyColor = new pc.Color(i877[7], i877[8], i877[9], i877[10])
  i876.ambientGroundColor = new pc.Color(i877[11], i877[12], i877[13], i877[14])
  i876.ambientEquatorColor = new pc.Color(i877[15], i877[16], i877[17], i877[18])
  i876.fogColor = new pc.Color(i877[19], i877[20], i877[21], i877[22])
  i876.fogEndDistance = i877[23]
  i876.fogStartDistance = i877[24]
  i876.fogDensity = i877[25]
  i876.fog = !!i877[26]
  request.r(i877[27], i877[28], 0, i876, 'skybox')
  i876.fogMode = i877[29]
  var i879 = i877[30]
  var i878 = []
  for(var i = 0; i < i879.length; i += 1) {
    i878.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i879[i + 0]) );
  }
  i876.lightmaps = i878
  i876.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i877[31], i876.lightProbes)
  i876.lightmapsMode = i877[32]
  i876.mixedBakeMode = i877[33]
  i876.environmentLightingMode = i877[34]
  i876.ambientProbe = new pc.SphericalHarmonicsL2(i877[35])
  request.r(i877[36], i877[37], 0, i876, 'customReflection')
  request.r(i877[38], i877[39], 0, i876, 'defaultReflection')
  i876.defaultReflectionMode = i877[40]
  i876.defaultReflectionResolution = i877[41]
  i876.sunLightObjectId = i877[42]
  i876.pixelLightCount = i877[43]
  i876.defaultReflectionHDR = !!i877[44]
  i876.hasLightDataAsset = !!i877[45]
  i876.hasManualGenerate = !!i877[46]
  return i876
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i882 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i883 = data
  request.r(i883[0], i883[1], 0, i882, 'lightmapColor')
  request.r(i883[2], i883[3], 0, i882, 'lightmapDirection')
  request.r(i883[4], i883[5], 0, i882, 'shadowMask')
  return i882
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i884 = root || new UnityEngine.LightProbes()
  var i885 = data
  return i884
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i892 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i893 = data
  var i895 = i893[0]
  var i894 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i895.length; i += 1) {
    i894.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i895[i + 0]));
  }
  i892.ShaderCompilationErrors = i894
  i892.name = i893[1]
  i892.guid = i893[2]
  var i897 = i893[3]
  var i896 = []
  for(var i = 0; i < i897.length; i += 1) {
    i896.push( i897[i + 0] );
  }
  i892.shaderDefinedKeywords = i896
  var i899 = i893[4]
  var i898 = []
  for(var i = 0; i < i899.length; i += 1) {
    i898.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i899[i + 0]) );
  }
  i892.passes = i898
  var i901 = i893[5]
  var i900 = []
  for(var i = 0; i < i901.length; i += 1) {
    i900.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i901[i + 0]) );
  }
  i892.usePasses = i900
  var i903 = i893[6]
  var i902 = []
  for(var i = 0; i < i903.length; i += 1) {
    i902.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i903[i + 0]) );
  }
  i892.defaultParameterValues = i902
  request.r(i893[7], i893[8], 0, i892, 'unityFallbackShader')
  i892.readDepth = !!i893[9]
  i892.hasDepthOnlyPass = !!i893[10]
  i892.isCreatedByShaderGraph = !!i893[11]
  i892.disableBatching = !!i893[12]
  i892.compiled = !!i893[13]
  return i892
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i906 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i907 = data
  i906.shaderName = i907[0]
  i906.errorMessage = i907[1]
  return i906
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i912 = root || new pc.UnityShaderPass()
  var i913 = data
  i912.id = i913[0]
  i912.subShaderIndex = i913[1]
  i912.name = i913[2]
  i912.passType = i913[3]
  i912.grabPassTextureName = i913[4]
  i912.usePass = !!i913[5]
  i912.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i913[6], i912.zTest)
  i912.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i913[7], i912.zWrite)
  i912.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i913[8], i912.culling)
  i912.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i913[9], i912.blending)
  i912.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i913[10], i912.alphaBlending)
  i912.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i913[11], i912.colorWriteMask)
  i912.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i913[12], i912.offsetUnits)
  i912.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i913[13], i912.offsetFactor)
  i912.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i913[14], i912.stencilRef)
  i912.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i913[15], i912.stencilReadMask)
  i912.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i913[16], i912.stencilWriteMask)
  i912.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i913[17], i912.stencilOp)
  i912.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i913[18], i912.stencilOpFront)
  i912.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i913[19], i912.stencilOpBack)
  var i915 = i913[20]
  var i914 = []
  for(var i = 0; i < i915.length; i += 1) {
    i914.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i915[i + 0]) );
  }
  i912.tags = i914
  var i917 = i913[21]
  var i916 = []
  for(var i = 0; i < i917.length; i += 1) {
    i916.push( i917[i + 0] );
  }
  i912.passDefinedKeywords = i916
  var i919 = i913[22]
  var i918 = []
  for(var i = 0; i < i919.length; i += 1) {
    i918.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i919[i + 0]) );
  }
  i912.passDefinedKeywordGroups = i918
  var i921 = i913[23]
  var i920 = []
  for(var i = 0; i < i921.length; i += 1) {
    i920.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i921[i + 0]) );
  }
  i912.variants = i920
  var i923 = i913[24]
  var i922 = []
  for(var i = 0; i < i923.length; i += 1) {
    i922.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i923[i + 0]) );
  }
  i912.excludedVariants = i922
  i912.hasDepthReader = !!i913[25]
  return i912
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i924 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i925 = data
  i924.val = i925[0]
  i924.name = i925[1]
  return i924
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i926 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i927 = data
  i926.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i927[0], i926.src)
  i926.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i927[1], i926.dst)
  i926.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i927[2], i926.op)
  return i926
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i928 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i929 = data
  i928.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i929[0], i928.pass)
  i928.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i929[1], i928.fail)
  i928.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i929[2], i928.zFail)
  i928.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i929[3], i928.comp)
  return i928
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i932 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i933 = data
  i932.name = i933[0]
  i932.value = i933[1]
  return i932
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i936 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i937 = data
  var i939 = i937[0]
  var i938 = []
  for(var i = 0; i < i939.length; i += 1) {
    i938.push( i939[i + 0] );
  }
  i936.keywords = i938
  i936.hasDiscard = !!i937[1]
  return i936
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i942 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i943 = data
  i942.passId = i943[0]
  i942.subShaderIndex = i943[1]
  var i945 = i943[2]
  var i944 = []
  for(var i = 0; i < i945.length; i += 1) {
    i944.push( i945[i + 0] );
  }
  i942.keywords = i944
  i942.vertexProgram = i943[3]
  i942.fragmentProgram = i943[4]
  i942.exportedForWebGl2 = !!i943[5]
  i942.readDepth = !!i943[6]
  return i942
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i948 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i949 = data
  request.r(i949[0], i949[1], 0, i948, 'shader')
  i948.pass = i949[2]
  return i948
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i952 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i953 = data
  i952.name = i953[0]
  i952.type = i953[1]
  i952.value = new pc.Vec4( i953[2], i953[3], i953[4], i953[5] )
  i952.textureValue = i953[6]
  i952.shaderPropertyFlag = i953[7]
  return i952
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i954 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i955 = data
  i954.name = i955[0]
  request.r(i955[1], i955[2], 0, i954, 'texture')
  i954.aabb = i955[3]
  i954.vertices = i955[4]
  i954.triangles = i955[5]
  i954.textureRect = UnityEngine.Rect.MinMaxRect(i955[6], i955[7], i955[8], i955[9])
  i954.packedRect = UnityEngine.Rect.MinMaxRect(i955[10], i955[11], i955[12], i955[13])
  i954.border = new pc.Vec4( i955[14], i955[15], i955[16], i955[17] )
  i954.transparency = i955[18]
  i954.bounds = i955[19]
  i954.pixelsPerUnit = i955[20]
  i954.textureWidth = i955[21]
  i954.textureHeight = i955[22]
  i954.nativeSize = new pc.Vec2( i955[23], i955[24] )
  i954.pivot = new pc.Vec2( i955[25], i955[26] )
  i954.textureRectOffset = new pc.Vec2( i955[27], i955[28] )
  return i954
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i956 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i957 = data
  i956.name = i957[0]
  return i956
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i958 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i959 = data
  i958.name = i959[0]
  i958.wrapMode = i959[1]
  i958.isLooping = !!i959[2]
  i958.length = i959[3]
  var i961 = i959[4]
  var i960 = []
  for(var i = 0; i < i961.length; i += 1) {
    i960.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i961[i + 0]) );
  }
  i958.curves = i960
  var i963 = i959[5]
  var i962 = []
  for(var i = 0; i < i963.length; i += 1) {
    i962.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i963[i + 0]) );
  }
  i958.events = i962
  i958.halfPrecision = !!i959[6]
  i958._frameRate = i959[7]
  i958.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i959[8], i958.localBounds)
  i958.hasMuscleCurves = !!i959[9]
  var i965 = i959[10]
  var i964 = []
  for(var i = 0; i < i965.length; i += 1) {
    i964.push( i965[i + 0] );
  }
  i958.clipMuscleConstant = i964
  i958.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i959[11], i958.clipBindingConstant)
  return i958
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i968 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i969 = data
  i968.path = i969[0]
  i968.hash = i969[1]
  i968.componentType = i969[2]
  i968.property = i969[3]
  i968.keys = i969[4]
  var i971 = i969[5]
  var i970 = []
  for(var i = 0; i < i971.length; i += 1) {
    i970.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i971[i + 0]) );
  }
  i968.objectReferenceKeys = i970
  return i968
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i974 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i975 = data
  i974.time = i975[0]
  request.r(i975[1], i975[2], 0, i974, 'value')
  return i974
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i978 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i979 = data
  i978.functionName = i979[0]
  i978.floatParameter = i979[1]
  i978.intParameter = i979[2]
  i978.stringParameter = i979[3]
  request.r(i979[4], i979[5], 0, i978, 'objectReferenceParameter')
  i978.time = i979[6]
  return i978
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i980 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i981 = data
  i980.center = new pc.Vec3( i981[0], i981[1], i981[2] )
  i980.extends = new pc.Vec3( i981[3], i981[4], i981[5] )
  return i980
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i984 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i985 = data
  var i987 = i985[0]
  var i986 = []
  for(var i = 0; i < i987.length; i += 1) {
    i986.push( i987[i + 0] );
  }
  i984.genericBindings = i986
  var i989 = i985[1]
  var i988 = []
  for(var i = 0; i < i989.length; i += 1) {
    i988.push( i989[i + 0] );
  }
  i984.pptrCurveMapping = i988
  return i984
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i990 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i991 = data
  i990.name = i991[0]
  i990.ascent = i991[1]
  i990.originalLineHeight = i991[2]
  i990.fontSize = i991[3]
  var i993 = i991[4]
  var i992 = []
  for(var i = 0; i < i993.length; i += 1) {
    i992.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i993[i + 0]) );
  }
  i990.characterInfo = i992
  request.r(i991[5], i991[6], 0, i990, 'texture')
  i990.originalFontSize = i991[7]
  return i990
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i996 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i997 = data
  i996.index = i997[0]
  i996.advance = i997[1]
  i996.bearing = i997[2]
  i996.glyphWidth = i997[3]
  i996.glyphHeight = i997[4]
  i996.minX = i997[5]
  i996.maxX = i997[6]
  i996.minY = i997[7]
  i996.maxY = i997[8]
  i996.uvBottomLeftX = i997[9]
  i996.uvBottomLeftY = i997[10]
  i996.uvBottomRightX = i997[11]
  i996.uvBottomRightY = i997[12]
  i996.uvTopLeftX = i997[13]
  i996.uvTopLeftY = i997[14]
  i996.uvTopRightX = i997[15]
  i996.uvTopRightY = i997[16]
  return i996
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i998 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i999 = data
  i998.name = i999[0]
  var i1001 = i999[1]
  var i1000 = []
  for(var i = 0; i < i1001.length; i += 1) {
    i1000.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i1001[i + 0]) );
  }
  i998.layers = i1000
  var i1003 = i999[2]
  var i1002 = []
  for(var i = 0; i < i1003.length; i += 1) {
    i1002.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i1003[i + 0]) );
  }
  i998.parameters = i1002
  i998.animationClips = i999[3]
  i998.avatarUnsupported = i999[4]
  return i998
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i1006 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i1007 = data
  i1006.name = i1007[0]
  i1006.defaultWeight = i1007[1]
  i1006.blendingMode = i1007[2]
  i1006.avatarMask = i1007[3]
  i1006.syncedLayerIndex = i1007[4]
  i1006.syncedLayerAffectsTiming = !!i1007[5]
  i1006.syncedLayers = i1007[6]
  i1006.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1007[7], i1006.stateMachine)
  return i1006
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i1008 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i1009 = data
  i1008.id = i1009[0]
  i1008.name = i1009[1]
  i1008.path = i1009[2]
  var i1011 = i1009[3]
  var i1010 = []
  for(var i = 0; i < i1011.length; i += 1) {
    i1010.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i1011[i + 0]) );
  }
  i1008.states = i1010
  var i1013 = i1009[4]
  var i1012 = []
  for(var i = 0; i < i1013.length; i += 1) {
    i1012.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1013[i + 0]) );
  }
  i1008.machines = i1012
  var i1015 = i1009[5]
  var i1014 = []
  for(var i = 0; i < i1015.length; i += 1) {
    i1014.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1015[i + 0]) );
  }
  i1008.entryStateTransitions = i1014
  var i1017 = i1009[6]
  var i1016 = []
  for(var i = 0; i < i1017.length; i += 1) {
    i1016.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1017[i + 0]) );
  }
  i1008.exitStateTransitions = i1016
  var i1019 = i1009[7]
  var i1018 = []
  for(var i = 0; i < i1019.length; i += 1) {
    i1018.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1019[i + 0]) );
  }
  i1008.anyStateTransitions = i1018
  i1008.defaultStateId = i1009[8]
  return i1008
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i1022 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i1023 = data
  i1022.id = i1023[0]
  i1022.name = i1023[1]
  i1022.cycleOffset = i1023[2]
  i1022.cycleOffsetParameter = i1023[3]
  i1022.cycleOffsetParameterActive = !!i1023[4]
  i1022.mirror = !!i1023[5]
  i1022.mirrorParameter = i1023[6]
  i1022.mirrorParameterActive = !!i1023[7]
  i1022.motionId = i1023[8]
  i1022.nameHash = i1023[9]
  i1022.fullPathHash = i1023[10]
  i1022.speed = i1023[11]
  i1022.speedParameter = i1023[12]
  i1022.speedParameterActive = !!i1023[13]
  i1022.tag = i1023[14]
  i1022.tagHash = i1023[15]
  i1022.writeDefaultValues = !!i1023[16]
  var i1025 = i1023[17]
  var i1024 = []
  for(var i = 0; i < i1025.length; i += 2) {
  request.r(i1025[i + 0], i1025[i + 1], 2, i1024, '')
  }
  i1022.behaviours = i1024
  var i1027 = i1023[18]
  var i1026 = []
  for(var i = 0; i < i1027.length; i += 1) {
    i1026.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1027[i + 0]) );
  }
  i1022.transitions = i1026
  return i1022
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i1032 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i1033 = data
  i1032.fullPath = i1033[0]
  i1032.canTransitionToSelf = !!i1033[1]
  i1032.duration = i1033[2]
  i1032.exitTime = i1033[3]
  i1032.hasExitTime = !!i1033[4]
  i1032.hasFixedDuration = !!i1033[5]
  i1032.interruptionSource = i1033[6]
  i1032.offset = i1033[7]
  i1032.orderedInterruption = !!i1033[8]
  i1032.destinationStateId = i1033[9]
  i1032.isExit = !!i1033[10]
  i1032.mute = !!i1033[11]
  i1032.solo = !!i1033[12]
  var i1035 = i1033[13]
  var i1034 = []
  for(var i = 0; i < i1035.length; i += 1) {
    i1034.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1035[i + 0]) );
  }
  i1032.conditions = i1034
  return i1032
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i1040 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i1041 = data
  i1040.destinationStateId = i1041[0]
  i1040.isExit = !!i1041[1]
  i1040.mute = !!i1041[2]
  i1040.solo = !!i1041[3]
  var i1043 = i1041[4]
  var i1042 = []
  for(var i = 0; i < i1043.length; i += 1) {
    i1042.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1043[i + 0]) );
  }
  i1040.conditions = i1042
  return i1040
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i1046 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i1047 = data
  i1046.defaultBool = !!i1047[0]
  i1046.defaultFloat = i1047[1]
  i1046.defaultInt = i1047[2]
  i1046.name = i1047[3]
  i1046.nameHash = i1047[4]
  i1046.type = i1047[5]
  return i1046
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i1048 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i1049 = data
  i1048.useSafeMode = !!i1049[0]
  i1048.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i1049[1], i1048.safeModeOptions)
  i1048.timeScale = i1049[2]
  i1048.unscaledTimeScale = i1049[3]
  i1048.useSmoothDeltaTime = !!i1049[4]
  i1048.maxSmoothUnscaledTime = i1049[5]
  i1048.rewindCallbackMode = i1049[6]
  i1048.showUnityEditorReport = !!i1049[7]
  i1048.logBehaviour = i1049[8]
  i1048.drawGizmos = !!i1049[9]
  i1048.defaultRecyclable = !!i1049[10]
  i1048.defaultAutoPlay = i1049[11]
  i1048.defaultUpdateType = i1049[12]
  i1048.defaultTimeScaleIndependent = !!i1049[13]
  i1048.defaultEaseType = i1049[14]
  i1048.defaultEaseOvershootOrAmplitude = i1049[15]
  i1048.defaultEasePeriod = i1049[16]
  i1048.defaultAutoKill = !!i1049[17]
  i1048.defaultLoopType = i1049[18]
  i1048.debugMode = !!i1049[19]
  i1048.debugStoreTargetId = !!i1049[20]
  i1048.showPreviewPanel = !!i1049[21]
  i1048.storeSettingsLocation = i1049[22]
  i1048.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i1049[23], i1048.modules)
  i1048.createASMDEF = !!i1049[24]
  i1048.showPlayingTweens = !!i1049[25]
  i1048.showPausedTweens = !!i1049[26]
  return i1048
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i1050 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i1051 = data
  i1050.logBehaviour = i1051[0]
  i1050.nestedTweenFailureBehaviour = i1051[1]
  return i1050
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i1052 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i1053 = data
  i1052.showPanel = !!i1053[0]
  i1052.audioEnabled = !!i1053[1]
  i1052.physicsEnabled = !!i1053[2]
  i1052.physics2DEnabled = !!i1053[3]
  i1052.spriteEnabled = !!i1053[4]
  i1052.uiEnabled = !!i1053[5]
  i1052.textMeshProEnabled = !!i1053[6]
  i1052.tk2DEnabled = !!i1053[7]
  i1052.deAudioEnabled = !!i1053[8]
  i1052.deUnityExtendedEnabled = !!i1053[9]
  i1052.epoOutlineEnabled = !!i1053[10]
  return i1052
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1054 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1055 = data
  var i1057 = i1055[0]
  var i1056 = []
  for(var i = 0; i < i1057.length; i += 1) {
    i1056.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1057[i + 0]) );
  }
  i1054.files = i1056
  i1054.componentToPrefabIds = i1055[1]
  return i1054
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1060 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1061 = data
  i1060.path = i1061[0]
  request.r(i1061[1], i1061[2], 0, i1060, 'unityObject')
  return i1060
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1062 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1063 = data
  var i1065 = i1063[0]
  var i1064 = []
  for(var i = 0; i < i1065.length; i += 1) {
    i1064.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1065[i + 0]) );
  }
  i1062.scriptsExecutionOrder = i1064
  var i1067 = i1063[1]
  var i1066 = []
  for(var i = 0; i < i1067.length; i += 1) {
    i1066.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1067[i + 0]) );
  }
  i1062.sortingLayers = i1066
  var i1069 = i1063[2]
  var i1068 = []
  for(var i = 0; i < i1069.length; i += 1) {
    i1068.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1069[i + 0]) );
  }
  i1062.cullingLayers = i1068
  i1062.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1063[3], i1062.timeSettings)
  i1062.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1063[4], i1062.physicsSettings)
  i1062.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1063[5], i1062.physics2DSettings)
  i1062.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1063[6], i1062.qualitySettings)
  i1062.enableRealtimeShadows = !!i1063[7]
  i1062.enableAutoInstancing = !!i1063[8]
  i1062.enableStaticBatching = !!i1063[9]
  i1062.enableDynamicBatching = !!i1063[10]
  i1062.usePreservativeDynamicBatching = !!i1063[11]
  i1062.lightmapEncodingQuality = i1063[12]
  i1062.desiredColorSpace = i1063[13]
  var i1071 = i1063[14]
  var i1070 = []
  for(var i = 0; i < i1071.length; i += 1) {
    i1070.push( i1071[i + 0] );
  }
  i1062.allTags = i1070
  return i1062
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1074 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1075 = data
  i1074.name = i1075[0]
  i1074.value = i1075[1]
  return i1074
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1078 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1079 = data
  i1078.id = i1079[0]
  i1078.name = i1079[1]
  i1078.value = i1079[2]
  return i1078
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1082 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1083 = data
  i1082.id = i1083[0]
  i1082.name = i1083[1]
  return i1082
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1084 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1085 = data
  i1084.fixedDeltaTime = i1085[0]
  i1084.maximumDeltaTime = i1085[1]
  i1084.timeScale = i1085[2]
  i1084.maximumParticleTimestep = i1085[3]
  return i1084
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1086 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1087 = data
  i1086.gravity = new pc.Vec3( i1087[0], i1087[1], i1087[2] )
  i1086.defaultSolverIterations = i1087[3]
  i1086.bounceThreshold = i1087[4]
  i1086.autoSyncTransforms = !!i1087[5]
  i1086.autoSimulation = !!i1087[6]
  var i1089 = i1087[7]
  var i1088 = []
  for(var i = 0; i < i1089.length; i += 1) {
    i1088.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1089[i + 0]) );
  }
  i1086.collisionMatrix = i1088
  return i1086
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1092 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1093 = data
  i1092.enabled = !!i1093[0]
  i1092.layerId = i1093[1]
  i1092.otherLayerId = i1093[2]
  return i1092
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1094 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1095 = data
  request.r(i1095[0], i1095[1], 0, i1094, 'material')
  i1094.gravity = new pc.Vec2( i1095[2], i1095[3] )
  i1094.positionIterations = i1095[4]
  i1094.velocityIterations = i1095[5]
  i1094.velocityThreshold = i1095[6]
  i1094.maxLinearCorrection = i1095[7]
  i1094.maxAngularCorrection = i1095[8]
  i1094.maxTranslationSpeed = i1095[9]
  i1094.maxRotationSpeed = i1095[10]
  i1094.baumgarteScale = i1095[11]
  i1094.baumgarteTOIScale = i1095[12]
  i1094.timeToSleep = i1095[13]
  i1094.linearSleepTolerance = i1095[14]
  i1094.angularSleepTolerance = i1095[15]
  i1094.defaultContactOffset = i1095[16]
  i1094.autoSimulation = !!i1095[17]
  i1094.queriesHitTriggers = !!i1095[18]
  i1094.queriesStartInColliders = !!i1095[19]
  i1094.callbacksOnDisable = !!i1095[20]
  i1094.reuseCollisionCallbacks = !!i1095[21]
  i1094.autoSyncTransforms = !!i1095[22]
  var i1097 = i1095[23]
  var i1096 = []
  for(var i = 0; i < i1097.length; i += 1) {
    i1096.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1097[i + 0]) );
  }
  i1094.collisionMatrix = i1096
  return i1094
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1100 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1101 = data
  i1100.enabled = !!i1101[0]
  i1100.layerId = i1101[1]
  i1100.otherLayerId = i1101[2]
  return i1100
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1102 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1103 = data
  var i1105 = i1103[0]
  var i1104 = []
  for(var i = 0; i < i1105.length; i += 1) {
    i1104.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1105[i + 0]) );
  }
  i1102.qualityLevels = i1104
  var i1107 = i1103[1]
  var i1106 = []
  for(var i = 0; i < i1107.length; i += 1) {
    i1106.push( i1107[i + 0] );
  }
  i1102.names = i1106
  i1102.shadows = i1103[2]
  i1102.anisotropicFiltering = i1103[3]
  i1102.antiAliasing = i1103[4]
  i1102.lodBias = i1103[5]
  i1102.shadowCascades = i1103[6]
  i1102.shadowDistance = i1103[7]
  i1102.shadowmaskMode = i1103[8]
  i1102.shadowProjection = i1103[9]
  i1102.shadowResolution = i1103[10]
  i1102.softParticles = !!i1103[11]
  i1102.softVegetation = !!i1103[12]
  i1102.activeColorSpace = i1103[13]
  i1102.desiredColorSpace = i1103[14]
  i1102.masterTextureLimit = i1103[15]
  i1102.maxQueuedFrames = i1103[16]
  i1102.particleRaycastBudget = i1103[17]
  i1102.pixelLightCount = i1103[18]
  i1102.realtimeReflectionProbes = !!i1103[19]
  i1102.shadowCascade2Split = i1103[20]
  i1102.shadowCascade4Split = new pc.Vec3( i1103[21], i1103[22], i1103[23] )
  i1102.streamingMipmapsActive = !!i1103[24]
  i1102.vSyncCount = i1103[25]
  i1102.asyncUploadBufferSize = i1103[26]
  i1102.asyncUploadTimeSlice = i1103[27]
  i1102.billboardsFaceCameraPosition = !!i1103[28]
  i1102.shadowNearPlaneOffset = i1103[29]
  i1102.streamingMipmapsMemoryBudget = i1103[30]
  i1102.maximumLODLevel = i1103[31]
  i1102.streamingMipmapsAddAllCameras = !!i1103[32]
  i1102.streamingMipmapsMaxLevelReduction = i1103[33]
  i1102.streamingMipmapsRenderersPerFrame = i1103[34]
  i1102.resolutionScalingFixedDPIFactor = i1103[35]
  i1102.streamingMipmapsMaxFileIORequests = i1103[36]
  i1102.currentQualityLevel = i1103[37]
  return i1102
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i1110 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i1111 = data
  request.r(i1111[0], i1111[1], 0, i1110, 'm_ObjectArgument')
  i1110.m_ObjectArgumentAssemblyTypeName = i1111[2]
  i1110.m_IntArgument = i1111[3]
  i1110.m_FloatArgument = i1111[4]
  i1110.m_StringArgument = i1111[5]
  i1110.m_BoolArgument = !!i1111[6]
  return i1110
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i1114 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i1115 = data
  i1114.mode = i1115[0]
  i1114.parameter = i1115[1]
  i1114.threshold = i1115[2]
  return i1114
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystem":{"main":0,"colorBySpeed":1,"colorOverLifetime":2,"emission":3,"rotationBySpeed":4,"rotationOverLifetime":5,"shape":6,"sizeBySpeed":7,"sizeOverLifetime":8,"textureSheetAnimation":9,"velocityOverLifetime":10,"noise":11,"inheritVelocity":12,"forceOverLifetime":13,"limitVelocityOverLifetime":14,"useAutoRandomSeed":15,"randomSeed":16},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule":{"duration":0,"loop":1,"prewarm":2,"startDelay":3,"startLifetime":4,"startSpeed":5,"startSize3D":6,"startSizeX":7,"startSizeY":8,"startSizeZ":9,"startRotation3D":10,"startRotationX":11,"startRotationY":12,"startRotationZ":13,"startColor":14,"gravityModifier":15,"simulationSpace":16,"customSimulationSpace":17,"simulationSpeed":19,"useUnscaledTime":20,"scalingMode":21,"playOnAwake":22,"maxParticles":23,"emitterVelocityMode":24,"stopAction":25},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve":{"mode":0,"curveMin":1,"curveMax":2,"curveMultiplier":3,"constantMin":4,"constantMax":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient":{"mode":0,"gradientMin":1,"gradientMax":2,"colorMin":3,"colorMax":7},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient":{"mode":0,"colorKeys":1,"alphaKeys":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule":{"enabled":0,"color":1,"range":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey":{"color":0,"time":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey":{"alpha":0,"time":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule":{"enabled":0,"color":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule":{"enabled":0,"rateOverTime":1,"rateOverDistance":2,"bursts":3},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst":{"count":0,"cycleCount":1,"minCount":2,"maxCount":3,"repeatInterval":4,"time":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule":{"enabled":0,"shapeType":1,"randomDirectionAmount":2,"sphericalDirectionAmount":3,"randomPositionAmount":4,"alignToDirection":5,"radius":6,"radiusMode":7,"radiusSpread":8,"radiusSpeed":9,"radiusThickness":10,"angle":11,"length":12,"boxThickness":13,"meshShapeType":16,"mesh":17,"meshRenderer":19,"skinnedMeshRenderer":21,"useMeshMaterialIndex":23,"meshMaterialIndex":24,"useMeshColors":25,"normalOffset":26,"arc":27,"arcMode":28,"arcSpread":29,"arcSpeed":30,"donutRadius":31,"position":32,"rotation":35,"scale":38},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule":{"enabled":0,"mode":1,"animation":2,"numTilesX":3,"numTilesY":4,"useRandomRow":5,"frameOverTime":6,"startFrame":7,"cycleCount":8,"rowIndex":9,"flipU":10,"flipV":11,"spriteCount":12,"sprites":13},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"radial":4,"speedModifier":5,"space":6,"orbitalX":7,"orbitalY":8,"orbitalZ":9,"orbitalOffsetX":10,"orbitalOffsetY":11,"orbitalOffsetZ":12},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule":{"enabled":0,"separateAxes":1,"strengthX":2,"strengthY":3,"strengthZ":4,"frequency":5,"damping":6,"octaveCount":7,"octaveMultiplier":8,"octaveScale":9,"quality":10,"scrollSpeed":11,"scrollSpeedMultiplier":12,"remapEnabled":13,"remapX":14,"remapY":15,"remapZ":16,"positionAmount":17,"rotationAmount":18,"sizeAmount":19},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule":{"enabled":0,"mode":1,"curve":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"space":4,"randomized":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule":{"enabled":0,"limit":1,"limitX":2,"limitY":3,"limitZ":4,"dampen":5,"separateAxes":6,"space":7,"drag":8,"multiplyDragByParticleSize":9,"multiplyDragByParticleVelocity":10},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer":{"mesh":0,"meshCount":2,"activeVertexStreamsCount":3,"alignment":4,"renderMode":5,"sortMode":6,"lengthScale":7,"velocityScale":8,"cameraVelocityScale":9,"normalDirection":10,"sortingFudge":11,"minParticleSize":12,"maxParticleSize":13,"pivot":14,"trailMaterial":17,"applyActiveColorSpace":19,"enabled":20,"sharedMaterial":21,"sharedMaterials":23,"receiveShadows":24,"shadowCastingMode":25,"sortingLayerID":26,"sortingOrder":27,"lightmapIndex":28,"lightmapSceneIndex":29,"lightmapScaleOffset":30,"lightProbeUsage":34,"reflectionProbeUsage":35},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.SortingGroup":{"sortingLayerIndex":0,"sortingOrder":1,"sortingLayerName":2,"enabled":3},"Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D":{"bodyType":0,"material":1,"simulated":3,"useAutoMass":4,"mass":5,"drag":6,"angularDrag":7,"gravityScale":8,"collisionDetectionMode":9,"sleepMode":10,"constraints":11},"Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer":{"color":0,"sprite":4,"flipX":6,"flipY":7,"drawMode":8,"size":9,"tileMode":11,"adaptiveModeThreshold":12,"maskInteraction":13,"spriteSortPoint":14,"enabled":15,"sharedMaterial":16,"sharedMaterials":18,"receiveShadows":19,"shadowCastingMode":20,"sortingLayerID":21,"sortingOrder":22,"lightmapIndex":23,"lightmapSceneIndex":24,"lightmapScaleOffset":25,"lightProbeUsage":29,"reflectionProbeUsage":30},"Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D":{"usedByComposite":0,"autoTiling":1,"size":2,"edgeRadius":4,"enabled":5,"isTrigger":6,"usedByEffector":7,"density":8,"offset":9,"material":11},"Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D":{"useLimits":0,"limits":1,"useMotor":2,"motor":3,"anchor":4,"connectedAnchor":6,"autoConfigureConnectedAnchor":8,"connectedBody":9,"breakForce":11,"breakTorque":12,"enableCollision":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.TargetJoint2D":{"autoConfigureTarget":0,"target":1,"anchor":3,"maxForce":5,"dampingRatio":6,"frequency":7,"connectedBody":8,"breakForce":10,"breakTorque":11,"enableCollision":12,"enabled":13},"Luna.Unity.DTO.UnityEngine.Components.DistanceJoint2D":{"distance":0,"maxDistanceOnly":1,"autoConfigureDistance":2,"anchor":3,"connectedAnchor":5,"autoConfigureConnectedAnchor":7,"connectedBody":8,"breakForce":10,"breakTorque":11,"enableCollision":12,"enabled":13},"Luna.Unity.DTO.UnityEngine.Components.Animator":{"animatorController":0,"avatar":2,"updateMode":4,"hasTransformHierarchy":5,"applyRootMotion":6,"humanBones":7,"enabled":8},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip":{"name":0,"wrapMode":1,"isLooping":2,"length":3,"curves":4,"events":5,"halfPrecision":6,"_frameRate":7,"localBounds":8,"hasMuscleCurves":9,"clipMuscleConstant":10,"clipBindingConstant":11},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve":{"path":0,"hash":1,"componentType":2,"property":3,"keys":4,"objectReferenceKeys":5},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey":{"time":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent":{"functionName":0,"floatParameter":1,"intParameter":2,"stringParameter":3,"objectReferenceParameter":4,"time":6},"Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds":{"center":0,"extends":3},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant":{"genericBindings":0,"pptrCurveMapping":1},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController":{"name":0,"layers":1,"parameters":2,"animationClips":3,"avatarUnsupported":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer":{"name":0,"defaultWeight":1,"blendingMode":2,"avatarMask":3,"syncedLayerIndex":4,"syncedLayerAffectsTiming":5,"syncedLayers":6,"stateMachine":7},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine":{"id":0,"name":1,"path":2,"states":3,"machines":4,"entryStateTransitions":5,"exitStateTransitions":6,"anyStateTransitions":7,"defaultStateId":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState":{"id":0,"name":1,"cycleOffset":2,"cycleOffsetParameter":3,"cycleOffsetParameterActive":4,"mirror":5,"mirrorParameter":6,"mirrorParameterActive":7,"motionId":8,"nameHash":9,"fullPathHash":10,"speed":11,"speedParameter":12,"speedParameterActive":13,"tag":14,"tagHash":15,"writeDefaultValues":16,"behaviours":17,"transitions":18},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition":{"fullPath":0,"canTransitionToSelf":1,"duration":2,"exitTime":3,"hasExitTime":4,"hasFixedDuration":5,"interruptionSource":6,"offset":7,"orderedInterruption":8,"destinationStateId":9,"isExit":10,"mute":11,"solo":12,"conditions":13},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition":{"destinationStateId":0,"isExit":1,"mute":2,"solo":3,"conditions":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter":{"defaultBool":0,"defaultFloat":1,"defaultInt":2,"name":3,"nameHash":4,"type":5},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition":{"mode":0,"parameter":1,"threshold":2}}

Deserializers.requiredComponents = {"54":[55],"56":[55],"57":[55],"58":[55],"59":[55],"60":[55],"61":[62],"63":[6],"64":[65],"66":[65],"67":[65],"68":[65],"69":[65],"70":[65],"71":[19],"72":[19],"73":[19],"74":[19],"31":[19],"75":[19],"27":[19],"76":[19],"77":[19],"24":[19],"78":[19],"79":[19],"80":[19],"81":[6],"82":[83],"84":[85],"86":[85],"12":[11],"87":[22],"88":[6],"89":[90],"91":[11],"92":[15,11],"93":[83],"94":[15,11],"95":[11],"96":[11],"97":[83,11],"98":[11,15],"99":[100],"101":[100],"102":[100],"103":[11],"104":[11],"14":[12],"38":[15,11],"16":[11],"13":[12],"105":[11],"106":[11],"107":[11],"108":[11],"109":[11],"110":[11],"111":[11],"112":[11],"113":[11],"17":[15,11],"114":[11],"115":[11],"116":[11],"117":[11],"41":[15,11],"118":[11],"119":[9],"120":[9],"10":[9],"121":[9],"122":[6],"123":[6]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Transform","UnityEngine.ParticleSystem","UnityEngine.ParticleSystemRenderer","UnityEngine.Material","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.RawImage","UnityEngine.Rendering.SortingGroup","UnityEngine.Rigidbody2D","UnityEngine.MonoBehaviour","MonsterController","UnityEngine.SpriteRenderer","UnityEngine.Sprite","UnityEngine.TargetJoint2D","UnityEngine.AudioClip","UnityEngine.BoxCollider2D","UnityEngine.HingeJoint2D","BonkController","ActiveOnActive","UnityEngine.GameObject","UnityEngine.DistanceJoint2D","DropPiece","UnityEngine.Animator","UnityEditor.Animations.AnimatorController","UnityEngine.AudioSource","LabRagdoll","UnityEngine.UI.Button","UnityEngine.UI.Image","ActiveOnClick","DG.Tweening.DOTweenAnimation","UnityEngine.UI.Text","UnityEngine.Font","GameController","AcidSpecimen","JointedSpecimen","LabFusion","TargetController","LunaController","LayoutController","AudioController","VFXController","ForestPointer","DG.Tweening.Core.DOTweenSettings","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.Mask","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.ScrollRect","UnityEngine.UI.Scrollbar","UnityEngine.UI.Slider","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.78f1";

Deserializers.productName = "SSP_Luna-SSP_V01";

Deserializers.lunaInitializationTime = "12/16/2026 09:27:33";

Deserializers.lunaDaysRunning = "2.0";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_TamNTM_PSF_V10_YenTTH";

Deserializers.lunaAppID = "43647";

Deserializers.projectId = "01d8b819bddb11e4ea7a644267642880";

Deserializers.packagesInfo = "com.unity.timeline: 1.8.12\ncom.unity.ugui: 2.0.0";

Deserializers.externalJsLibraries = "";

Deserializers.androidLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.androidLink?window.$environment.packageConfig.androidLink:'Empty';

Deserializers.iosLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.iosLink?window.$environment.packageConfig.iosLink:'Empty';

Deserializers.base64Enabled = "True";

Deserializers.minifyEnabled = "True";

Deserializers.isForceUncompressed = "False";

Deserializers.isAntiAliasingEnabled = "False";

Deserializers.isRuntimeAnalysisEnabledForCode = "False";

Deserializers.runtimeAnalysisExcludedClassesCount = "1747";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4888";

Deserializers.runtimeAnalysisExcludedModules = "physics3d";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "False";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "Android";

Deserializers.applicationIdentifier = "com.DefaultCompany.SSP_LunaSSP_V01";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 24;

Deserializers.linearColorSpace = true;

Deserializers.buildID = "70af9b90-89b5-4afe-bce4-67719b05abf5";

Deserializers.runtimeInitializeOnLoadInfos = [[["Unity","PerformanceTesting","PerformanceTest","ResetStaticsOnLoad"],["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","Timeline","AnimatorBindingCache","ResetStaticsOnLoad"],["UnityEngine","Timeline","TrackAsset","ResetStaticsOnLoad"],["UnityEngine","Timeline","AnimationPreviewUtilities","ResetStaticsOnLoad"],["Unity","PerformanceTesting","Data","RunSettings","ResetStaticsOnLoad"],["Unity","PerformanceTesting","PlayerCallbacks","ResetStaticsOnLoad"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

