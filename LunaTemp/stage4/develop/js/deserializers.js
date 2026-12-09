var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i920 = root || request.c( 'UnityEngine.JointSpring' )
  var i921 = data
  i920.spring = i921[0]
  i920.damper = i921[1]
  i920.targetPosition = i921[2]
  return i920
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i922 = root || request.c( 'UnityEngine.JointMotor' )
  var i923 = data
  i922.m_TargetVelocity = i923[0]
  i922.m_Force = i923[1]
  i922.m_FreeSpin = i923[2]
  return i922
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i924 = root || request.c( 'UnityEngine.JointLimits' )
  var i925 = data
  i924.m_Min = i925[0]
  i924.m_Max = i925[1]
  i924.m_Bounciness = i925[2]
  i924.m_BounceMinVelocity = i925[3]
  i924.m_ContactDistance = i925[4]
  i924.minBounce = i925[5]
  i924.maxBounce = i925[6]
  return i924
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i926 = root || request.c( 'UnityEngine.JointDrive' )
  var i927 = data
  i926.m_PositionSpring = i927[0]
  i926.m_PositionDamper = i927[1]
  i926.m_MaximumForce = i927[2]
  i926.m_UseAcceleration = i927[3]
  return i926
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i928 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i929 = data
  i928.m_Spring = i929[0]
  i928.m_Damper = i929[1]
  return i928
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i930 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i931 = data
  i930.m_Limit = i931[0]
  i930.m_Bounciness = i931[1]
  i930.m_ContactDistance = i931[2]
  return i930
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i932 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i933 = data
  i932.m_ExtremumSlip = i933[0]
  i932.m_ExtremumValue = i933[1]
  i932.m_AsymptoteSlip = i933[2]
  i932.m_AsymptoteValue = i933[3]
  i932.m_Stiffness = i933[4]
  return i932
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i934 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i935 = data
  i934.m_LowerAngle = i935[0]
  i934.m_UpperAngle = i935[1]
  return i934
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i936 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i937 = data
  i936.m_MotorSpeed = i937[0]
  i936.m_MaximumMotorTorque = i937[1]
  return i936
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i938 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i939 = data
  i938.m_DampingRatio = i939[0]
  i938.m_Frequency = i939[1]
  i938.m_Angle = i939[2]
  return i938
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i940 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i941 = data
  i940.m_LowerTranslation = i941[0]
  i940.m_UpperTranslation = i941[1]
  return i940
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i942 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i943 = data
  i942.position = new pc.Vec3( i943[0], i943[1], i943[2] )
  i942.scale = new pc.Vec3( i943[3], i943[4], i943[5] )
  i942.rotation = new pc.Quat(i943[6], i943[7], i943[8], i943[9])
  return i942
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i944 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i945 = data
  i944.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i945[0], i944.main)
  i944.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i945[1], i944.colorBySpeed)
  i944.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i945[2], i944.colorOverLifetime)
  i944.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i945[3], i944.emission)
  i944.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i945[4], i944.rotationBySpeed)
  i944.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i945[5], i944.rotationOverLifetime)
  i944.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i945[6], i944.shape)
  i944.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i945[7], i944.sizeBySpeed)
  i944.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i945[8], i944.sizeOverLifetime)
  i944.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i945[9], i944.textureSheetAnimation)
  i944.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i945[10], i944.velocityOverLifetime)
  i944.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i945[11], i944.noise)
  i944.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i945[12], i944.inheritVelocity)
  i944.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i945[13], i944.forceOverLifetime)
  i944.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i945[14], i944.limitVelocityOverLifetime)
  i944.useAutoRandomSeed = !!i945[15]
  i944.randomSeed = i945[16]
  return i944
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i946 = root || new pc.ParticleSystemMain()
  var i947 = data
  i946.duration = i947[0]
  i946.loop = !!i947[1]
  i946.prewarm = !!i947[2]
  i946.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i947[3], i946.startDelay)
  i946.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i947[4], i946.startLifetime)
  i946.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i947[5], i946.startSpeed)
  i946.startSize3D = !!i947[6]
  i946.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i947[7], i946.startSizeX)
  i946.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i947[8], i946.startSizeY)
  i946.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i947[9], i946.startSizeZ)
  i946.startRotation3D = !!i947[10]
  i946.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i947[11], i946.startRotationX)
  i946.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i947[12], i946.startRotationY)
  i946.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i947[13], i946.startRotationZ)
  i946.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i947[14], i946.startColor)
  i946.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i947[15], i946.gravityModifier)
  i946.simulationSpace = i947[16]
  request.r(i947[17], i947[18], 0, i946, 'customSimulationSpace')
  i946.simulationSpeed = i947[19]
  i946.useUnscaledTime = !!i947[20]
  i946.scalingMode = i947[21]
  i946.playOnAwake = !!i947[22]
  i946.maxParticles = i947[23]
  i946.emitterVelocityMode = i947[24]
  i946.stopAction = i947[25]
  return i946
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i948 = root || new pc.MinMaxCurve()
  var i949 = data
  i948.mode = i949[0]
  i948.curveMin = new pc.AnimationCurve( { keys_flow: i949[1] } )
  i948.curveMax = new pc.AnimationCurve( { keys_flow: i949[2] } )
  i948.curveMultiplier = i949[3]
  i948.constantMin = i949[4]
  i948.constantMax = i949[5]
  return i948
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i950 = root || new pc.MinMaxGradient()
  var i951 = data
  i950.mode = i951[0]
  i950.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i951[1], i950.gradientMin)
  i950.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i951[2], i950.gradientMax)
  i950.colorMin = new pc.Color(i951[3], i951[4], i951[5], i951[6])
  i950.colorMax = new pc.Color(i951[7], i951[8], i951[9], i951[10])
  return i950
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i952 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i953 = data
  i952.mode = i953[0]
  var i955 = i953[1]
  var i954 = []
  for(var i = 0; i < i955.length; i += 1) {
    i954.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i955[i + 0]) );
  }
  i952.colorKeys = i954
  var i957 = i953[2]
  var i956 = []
  for(var i = 0; i < i957.length; i += 1) {
    i956.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i957[i + 0]) );
  }
  i952.alphaKeys = i956
  return i952
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i958 = root || new pc.ParticleSystemColorBySpeed()
  var i959 = data
  i958.enabled = !!i959[0]
  i958.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i959[1], i958.color)
  i958.range = new pc.Vec2( i959[2], i959[3] )
  return i958
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i962 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i963 = data
  i962.color = new pc.Color(i963[0], i963[1], i963[2], i963[3])
  i962.time = i963[4]
  return i962
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i966 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i967 = data
  i966.alpha = i967[0]
  i966.time = i967[1]
  return i966
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i968 = root || new pc.ParticleSystemColorOverLifetime()
  var i969 = data
  i968.enabled = !!i969[0]
  i968.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i969[1], i968.color)
  return i968
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i970 = root || new pc.ParticleSystemEmitter()
  var i971 = data
  i970.enabled = !!i971[0]
  i970.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i971[1], i970.rateOverTime)
  i970.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i971[2], i970.rateOverDistance)
  var i973 = i971[3]
  var i972 = []
  for(var i = 0; i < i973.length; i += 1) {
    i972.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i973[i + 0]) );
  }
  i970.bursts = i972
  return i970
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i976 = root || new pc.ParticleSystemBurst()
  var i977 = data
  i976.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i977[0], i976.count)
  i976.cycleCount = i977[1]
  i976.minCount = i977[2]
  i976.maxCount = i977[3]
  i976.repeatInterval = i977[4]
  i976.time = i977[5]
  return i976
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i978 = root || new pc.ParticleSystemRotationBySpeed()
  var i979 = data
  i978.enabled = !!i979[0]
  i978.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i979[1], i978.x)
  i978.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i979[2], i978.y)
  i978.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i979[3], i978.z)
  i978.separateAxes = !!i979[4]
  i978.range = new pc.Vec2( i979[5], i979[6] )
  return i978
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i980 = root || new pc.ParticleSystemRotationOverLifetime()
  var i981 = data
  i980.enabled = !!i981[0]
  i980.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i981[1], i980.x)
  i980.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i981[2], i980.y)
  i980.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i981[3], i980.z)
  i980.separateAxes = !!i981[4]
  return i980
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i982 = root || new pc.ParticleSystemShape()
  var i983 = data
  i982.enabled = !!i983[0]
  i982.shapeType = i983[1]
  i982.randomDirectionAmount = i983[2]
  i982.sphericalDirectionAmount = i983[3]
  i982.randomPositionAmount = i983[4]
  i982.alignToDirection = !!i983[5]
  i982.radius = i983[6]
  i982.radiusMode = i983[7]
  i982.radiusSpread = i983[8]
  i982.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i983[9], i982.radiusSpeed)
  i982.radiusThickness = i983[10]
  i982.angle = i983[11]
  i982.length = i983[12]
  i982.boxThickness = new pc.Vec3( i983[13], i983[14], i983[15] )
  i982.meshShapeType = i983[16]
  request.r(i983[17], i983[18], 0, i982, 'mesh')
  request.r(i983[19], i983[20], 0, i982, 'meshRenderer')
  request.r(i983[21], i983[22], 0, i982, 'skinnedMeshRenderer')
  i982.useMeshMaterialIndex = !!i983[23]
  i982.meshMaterialIndex = i983[24]
  i982.useMeshColors = !!i983[25]
  i982.normalOffset = i983[26]
  i982.arc = i983[27]
  i982.arcMode = i983[28]
  i982.arcSpread = i983[29]
  i982.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i983[30], i982.arcSpeed)
  i982.donutRadius = i983[31]
  i982.position = new pc.Vec3( i983[32], i983[33], i983[34] )
  i982.rotation = new pc.Vec3( i983[35], i983[36], i983[37] )
  i982.scale = new pc.Vec3( i983[38], i983[39], i983[40] )
  return i982
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i984 = root || new pc.ParticleSystemSizeBySpeed()
  var i985 = data
  i984.enabled = !!i985[0]
  i984.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i985[1], i984.x)
  i984.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i985[2], i984.y)
  i984.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i985[3], i984.z)
  i984.separateAxes = !!i985[4]
  i984.range = new pc.Vec2( i985[5], i985[6] )
  return i984
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i986 = root || new pc.ParticleSystemSizeOverLifetime()
  var i987 = data
  i986.enabled = !!i987[0]
  i986.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i987[1], i986.x)
  i986.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i987[2], i986.y)
  i986.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i987[3], i986.z)
  i986.separateAxes = !!i987[4]
  return i986
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i988 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i989 = data
  i988.enabled = !!i989[0]
  i988.mode = i989[1]
  i988.animation = i989[2]
  i988.numTilesX = i989[3]
  i988.numTilesY = i989[4]
  i988.useRandomRow = !!i989[5]
  i988.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i989[6], i988.frameOverTime)
  i988.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i989[7], i988.startFrame)
  i988.cycleCount = i989[8]
  i988.rowIndex = i989[9]
  i988.flipU = i989[10]
  i988.flipV = i989[11]
  i988.spriteCount = i989[12]
  var i991 = i989[13]
  var i990 = []
  for(var i = 0; i < i991.length; i += 2) {
  request.r(i991[i + 0], i991[i + 1], 2, i990, '')
  }
  i988.sprites = i990
  return i988
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i994 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i995 = data
  i994.enabled = !!i995[0]
  i994.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i995[1], i994.x)
  i994.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i995[2], i994.y)
  i994.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i995[3], i994.z)
  i994.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i995[4], i994.radial)
  i994.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i995[5], i994.speedModifier)
  i994.space = i995[6]
  i994.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i995[7], i994.orbitalX)
  i994.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i995[8], i994.orbitalY)
  i994.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i995[9], i994.orbitalZ)
  i994.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i995[10], i994.orbitalOffsetX)
  i994.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i995[11], i994.orbitalOffsetY)
  i994.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i995[12], i994.orbitalOffsetZ)
  return i994
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i996 = root || new pc.ParticleSystemNoise()
  var i997 = data
  i996.enabled = !!i997[0]
  i996.separateAxes = !!i997[1]
  i996.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i997[2], i996.strengthX)
  i996.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i997[3], i996.strengthY)
  i996.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i997[4], i996.strengthZ)
  i996.frequency = i997[5]
  i996.damping = !!i997[6]
  i996.octaveCount = i997[7]
  i996.octaveMultiplier = i997[8]
  i996.octaveScale = i997[9]
  i996.quality = i997[10]
  i996.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i997[11], i996.scrollSpeed)
  i996.scrollSpeedMultiplier = i997[12]
  i996.remapEnabled = !!i997[13]
  i996.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i997[14], i996.remapX)
  i996.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i997[15], i996.remapY)
  i996.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i997[16], i996.remapZ)
  i996.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i997[17], i996.positionAmount)
  i996.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i997[18], i996.rotationAmount)
  i996.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i997[19], i996.sizeAmount)
  return i996
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i998 = root || new pc.ParticleSystemInheritVelocity()
  var i999 = data
  i998.enabled = !!i999[0]
  i998.mode = i999[1]
  i998.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i999[2], i998.curve)
  return i998
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i1000 = root || new pc.ParticleSystemForceOverLifetime()
  var i1001 = data
  i1000.enabled = !!i1001[0]
  i1000.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1001[1], i1000.x)
  i1000.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1001[2], i1000.y)
  i1000.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1001[3], i1000.z)
  i1000.space = i1001[4]
  i1000.randomized = !!i1001[5]
  return i1000
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i1002 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i1003 = data
  i1002.enabled = !!i1003[0]
  i1002.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1003[1], i1002.limit)
  i1002.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1003[2], i1002.limitX)
  i1002.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1003[3], i1002.limitY)
  i1002.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1003[4], i1002.limitZ)
  i1002.dampen = i1003[5]
  i1002.separateAxes = !!i1003[6]
  i1002.space = i1003[7]
  i1002.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1003[8], i1002.drag)
  i1002.multiplyDragByParticleSize = !!i1003[9]
  i1002.multiplyDragByParticleVelocity = !!i1003[10]
  return i1002
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i1004 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i1005 = data
  request.r(i1005[0], i1005[1], 0, i1004, 'mesh')
  i1004.meshCount = i1005[2]
  i1004.activeVertexStreamsCount = i1005[3]
  i1004.alignment = i1005[4]
  i1004.renderMode = i1005[5]
  i1004.sortMode = i1005[6]
  i1004.lengthScale = i1005[7]
  i1004.velocityScale = i1005[8]
  i1004.cameraVelocityScale = i1005[9]
  i1004.normalDirection = i1005[10]
  i1004.sortingFudge = i1005[11]
  i1004.minParticleSize = i1005[12]
  i1004.maxParticleSize = i1005[13]
  i1004.pivot = new pc.Vec3( i1005[14], i1005[15], i1005[16] )
  request.r(i1005[17], i1005[18], 0, i1004, 'trailMaterial')
  i1004.applyActiveColorSpace = !!i1005[19]
  i1004.enabled = !!i1005[20]
  request.r(i1005[21], i1005[22], 0, i1004, 'sharedMaterial')
  var i1007 = i1005[23]
  var i1006 = []
  for(var i = 0; i < i1007.length; i += 2) {
  request.r(i1007[i + 0], i1007[i + 1], 2, i1006, '')
  }
  i1004.sharedMaterials = i1006
  i1004.receiveShadows = !!i1005[24]
  i1004.shadowCastingMode = i1005[25]
  i1004.sortingLayerID = i1005[26]
  i1004.sortingOrder = i1005[27]
  i1004.lightmapIndex = i1005[28]
  i1004.lightmapSceneIndex = i1005[29]
  i1004.lightmapScaleOffset = new pc.Vec4( i1005[30], i1005[31], i1005[32], i1005[33] )
  i1004.lightProbeUsage = i1005[34]
  i1004.reflectionProbeUsage = i1005[35]
  return i1004
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i1010 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i1011 = data
  i1010.name = i1011[0]
  i1010.tagId = i1011[1]
  i1010.enabled = !!i1011[2]
  i1010.isStatic = !!i1011[3]
  i1010.layer = i1011[4]
  return i1010
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i1012 = root || new pc.UnityMaterial()
  var i1013 = data
  i1012.name = i1013[0]
  request.r(i1013[1], i1013[2], 0, i1012, 'shader')
  i1012.renderQueue = i1013[3]
  i1012.enableInstancing = !!i1013[4]
  var i1015 = i1013[5]
  var i1014 = []
  for(var i = 0; i < i1015.length; i += 1) {
    i1014.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i1015[i + 0]) );
  }
  i1012.floatParameters = i1014
  var i1017 = i1013[6]
  var i1016 = []
  for(var i = 0; i < i1017.length; i += 1) {
    i1016.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i1017[i + 0]) );
  }
  i1012.colorParameters = i1016
  var i1019 = i1013[7]
  var i1018 = []
  for(var i = 0; i < i1019.length; i += 1) {
    i1018.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i1019[i + 0]) );
  }
  i1012.vectorParameters = i1018
  var i1021 = i1013[8]
  var i1020 = []
  for(var i = 0; i < i1021.length; i += 1) {
    i1020.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i1021[i + 0]) );
  }
  i1012.textureParameters = i1020
  var i1023 = i1013[9]
  var i1022 = []
  for(var i = 0; i < i1023.length; i += 1) {
    i1022.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i1023[i + 0]) );
  }
  i1012.materialFlags = i1022
  return i1012
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i1026 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i1027 = data
  i1026.name = i1027[0]
  i1026.value = i1027[1]
  return i1026
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i1030 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i1031 = data
  i1030.name = i1031[0]
  i1030.value = new pc.Color(i1031[1], i1031[2], i1031[3], i1031[4])
  return i1030
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i1034 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i1035 = data
  i1034.name = i1035[0]
  i1034.value = new pc.Vec4( i1035[1], i1035[2], i1035[3], i1035[4] )
  return i1034
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i1038 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i1039 = data
  i1038.name = i1039[0]
  request.r(i1039[1], i1039[2], 0, i1038, 'value')
  return i1038
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i1042 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i1043 = data
  i1042.name = i1043[0]
  i1042.enabled = !!i1043[1]
  return i1042
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i1044 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i1045 = data
  i1044.name = i1045[0]
  i1044.width = i1045[1]
  i1044.height = i1045[2]
  i1044.mipmapCount = i1045[3]
  i1044.anisoLevel = i1045[4]
  i1044.filterMode = i1045[5]
  i1044.hdr = !!i1045[6]
  i1044.format = i1045[7]
  i1044.wrapMode = i1045[8]
  i1044.alphaIsTransparency = !!i1045[9]
  i1044.alphaSource = i1045[10]
  i1044.graphicsFormat = i1045[11]
  i1044.sRGBTexture = !!i1045[12]
  i1044.desiredColorSpace = i1045[13]
  i1044.wrapU = i1045[14]
  i1044.wrapV = i1045[15]
  return i1044
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SortingGroup"] = function (request, data, root) {
  var i1046 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SortingGroup' )
  var i1047 = data
  i1046.sortingLayerIndex = i1047[0]
  i1046.sortingOrder = i1047[1]
  i1046.sortingLayerName = i1047[2]
  i1046.enabled = !!i1047[3]
  return i1046
}

Deserializers["Sandbox.Ragdoll.Ragdoll"] = function (request, data, root) {
  var i1048 = root || request.c( 'Sandbox.Ragdoll.Ragdoll' )
  var i1049 = data
  request.r(i1049[0], i1049[1], 0, i1048, 'Config')
  return i1048
}

Deserializers["Sandbox.Character.CharacterIdentity"] = function (request, data, root) {
  var i1050 = root || request.c( 'Sandbox.Character.CharacterIdentity' )
  var i1051 = data
  i1050.Faction = i1051[0]
  i1050.VariantId = i1051[1]
  i1050.analyticsId = i1051[2]
  return i1050
}

Deserializers["Sandbox.Character.CharacterHandle"] = function (request, data, root) {
  var i1052 = root || request.c( 'Sandbox.Character.CharacterHandle' )
  var i1053 = data
  return i1052
}

Deserializers["Sandbox.Character.CharacterImpactSensor"] = function (request, data, root) {
  var i1054 = root || request.c( 'Sandbox.Character.CharacterImpactSensor' )
  var i1055 = data
  request.r(i1055[0], i1055[1], 0, i1054, 'config')
  return i1054
}

Deserializers["Sandbox.Combat.CharacterLife"] = function (request, data, root) {
  var i1056 = root || request.c( 'Sandbox.Combat.CharacterLife' )
  var i1057 = data
  return i1056
}

Deserializers["Sandbox.Zombie.HumanInfection"] = function (request, data, root) {
  var i1058 = root || request.c( 'Sandbox.Zombie.HumanInfection' )
  var i1059 = data
  request.r(i1059[0], i1059[1], 0, i1058, 'Roster')
  return i1058
}

Deserializers["_Project.Scripts.Ice.CharacterIce"] = function (request, data, root) {
  var i1060 = root || request.c( '_Project.Scripts.Ice.CharacterIce' )
  var i1061 = data
  return i1060
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i1062 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i1063 = data
  i1062.color = new pc.Color(i1063[0], i1063[1], i1063[2], i1063[3])
  request.r(i1063[4], i1063[5], 0, i1062, 'sprite')
  i1062.flipX = !!i1063[6]
  i1062.flipY = !!i1063[7]
  i1062.drawMode = i1063[8]
  i1062.size = new pc.Vec2( i1063[9], i1063[10] )
  i1062.tileMode = i1063[11]
  i1062.adaptiveModeThreshold = i1063[12]
  i1062.maskInteraction = i1063[13]
  i1062.spriteSortPoint = i1063[14]
  i1062.enabled = !!i1063[15]
  request.r(i1063[16], i1063[17], 0, i1062, 'sharedMaterial')
  var i1065 = i1063[18]
  var i1064 = []
  for(var i = 0; i < i1065.length; i += 2) {
  request.r(i1065[i + 0], i1065[i + 1], 2, i1064, '')
  }
  i1062.sharedMaterials = i1064
  i1062.receiveShadows = !!i1063[19]
  i1062.shadowCastingMode = i1063[20]
  i1062.sortingLayerID = i1063[21]
  i1062.sortingOrder = i1063[22]
  i1062.lightmapIndex = i1063[23]
  i1062.lightmapSceneIndex = i1063[24]
  i1062.lightmapScaleOffset = new pc.Vec4( i1063[25], i1063[26], i1063[27], i1063[28] )
  i1062.lightProbeUsage = i1063[29]
  i1062.reflectionProbeUsage = i1063[30]
  return i1062
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D"] = function (request, data, root) {
  var i1066 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D' )
  var i1067 = data
  i1066.bodyType = i1067[0]
  request.r(i1067[1], i1067[2], 0, i1066, 'material')
  i1066.simulated = !!i1067[3]
  i1066.useAutoMass = !!i1067[4]
  i1066.mass = i1067[5]
  i1066.drag = i1067[6]
  i1066.angularDrag = i1067[7]
  i1066.gravityScale = i1067[8]
  i1066.collisionDetectionMode = i1067[9]
  i1066.sleepMode = i1067[10]
  i1066.constraints = i1067[11]
  return i1066
}

Deserializers["Sandbox.Ragdoll.RagdollPart"] = function (request, data, root) {
  var i1068 = root || request.c( 'Sandbox.Ragdoll.RagdollPart' )
  var i1069 = data
  i1068.Kind = i1069[0]
  request.r(i1069[1], i1069[2], 0, i1068, 'Owner')
  request.r(i1069[3], i1069[4], 0, i1068, 'Rigidbody')
  request.r(i1069[5], i1069[6], 0, i1068, 'HingeJoint')
  i1068.equipmentAnchor = new pc.Vec2( i1069[7], i1069[8] )
  return i1068
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.PolygonCollider2D"] = function (request, data, root) {
  var i1070 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.PolygonCollider2D' )
  var i1071 = data
  i1070.usedByComposite = !!i1071[0]
  i1070.autoTiling = !!i1071[1]
  var i1073 = i1071[2]
  var i1072 = []
  for(var i = 0; i < i1073.length; i += 1) {
  var i1075 = i1073[i + 0]
  var i1074 = []
  for(var i = 0; i < i1075.length; i += 2) {
    i1074.push( new pc.Vec2( i1075[i + 0], i1075[i + 1] ) );
  }
    i1072.push( i1074 );
  }
  i1070.points = i1072
  i1070.enabled = !!i1071[3]
  i1070.isTrigger = !!i1071[4]
  i1070.usedByEffector = !!i1071[5]
  i1070.density = i1071[6]
  i1070.offset = new pc.Vec2( i1071[7], i1071[8] )
  request.r(i1071[9], i1071[10], 0, i1070, 'material')
  return i1070
}

Deserializers["Sandbox.Combat.PartHealth"] = function (request, data, root) {
  var i1082 = root || request.c( 'Sandbox.Combat.PartHealth' )
  var i1083 = data
  i1082.MaxHp = i1083[0]
  i1082.Protection = i1083[1]
  return i1082
}

Deserializers["Sandbox.Zombie.InfectionCounter"] = function (request, data, root) {
  var i1084 = root || request.c( 'Sandbox.Zombie.InfectionCounter' )
  var i1085 = data
  i1084.MaxLife = i1085[0]
  return i1084
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D"] = function (request, data, root) {
  var i1086 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D' )
  var i1087 = data
  i1086.useLimits = !!i1087[0]
  i1086.limits = request.d('UnityEngine.JointAngleLimits2D', i1087[1], i1086.limits)
  i1086.useMotor = !!i1087[2]
  i1086.motor = request.d('UnityEngine.JointMotor2D', i1087[3], i1086.motor)
  i1086.anchor = new pc.Vec2( i1087[4], i1087[5] )
  i1086.connectedAnchor = new pc.Vec2( i1087[6], i1087[7] )
  i1086.autoConfigureConnectedAnchor = !!i1087[8]
  request.r(i1087[9], i1087[10], 0, i1086, 'connectedBody')
  i1086.breakForce = i1087[11]
  i1086.breakTorque = i1087[12]
  i1086.enableCollision = !!i1087[13]
  i1086.enabled = !!i1087[14]
  return i1086
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D"] = function (request, data, root) {
  var i1088 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D' )
  var i1089 = data
  i1088.usedByComposite = !!i1089[0]
  i1088.autoTiling = !!i1089[1]
  i1088.size = new pc.Vec2( i1089[2], i1089[3] )
  i1088.edgeRadius = i1089[4]
  i1088.enabled = !!i1089[5]
  i1088.isTrigger = !!i1089[6]
  i1088.usedByEffector = !!i1089[7]
  i1088.density = i1089[8]
  i1088.offset = new pc.Vec2( i1089[9], i1089[10] )
  request.r(i1089[11], i1089[12], 0, i1088, 'material')
  return i1088
}

Deserializers["Sandbox.Zombie.ZombieChaseAgent"] = function (request, data, root) {
  var i1090 = root || request.c( 'Sandbox.Zombie.ZombieChaseAgent' )
  var i1091 = data
  i1090.TargetLayerMask = UnityEngine.LayerMask.FromIntegerValue( i1091[0] )
  i1090.DetectionRange = i1091[1]
  i1090.AttackHalfPeriod = i1091[2]
  i1090.AttackSwing = i1091[3]
  i1090.HandAimGain = i1091[4]
  i1090.HeadShoveForce = i1091[5]
  i1090.GlideForce = i1091[6]
  i1090.JumpImpulse = i1091[7]
  i1090.JumpCooldown = i1091[8]
  i1090.JumpSurfaceMask = UnityEngine.LayerMask.FromIntegerValue( i1091[9] )
  return i1090
}

Deserializers["Sandbox.Zombie.ZombieInfector"] = function (request, data, root) {
  var i1092 = root || request.c( 'Sandbox.Zombie.ZombieInfector' )
  var i1093 = data
  return i1092
}

Deserializers["Sandbox.Zombie.ZombiePartContact"] = function (request, data, root) {
  var i1094 = root || request.c( 'Sandbox.Zombie.ZombiePartContact' )
  var i1095 = data
  return i1094
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i1096 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i1097 = data
  request.r(i1097[0], i1097[1], 0, i1096, 'animatorController')
  request.r(i1097[2], i1097[3], 0, i1096, 'avatar')
  i1096.updateMode = i1097[4]
  i1096.hasTransformHierarchy = !!i1097[5]
  i1096.applyRootMotion = !!i1097[6]
  var i1099 = i1097[7]
  var i1098 = []
  for(var i = 0; i < i1099.length; i += 2) {
  request.r(i1099[i + 0], i1099[i + 1], 2, i1098, '')
  }
  i1096.humanBones = i1098
  i1096.enabled = !!i1097[8]
  return i1096
}

Deserializers["Sandbox.Monster.MonsterStance"] = function (request, data, root) {
  var i1102 = root || request.c( 'Sandbox.Monster.MonsterStance' )
  var i1103 = data
  request.r(i1103[0], i1103[1], 0, i1102, 'torso')
  request.r(i1103[2], i1103[3], 0, i1102, 'neck')
  var i1105 = i1103[4]
  var i1104 = []
  for(var i = 0; i < i1105.length; i += 2) {
  request.r(i1105[i + 0], i1105[i + 1], 2, i1104, '')
  }
  i1102.feet = i1104
  request.r(i1103[5], i1103[6], 0, i1102, 'animator')
  i1102.groundMask = UnityEngine.LayerMask.FromIntegerValue( i1103[7] )
  i1102.distance = i1103[8]
  i1102.height = i1103[9]
  i1102.nearFootGrounded = !!i1103[10]
  i1102.farFootGrounded = !!i1103[11]
  i1102.follow = request.d('Sandbox.Monster.MonsterFollowSettings', i1103[12], i1102.follow)
  i1102.muscleSettings = request.d('Sandbox.Monster.MonsterMuscleSettings', i1103[13], i1102.muscleSettings)
  i1102.footSettings = request.d('Sandbox.Monster.MonsterFootSettings', i1103[14], i1102.footSettings)
  i1102.pelvisSettings = request.d('Sandbox.Monster.MonsterPelvisSettings', i1103[15], i1102.pelvisSettings)
  i1102.ragdollSettings = request.d('Sandbox.Monster.MonsterRagdollSettings', i1103[16], i1102.ragdollSettings)
  i1102.getUpSettings = request.d('Sandbox.Monster.MonsterGetUpSettings', i1103[17], i1102.getUpSettings)
  i1102.attackSettings = request.d('Sandbox.Monster.MonsterAttackSettings', i1103[18], i1102.attackSettings)
  return i1102
}

Deserializers["Sandbox.Monster.MonsterFollowSettings"] = function (request, data, root) {
  var i1108 = root || request.c( 'Sandbox.Monster.MonsterFollowSettings' )
  var i1109 = data
  i1108.followStrength = i1109[0]
  i1108.pinStiffness = i1109[1]
  i1108.pinDamping = i1109[2]
  i1108.maxPinAccel = i1109[3]
  i1108.standPinScale = i1109[4]
  i1108.alignStiffness = i1109[5]
  i1108.alignDamping = i1109[6]
  i1108.maxAlignAccel = i1109[7]
  return i1108
}

Deserializers["Sandbox.Monster.MonsterMuscleSettings"] = function (request, data, root) {
  var i1110 = root || request.c( 'Sandbox.Monster.MonsterMuscleSettings' )
  var i1111 = data
  i1110.boneKp = i1111[0]
  i1110.boneMaxTorque = i1111[1]
  i1110.boneFeedforward = i1111[2]
  return i1110
}

Deserializers["Sandbox.Monster.MonsterFootSettings"] = function (request, data, root) {
  var i1112 = root || request.c( 'Sandbox.Monster.MonsterFootSettings' )
  var i1113 = data
  i1112.footGroundBlend = i1113[0]
  i1112.groundedFriction = i1113[1]
  i1112.groundReach = !!i1113[2]
  i1112.groundReachUp = i1113[3]
  i1112.groundReachDown = i1113[4]
  i1112.groundReachRampIn = i1113[5]
  i1112.groundReachRampOut = i1113[6]
  i1112.groundReachWeight = i1113[7]
  return i1112
}

Deserializers["Sandbox.Monster.MonsterPelvisSettings"] = function (request, data, root) {
  var i1114 = root || request.c( 'Sandbox.Monster.MonsterPelvisSettings' )
  var i1115 = data
  i1114.trackBlendSeconds = i1115[0]
  i1114.liftReleaseFactor = i1115[1]
  i1114.facing = i1115[2]
  return i1114
}

Deserializers["Sandbox.Monster.MonsterRagdollSettings"] = function (request, data, root) {
  var i1116 = root || request.c( 'Sandbox.Monster.MonsterRagdollSettings' )
  var i1117 = data
  i1116.maxPinDrift = i1117[0]
  i1116.maxPinTilt = i1117[1]
  i1116.pinDriftSeconds = i1117[2]
  i1116.settleSpeed = i1117[3]
  i1116.settleSeconds = i1117[4]
  return i1116
}

Deserializers["Sandbox.Monster.MonsterGetUpSettings"] = function (request, data, root) {
  var i1118 = root || request.c( 'Sandbox.Monster.MonsterGetUpSettings' )
  var i1119 = data
  i1118.getUpAfterFall = !!i1119[0]
  i1118.fallenTiltAngle = i1119[1]
  i1118.fallenSettleSeconds = i1119[2]
  i1118.getUpBlendSeconds = i1119[3]
  i1118.getUpTorqueScale = i1119[4]
  return i1118
}

Deserializers["Sandbox.Monster.MonsterAttackSettings"] = function (request, data, root) {
  var i1120 = root || request.c( 'Sandbox.Monster.MonsterAttackSettings' )
  var i1121 = data
  i1120.attackRange = i1121[0]
  i1120.damage = i1121[1]
  i1120.windupSeconds = i1121[2]
  i1120.strikeSeconds = i1121[3]
  i1120.holdSeconds = i1121[4]
  i1120.cooldownSeconds = i1121[5]
  i1120.raiseHeight = i1121[6]
  i1120.strikeDepth = i1121[7]
  i1120.unaimedPoint = new pc.Vec2( i1121[8], i1121[9] )
  i1120.torsoLean = new pc.Vec2( i1121[10], i1121[11] )
  i1120.headGaze = i1121[12]
  i1120.guardPose = new pc.Vec2( i1121[13], i1121[14] )
  i1120.recoverySeconds = i1121[15]
  i1120.recoveryElbowFold = i1121[16]
  i1120.windupTorqueScale = i1121[17]
  i1120.strikeTorqueScale = i1121[18]
  i1120.strikeShoulderTorqueScale = i1121[19]
  i1120.hitImpulse = i1121[20]
  i1120.victimMask = UnityEngine.LayerMask.FromIntegerValue( i1121[21] )
  i1120.fightsOneArmed = !!i1121[22]
  i1120.isTwoHanded = !!i1121[23]
  i1120.secondFistOffset = new pc.Vec2( i1121[24], i1121[25] )
  i1120.overheadPoint = new pc.Vec2( i1121[26], i1121[27] )
  i1120.isUppercut = !!i1121[28]
  i1120.squatDepth = i1121[29]
  i1120.uppercutLow = new pc.Vec2( i1121[30], i1121[31] )
  i1120.uppercutHigh = new pc.Vec2( i1121[32], i1121[33] )
  i1120.isSweep = !!i1121[34]
  i1120.sweepAngles = new pc.Vec2( i1121[35], i1121[36] )
  i1120.sweepClearance = i1121[37]
  i1120.sweepStretch = i1121[38]
  i1120.launchAngle = i1121[39]
  i1120.knockDownSeconds = i1121[40]
  i1120.wallProbeDistance = i1121[41]
  i1120.wallMask = UnityEngine.LayerMask.FromIntegerValue( i1121[42] )
  i1120.isGroundPound = !!i1121[43]
  i1120.poundAhead = new pc.Vec2( i1121[44], i1121[45] )
  i1120.poundArmDrive = i1121[46]
  i1120.poundWindupArmDrive = i1121[47]
  i1120.poundClearance = i1121[48]
  i1120.shockwaveRadius = i1121[49]
  i1120.shockwaveSpeed = i1121[50]
  i1120.shockwaveTipSpin = i1121[51]
  i1120.shockwaveDamage = i1121[52]
  return i1120
}

Deserializers["Sandbox.Monster.MonsterBrain"] = function (request, data, root) {
  var i1122 = root || request.c( 'Sandbox.Monster.MonsterBrain' )
  var i1123 = data
  i1122.targetLayers = UnityEngine.LayerMask.FromIntegerValue( i1123[0] )
  i1122.detectionRange = i1123[1]
  i1122.extraTargetLayers = UnityEngine.LayerMask.FromIntegerValue( i1123[2] )
  i1122.reach = i1123[3]
  i1122.minReach = i1123[4]
  i1122.turnSlack = i1123[5]
  i1122.turnCooldown = i1123[6]
  i1122.activeOnSpawn = !!i1123[7]
  return i1122
}

Deserializers["Sandbox.Monster.MonsterHealth"] = function (request, data, root) {
  var i1124 = root || request.c( 'Sandbox.Monster.MonsterHealth' )
  var i1125 = data
  return i1124
}

Deserializers["Sandbox.Monster.MonsterPoundEffects"] = function (request, data, root) {
  var i1126 = root || request.c( 'Sandbox.Monster.MonsterPoundEffects' )
  var i1127 = data
  request.r(i1127[0], i1127[1], 0, i1126, 'stance')
  var i1129 = i1127[2]
  var i1128 = []
  for(var i = 0; i < i1129.length; i += 2) {
  request.r(i1129[i + 0], i1129[i + 1], 2, i1128, '')
  }
  i1126.smears = i1128
  var i1131 = i1127[3]
  var i1130 = []
  for(var i = 0; i < i1131.length; i += 2) {
  request.r(i1131[i + 0], i1131[i + 1], 2, i1130, '')
  }
  i1126.smearBodies = i1130
  i1126.smearSpeed = i1127[4]
  request.r(i1127[5], i1127[6], 0, i1126, 'flash')
  request.r(i1127[7], i1127[8], 0, i1126, 'rings')
  request.r(i1127[9], i1127[10], 0, i1126, 'dust')
  request.r(i1127[11], i1127[12], 0, i1126, 'sparks')
  request.r(i1127[13], i1127[14], 0, i1126, 'debris')
  request.r(i1127[15], i1127[16], 0, i1126, 'cracks')
  i1126.shakes = new pc.Vec2( i1127[17], i1127[18] )
  return i1126
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider2D"] = function (request, data, root) {
  var i1134 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider2D' )
  var i1135 = data
  i1134.size = new pc.Vec2( i1135[0], i1135[1] )
  i1134.direction = i1135[2]
  i1134.enabled = !!i1135[3]
  i1134.isTrigger = !!i1135[4]
  i1134.usedByEffector = !!i1135[5]
  i1134.density = i1135[6]
  i1134.offset = new pc.Vec2( i1135[7], i1135[8] )
  request.r(i1135[9], i1135[10], 0, i1134, 'material')
  return i1134
}

Deserializers["Sandbox.Monster.MonsterPart"] = function (request, data, root) {
  var i1136 = root || request.c( 'Sandbox.Monster.MonsterPart' )
  var i1137 = data
  i1136.restRotation = i1137[0]
  i1136.isHead = !!i1137[1]
  i1136.isLoose = !!i1137[2]
  request.r(i1137[3], i1137[4], 0, i1136, 'lead')
  i1136.isVital = !!i1137[5]
  i1136.isOutOfReach = !!i1137[6]
  return i1136
}

Deserializers["Sandbox.Monster.MonsterPartHealth"] = function (request, data, root) {
  var i1138 = root || request.c( 'Sandbox.Monster.MonsterPartHealth' )
  var i1139 = data
  i1138.maxHealth = i1139[0]
  return i1138
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.TrailRenderer"] = function (request, data, root) {
  var i1140 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.TrailRenderer' )
  var i1141 = data
  var i1143 = i1141[0]
  var i1142 = []
  for(var i = 0; i < i1143.length; i += 3) {
    i1142.push( new pc.Vec3( i1143[i + 0], i1143[i + 1], i1143[i + 2] ) );
  }
  i1140.positions = i1142
  i1140.positionCount = i1141[1]
  i1140.time = i1141[2]
  i1140.startWidth = i1141[3]
  i1140.endWidth = i1141[4]
  i1140.widthMultiplier = i1141[5]
  i1140.autodestruct = !!i1141[6]
  i1140.emitting = !!i1141[7]
  i1140.numCornerVertices = i1141[8]
  i1140.numCapVertices = i1141[9]
  i1140.minVertexDistance = i1141[10]
  i1140.colorGradient = i1141[11] ? new pc.ColorGradient(i1141[11][0], i1141[11][1], i1141[11][2]) : null
  i1140.startColor = new pc.Color(i1141[12], i1141[13], i1141[14], i1141[15])
  i1140.endColor = new pc.Color(i1141[16], i1141[17], i1141[18], i1141[19])
  i1140.generateLightingData = !!i1141[20]
  i1140.textureMode = i1141[21]
  i1140.alignment = i1141[22]
  i1140.widthCurve = new pc.AnimationCurve( { keys_flow: i1141[23] } )
  i1140.enabled = !!i1141[24]
  request.r(i1141[25], i1141[26], 0, i1140, 'sharedMaterial')
  var i1145 = i1141[27]
  var i1144 = []
  for(var i = 0; i < i1145.length; i += 2) {
  request.r(i1145[i + 0], i1145[i + 1], 2, i1144, '')
  }
  i1140.sharedMaterials = i1144
  i1140.receiveShadows = !!i1141[28]
  i1140.shadowCastingMode = i1141[29]
  i1140.sortingLayerID = i1141[30]
  i1140.sortingOrder = i1141[31]
  i1140.lightmapIndex = i1141[32]
  i1140.lightmapSceneIndex = i1141[33]
  i1140.lightmapScaleOffset = new pc.Vec4( i1141[34], i1141[35], i1141[36], i1141[37] )
  i1140.lightProbeUsage = i1141[38]
  i1140.reflectionProbeUsage = i1141[39]
  return i1140
}

Deserializers["Sandbox.Monster.MonsterFistSprites"] = function (request, data, root) {
  var i1148 = root || request.c( 'Sandbox.Monster.MonsterFistSprites' )
  var i1149 = data
  var i1151 = i1149[0]
  var i1150 = []
  for(var i = 0; i < i1151.length; i += 2) {
  request.r(i1151[i + 0], i1151[i + 1], 2, i1150, '')
  }
  i1148.forearms = i1150
  var i1153 = i1149[1]
  var i1152 = []
  for(var i = 0; i < i1153.length; i += 2) {
  request.r(i1153[i + 0], i1153[i + 1], 2, i1152, '')
  }
  i1148.fists = i1152
  return i1148
}

Deserializers["Sandbox.Monster.MonsterSounds"] = function (request, data, root) {
  var i1156 = root || request.c( 'Sandbox.Monster.MonsterSounds' )
  var i1157 = data
  request.r(i1157[0], i1157[1], 0, i1156, 'attackStart')
  i1156.attackStartVolume = i1157[2]
  request.r(i1157[3], i1157[4], 0, i1156, 'swing')
  i1156.swingVolume = i1157[5]
  request.r(i1157[6], i1157[7], 0, i1156, 'attackHit')
  i1156.attackHitVolume = i1157[8]
  request.r(i1157[9], i1157[10], 0, i1156, 'stomp')
  request.r(i1157[11], i1157[12], 0, i1156, 'kick')
  request.r(i1157[13], i1157[14], 0, i1156, 'tailWhip')
  i1156.blowVolume = i1157[15]
  return i1156
}

Deserializers["Sandbox.Monster.VerityBody"] = function (request, data, root) {
  var i1158 = root || request.c( 'Sandbox.Monster.VerityBody' )
  var i1159 = data
  request.r(i1159[0], i1159[1], 0, i1158, 'sphere')
  return i1158
}

Deserializers["Sandbox.Monster.VerityFace"] = function (request, data, root) {
  var i1160 = root || request.c( 'Sandbox.Monster.VerityFace' )
  var i1161 = data
  request.r(i1161[0], i1161[1], 0, i1160, 'face')
  var i1163 = i1161[2]
  var i1162 = []
  for(var i = 0; i < i1163.length; i += 2) {
  request.r(i1163[i + 0], i1163[i + 1], 2, i1162, '')
  }
  i1160.faces = i1162
  i1160.thresholdPercents = i1161[3]
  return i1160
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CircleCollider2D"] = function (request, data, root) {
  var i1164 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CircleCollider2D' )
  var i1165 = data
  i1164.radius = i1165[0]
  i1164.enabled = !!i1165[1]
  i1164.isTrigger = !!i1165[2]
  i1164.usedByEffector = !!i1165[3]
  i1164.density = i1165[4]
  i1164.offset = new pc.Vec2( i1165[5], i1165[6] )
  request.r(i1165[7], i1165[8], 0, i1164, 'material')
  return i1164
}

Deserializers["Sandbox.Monster.PrototypeStance"] = function (request, data, root) {
  var i1166 = root || request.c( 'Sandbox.Monster.PrototypeStance' )
  var i1167 = data
  request.r(i1167[0], i1167[1], 0, i1166, 'core')
  request.r(i1167[2], i1167[3], 0, i1166, 'riderBody')
  request.r(i1167[4], i1167[5], 0, i1166, 'head')
  var i1169 = i1167[6]
  var i1168 = []
  for(var i = 0; i < i1169.length; i += 2) {
  request.r(i1169[i + 0], i1169[i + 1], 2, i1168, '')
  }
  i1166.riderArms = i1168
  var i1171 = i1167[7]
  var i1170 = []
  for(var i = 0; i < i1171.length; i += 2) {
  request.r(i1171[i + 0], i1171[i + 1], 2, i1170, '')
  }
  i1166.legs = i1170
  i1166.groundMask = UnityEngine.LayerMask.FromIntegerValue( i1167[8] )
  i1166.bodySettings = request.d('Sandbox.Monster.PrototypeBodySettings', i1167[9], i1166.bodySettings)
  i1166.gaitSettings = request.d('Sandbox.Monster.PrototypeGaitSettings', i1167[10], i1166.gaitSettings)
  i1166.strikeSettings = request.d('Sandbox.Monster.PrototypeStrikeSettings', i1167[11], i1166.strikeSettings)
  i1166.recoverySettings = request.d('Sandbox.Monster.PrototypeRecoverySettings', i1167[12], i1166.recoverySettings)
  return i1166
}

Deserializers["Sandbox.Monster.PrototypeBodySettings"] = function (request, data, root) {
  var i1176 = root || request.c( 'Sandbox.Monster.PrototypeBodySettings' )
  var i1177 = data
  i1176.moveSpeed = i1177[0]
  i1176.gaitTopSpeed = i1177[1]
  i1176.inputRate = i1177[2]
  i1176.rideHeight = i1177[3]
  i1176.probeRangeFactor = i1177[4]
  i1176.liftReleaseFactor = i1177[5]
  i1176.stations = i1177[6]
  i1176.suspensionStiffness = i1177[7]
  i1176.suspensionDamping = i1177[8]
  i1176.suspensionIntegral = i1177[9]
  i1176.maxSuspensionIntegral = i1177[10]
  i1176.maxSuspensionAccel = i1177[11]
  i1176.suspensionLead = i1177[12]
  i1176.alignStiffness = i1177[13]
  i1176.alignDamping = i1177[14]
  i1176.maxAlignAccel = i1177[15]
  i1176.tractionGain = i1177[16]
  i1176.maxTraction = i1177[17]
  i1176.standGain = i1177[18]
  i1176.standRecapture = i1177[19]
  i1176.yieldSpeed = i1177[20]
  i1176.yieldFadeEnd = i1177[21]
  i1176.normalFollow = i1177[22]
  i1176.normalTurnSpeed = i1177[23]
  i1176.forgetDelay = i1177[24]
  i1176.wallProbeLength = i1177[25]
  i1176.wallWeight = i1177[26]
  i1176.wallProbeDepth = i1177[27]
  i1176.cornerSeekAngle = i1177[28]
  i1176.dropLook = i1177[29]
  i1176.dropFaceDepth = i1177[30]
  i1176.dropWeight = i1177[31]
  i1176.stanceNormalWeight = i1177[32]
  i1176.steepCatchNormalY = i1177[33]
  i1176.wallCatchSpeed = i1177[34]
  i1176.invertedCatchDot = i1177[35]
  i1176.speedMemoryFade = i1177[36]
  i1176.crossoverSpeed = i1177[37]
  i1176.crossoverRecovery = i1177[38]
  i1176.slipLimit = i1177[39]
  i1176.heldSwingDamping = i1177[40]
  i1176.clearPushSpeed = i1177[41]
  i1176.clearPushAcceleration = i1177[42]
  return i1176
}

Deserializers["Sandbox.Monster.PrototypeGaitSettings"] = function (request, data, root) {
  var i1178 = root || request.c( 'Sandbox.Monster.PrototypeGaitSettings' )
  var i1179 = data
  i1178.stepHeight = i1179[0]
  i1178.press = i1179[1]
  i1178.maxLegSag = i1179[2]
  i1178.tiltCompensation = i1179[3]
  i1178.minStride = i1179[4]
  i1178.regroomDrift = i1179[5]
  i1178.outOfTurnStretch = i1179[6]
  i1178.speedFollow = i1179[7]
  i1178.scrambleSpread = i1179[8]
  i1178.roughFollow = i1179[9]
  i1178.roughStride = i1179[10]
  i1178.roughLift = i1179[11]
  i1178.plantReach = i1179[12]
  i1178.hipSpan = i1179[13]
  i1178.swingReachLimit = i1179[14]
  i1178.unreachEnter = i1179[15]
  i1178.unreachExit = i1179[16]
  i1178.speedHeadroom = i1179[17]
  i1178.cadenceFloor = i1179[18]
  i1178.maxCadence = i1179[19]
  i1178.pairStagger = i1179[20]
  i1178.surfaceDot = i1179[21]
  i1178.grabLook = i1179[22]
  i1178.grabReach = i1179[23]
  i1178.clawRise = i1179[24]
  i1178.transferStretch = i1179[25]
  i1178.crossingSwingScale = i1179[26]
  i1178.replantTrigger = i1179[27]
  i1178.legGain = i1179[28]
  i1178.legMaxSpeed = i1179[29]
  i1178.swingBoost = i1179[30]
  i1178.swingBoostAtRest = i1179[31]
  i1178.legAcceleration = i1179[32]
  i1178.postureGain = i1179[33]
  i1178.postureMaxSpeed = i1179[34]
  i1178.armMaxSpeed = i1179[35]
  i1178.armBrakeAcceleration = i1179[36]
  i1178.armDeadzone = i1179[37]
  i1178.seatTorquePerKilogram = i1179[38]
  i1178.neckTorquePerKilogram = i1179[39]
  i1178.armTorquePerKilogram = i1179[40]
  i1178.tailSlideGain = i1179[41]
  i1178.tailSlideMaxSpeed = i1179[42]
  i1178.tailSlideDeadzone = i1179[43]
  i1178.tailSlideAcceleration = i1179[44]
  return i1178
}

Deserializers["Sandbox.Monster.PrototypeStrikeSettings"] = function (request, data, root) {
  var i1180 = root || request.c( 'Sandbox.Monster.PrototypeStrikeSettings' )
  var i1181 = data
  i1180.attackRange = i1181[0]
  i1180.damage = i1181[1]
  i1180.windupSeconds = i1181[2]
  i1180.strikeSeconds = i1181[3]
  i1180.holdSeconds = i1181[4]
  i1180.cooldownSeconds = i1181[5]
  i1180.bothLegsChance = i1181[6]
  i1180.legStagger = i1181[7]
  i1180.windupReach = new pc.Vec2( i1181[8], i1181[9] )
  i1180.strikeReach = new pc.Vec2( i1181[10], i1181[11] )
  i1180.rearPitch = i1181[12]
  i1180.windupScale = i1181[13]
  i1180.strikeScale = i1181[14]
  i1180.hitImpulse = i1181[15]
  i1180.knockImpulse = i1181[16]
  i1180.victimMask = UnityEngine.LayerMask.FromIntegerValue( i1181[17] )
  return i1180
}

Deserializers["Sandbox.Monster.PrototypeRecoverySettings"] = function (request, data, root) {
  var i1182 = root || request.c( 'Sandbox.Monster.PrototypeRecoverySettings' )
  var i1183 = data
  i1182.knockdownSeconds = i1183[0]
  i1182.restSpeed = i1183[1]
  i1182.restSpin = i1183[2]
  i1182.rollOverDelay = i1183[3]
  i1182.rollSpin = i1183[4]
  i1182.rollHop = i1183[5]
  i1182.assistStiffness = i1183[6]
  i1182.assistDamping = i1183[7]
  i1182.maxAssistAccel = i1183[8]
  i1182.overturnedAngle = i1183[9]
  return i1182
}

Deserializers["Sandbox.Monster.PrototypeHingeLeg"] = function (request, data, root) {
  var i1184 = root || request.c( 'Sandbox.Monster.PrototypeHingeLeg' )
  var i1185 = data
  var i1187 = i1185[0]
  var i1186 = []
  for(var i = 0; i < i1187.length; i += 2) {
  request.r(i1187[i + 0], i1187[i + 1], 2, i1186, '')
  }
  i1184.segments = i1186
  i1184.footTip = new pc.Vec2( i1185[1], i1185[2] )
  i1184.pairIndex = i1185[3]
  i1184.phaseOffset = i1185[4]
  i1184.liftScale = i1185[5]
  return i1184
}

Deserializers["Sandbox.Monster.PrototypeTelescopeLeg"] = function (request, data, root) {
  var i1188 = root || request.c( 'Sandbox.Monster.PrototypeTelescopeLeg' )
  var i1189 = data
  i1188.tiltLimit = i1189[0]
  i1188.hipShiftRange = i1189[1]
  i1188.footShiftRange = i1189[2]
  i1188.tiltShare = i1189[3]
  i1188.footShiftShare = i1189[4]
  i1188.hipShiftSpeed = i1189[5]
  i1188.footShiftSpeed = i1189[6]
  i1188.hipShiftFollow = i1189[7]
  i1188.rockerCounterShare = i1189[8]
  i1188.pivotGain = i1189[9]
  i1188.maxPivotSpeed = i1189[10]
  i1188.rockerGain = i1189[11]
  i1188.maxRockerSpeed = i1189[12]
  i1188.slideGain = i1189[13]
  i1188.maxSlideSpeed = i1189[14]
  i1188.slideDeadzone = i1189[15]
  var i1191 = i1189[16]
  var i1190 = []
  for(var i = 0; i < i1191.length; i += 2) {
  request.r(i1191[i + 0], i1191[i + 1], 2, i1190, '')
  }
  i1188.segments = i1190
  i1188.footTip = new pc.Vec2( i1189[17], i1189[18] )
  i1188.pairIndex = i1189[19]
  i1188.phaseOffset = i1189[20]
  i1188.liftScale = i1189[21]
  return i1188
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SliderJoint2D"] = function (request, data, root) {
  var i1192 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SliderJoint2D' )
  var i1193 = data
  i1192.autoConfigureAngle = !!i1193[0]
  i1192.angle = i1193[1]
  i1192.useMotor = !!i1193[2]
  i1192.motor = request.d('UnityEngine.JointMotor2D', i1193[3], i1192.motor)
  i1192.useLimits = !!i1193[4]
  i1192.limits = request.d('UnityEngine.JointTranslationLimits2D', i1193[5], i1192.limits)
  i1192.anchor = new pc.Vec2( i1193[6], i1193[7] )
  i1192.connectedAnchor = new pc.Vec2( i1193[8], i1193[9] )
  i1192.autoConfigureConnectedAnchor = !!i1193[10]
  request.r(i1193[11], i1193[12], 0, i1192, 'connectedBody')
  i1192.breakForce = i1193[13]
  i1192.breakTorque = i1193[14]
  i1192.enableCollision = !!i1193[15]
  i1192.enabled = !!i1193[16]
  return i1192
}

Deserializers["Sandbox.Monster.MonsterSweepEffects"] = function (request, data, root) {
  var i1194 = root || request.c( 'Sandbox.Monster.MonsterSweepEffects' )
  var i1195 = data
  request.r(i1195[0], i1195[1], 0, i1194, 'stance')
  var i1197 = i1195[2]
  var i1196 = []
  for(var i = 0; i < i1197.length; i += 2) {
  request.r(i1197[i + 0], i1197[i + 1], 2, i1196, '')
  }
  i1194.smears = i1196
  var i1199 = i1195[3]
  var i1198 = []
  for(var i = 0; i < i1199.length; i += 2) {
  request.r(i1199[i + 0], i1199[i + 1], 2, i1198, '')
  }
  i1194.smearBodies = i1198
  i1194.smearSpeed = i1195[4]
  request.r(i1195[5], i1195[6], 0, i1194, 'dust')
  request.r(i1195[7], i1195[8], 0, i1194, 'flash')
  request.r(i1195[9], i1195[10], 0, i1194, 'sparks')
  request.r(i1195[11], i1195[12], 0, i1194, 'streaks')
  return i1194
}

Deserializers["Sandbox.Monster.MonsterArmStretch"] = function (request, data, root) {
  var i1200 = root || request.c( 'Sandbox.Monster.MonsterArmStretch' )
  var i1201 = data
  var i1203 = i1201[0]
  var i1202 = []
  for(var i = 0; i < i1203.length; i += 2) {
  request.r(i1203[i + 0], i1203[i + 1], 2, i1202, '')
  }
  i1200.sliding = i1202
  var i1205 = i1201[1]
  var i1204 = []
  for(var i = 0; i < i1205.length; i += 2) {
  request.r(i1205[i + 0], i1205[i + 1], 2, i1204, '')
  }
  i1200.fillers = i1204
  request.r(i1201[2], i1201[3], 0, i1200, 'reach')
  i1200.gapTop = i1201[4]
  return i1200
}

Deserializers["Sandbox.Monster.CatnapStance"] = function (request, data, root) {
  var i1206 = root || request.c( 'Sandbox.Monster.CatnapStance' )
  var i1207 = data
  request.r(i1207[0], i1207[1], 0, i1206, 'hindquarters')
  request.r(i1207[2], i1207[3], 0, i1206, 'chest')
  request.r(i1207[4], i1207[5], 0, i1206, 'head')
  var i1209 = i1207[6]
  var i1208 = []
  for(var i = 0; i < i1209.length; i += 1) {
    i1208.push( request.d('Sandbox.Monster.CatnapLeg', i1209[i + 0]) );
  }
  i1206.legs = i1208
  i1206.groundMask = UnityEngine.LayerMask.FromIntegerValue( i1207[7] )
  i1206.bodySettings = request.d('Sandbox.Monster.CatnapBodySettings', i1207[8], i1206.bodySettings)
  i1206.gaitSettings = request.d('Sandbox.Monster.CatnapGaitSettings', i1207[9], i1206.gaitSettings)
  i1206.attackSettings = request.d('Sandbox.Monster.CatnapAttackSettings', i1207[10], i1206.attackSettings)
  i1206.recoverySettings = request.d('Sandbox.Monster.PrototypeRecoverySettings', i1207[11], i1206.recoverySettings)
  return i1206
}

Deserializers["Sandbox.Monster.CatnapLeg"] = function (request, data, root) {
  var i1212 = root || request.c( 'Sandbox.Monster.CatnapLeg' )
  var i1213 = data
  request.r(i1213[0], i1213[1], 0, i1212, 'upper')
  request.r(i1213[2], i1213[3], 0, i1212, 'lower')
  request.r(i1213[4], i1213[5], 0, i1212, 'paw')
  i1212.isFront = !!i1213[6]
  i1212.phase = i1213[7]
  return i1212
}

Deserializers["Sandbox.Monster.CatnapBodySettings"] = function (request, data, root) {
  var i1214 = root || request.c( 'Sandbox.Monster.CatnapBodySettings' )
  var i1215 = data
  i1214.walkSpeed = i1215[0]
  i1214.chaseSpeed = i1215[1]
  i1214.chaseDistance = i1215[2]
  i1214.limpSpeedShare = i1215[3]
  i1214.inputRate = i1215[4]
  i1214.rideDrop = i1215[5]
  i1214.standRiseRate = i1215[6]
  i1214.chestDip = i1215[7]
  i1214.suspensionStiffness = i1215[8]
  i1214.suspensionDamping = i1215[9]
  i1214.suspensionIntegral = i1215[10]
  i1214.maxSuspensionIntegral = i1215[11]
  i1214.maxSuspensionAccel = i1215[12]
  i1214.tractionGain = i1215[13]
  i1214.maxTraction = i1215[14]
  i1214.standGain = i1215[15]
  i1214.standRecapture = i1215[16]
  i1214.yieldSpeed = i1215[17]
  i1214.yieldFadeEnd = i1215[18]
  i1214.probeRangeFactor = i1215[19]
  i1214.postureGain = i1215[20]
  i1214.postureMaxSpeed = i1215[21]
  i1214.waistTorquePerKilogram = i1215[22]
  i1214.neckTorquePerKilogram = i1215[23]
  i1214.spineSway = i1215[24]
  i1214.headStabilization = i1215[25]
  i1214.heldSwingDamping = i1215[26]
  i1214.supportSlack = i1215[27]
  i1214.supportLead = i1215[28]
  i1214.rightingStiffness = i1215[29]
  i1214.rightingDamping = i1215[30]
  i1214.maxRightingAccel = i1215[31]
  i1214.rollClearance = i1215[32]
  return i1214
}

Deserializers["Sandbox.Monster.CatnapGaitSettings"] = function (request, data, root) {
  var i1216 = root || request.c( 'Sandbox.Monster.CatnapGaitSettings' )
  var i1217 = data
  i1216.walkDuty = i1217[0]
  i1216.chaseDuty = i1217[1]
  i1216.stride = i1217[2]
  i1216.chaseStride = i1217[3]
  i1216.minCadence = i1217[4]
  i1216.maxCadence = i1217[5]
  i1216.liftHeight = i1217[6]
  i1216.swingFold = i1217[7]
  i1216.restSlack = i1217[8]
  i1216.overreach = i1217[9]
  i1216.maxStepHeight = i1217[10]
  i1216.legGain = i1217[11]
  i1216.legMaxSpeed = i1217[12]
  i1216.legAcceleration = i1217[13]
  return i1216
}

Deserializers["Sandbox.Monster.CatnapAttackSettings"] = function (request, data, root) {
  var i1218 = root || request.c( 'Sandbox.Monster.CatnapAttackSettings' )
  var i1219 = data
  i1218.stompRange = i1219[0]
  i1218.rearSeconds = i1219[1]
  i1218.rearTopSeconds = i1219[2]
  i1218.slamSeconds = i1219[3]
  i1218.stompRecoverSeconds = i1219[4]
  i1218.rearPitch = i1219[5]
  i1218.slamPitch = i1219[6]
  i1218.lunge = i1219[7]
  i1218.slamReach = new pc.Vec2( i1219[8], i1219[9] )
  i1218.foreTuck = new pc.Vec2( i1219[10], i1219[11] )
  i1218.tuckPawAngle = i1219[12]
  i1218.rearDrops = new pc.Vec2( i1219[13], i1219[14] )
  i1218.stompDamage = i1219[15]
  i1218.stompHitLinger = i1219[16]
  i1218.shockwaveRadius = i1219[17]
  i1218.shockwaveSpeed = i1219[18]
  i1218.knockTipSpin = i1219[19]
  i1218.maxRearSpin = i1219[20]
  i1218.kickRange = i1219[21]
  i1218.chamberSeconds = i1219[22]
  i1218.chamberHoldSeconds = i1219[23]
  i1218.kickSeconds = i1219[24]
  i1218.kickFollowSeconds = i1219[25]
  i1218.kickRecoverSeconds = i1219[26]
  i1218.chamberOffset = new pc.Vec2( i1219[27], i1219[28] )
  i1218.kickCrouch = i1219[29]
  i1218.kickAimRise = i1219[30]
  i1218.kickPawAngles = new pc.Vec2( i1219[31], i1219[32] )
  i1218.kickDamage = i1219[33]
  i1218.kickHitLinger = i1219[34]
  i1218.kickLaunchSpeed = i1219[35]
  i1218.kickLaunchAngle = i1219[36]
  i1218.whipRange = i1219[37]
  i1218.whipWindupSeconds = i1219[38]
  i1218.whipTopSeconds = i1219[39]
  i1218.whipStrikeSeconds = i1219[40]
  i1218.whipImpactSeconds = i1219[41]
  i1218.whipRecoverSeconds = i1219[42]
  i1218.whipDrops = new pc.Vec2( i1219[43], i1219[44] )
  i1218.whipWindupArc = new pc.Vec2( i1219[45], i1219[46] )
  i1218.whipMaxMiss = i1219[47]
  i1218.spadeRadius = i1219[48]
  i1218.whipDamage = i1219[49]
  i1218.whipLaunchSpeed = i1219[50]
  i1218.whipLaunchAngle = i1219[51]
  i1218.cooldownSeconds = i1219[52]
  i1218.knockDownSeconds = i1219[53]
  i1218.attackLegBoost = i1219[54]
  i1218.victimMask = UnityEngine.LayerMask.FromIntegerValue( i1219[55] )
  return i1218
}

Deserializers["Sandbox.Monster.CatnapTail"] = function (request, data, root) {
  var i1220 = root || request.c( 'Sandbox.Monster.CatnapTail' )
  var i1221 = data
  var i1223 = i1221[0]
  var i1222 = []
  for(var i = 0; i < i1223.length; i += 2) {
  request.r(i1223[i + 0], i1223[i + 1], 2, i1222, '')
  }
  i1220.segments = i1222
  request.r(i1221[1], i1221[2], 0, i1220, 'hindquarters')
  request.r(i1221[3], i1221[4], 0, i1220, 'stance')
  i1220.tipLocal = new pc.Vec2( i1221[5], i1221[6] )
  i1220.rootSway = i1221[7]
  i1220.jointSway = i1221[8]
  i1220.swayHertz = i1221[9]
  i1220.waveLag = i1221[10]
  i1220.trail = i1221[11]
  i1220.maxTrail = i1221[12]
  i1220.rootDelay = i1221[13]
  i1220.tipDelay = i1221[14]
  return i1220
}

Deserializers["Sandbox.Monster.CatnapTailStrip"] = function (request, data, root) {
  var i1224 = root || request.c( 'Sandbox.Monster.CatnapTailStrip' )
  var i1225 = data
  request.r(i1225[0], i1225[1], 0, i1224, 'body')
  var i1227 = i1225[2]
  var i1226 = []
  for(var i = 0; i < i1227.length; i += 2) {
  request.r(i1227[i + 0], i1227[i + 1], 2, i1226, '')
  }
  i1224.bones = i1226
  request.r(i1225[3], i1225[4], 0, i1224, 'strip')
  request.r(i1225[5], i1225[6], 0, i1224, 'cap')
  request.r(i1225[7], i1225[8], 0, i1224, 'spade')
  var i1229 = i1225[9]
  var i1228 = []
  for(var i = 0; i < i1229.length; i += 1) {
    i1228.push( request.d('Sandbox.Monster.CatnapTailStrip+Point', i1229[i + 0]) );
  }
  i1224.stripPoints = i1228
  var i1231 = i1225[10]
  var i1230 = []
  for(var i = 0; i < i1231.length; i += 1) {
    i1230.push( request.d('Sandbox.Monster.CatnapTailStrip+Point', i1231[i + 0]) );
  }
  i1224.capPoints = i1230
  return i1224
}

Deserializers["Sandbox.Monster.CatnapTailStrip+Point"] = function (request, data, root) {
  var i1234 = root || request.c( 'Sandbox.Monster.CatnapTailStrip+Point' )
  var i1235 = data
  i1234.parent = i1235[0]
  i1234.child = i1235[1]
  i1234.parentLocal = new pc.Vec2( i1235[2], i1235[3] )
  i1234.childLocal = new pc.Vec2( i1235[4], i1235[5] )
  i1234.blend = i1235[6]
  i1234.halfWidth = i1235[7]
  i1234.along = i1235[8]
  return i1234
}

Deserializers["Sandbox.Monster.CatnapAttackEffects"] = function (request, data, root) {
  var i1236 = root || request.c( 'Sandbox.Monster.CatnapAttackEffects' )
  var i1237 = data
  request.r(i1237[0], i1237[1], 0, i1236, 'stance')
  var i1239 = i1237[2]
  var i1238 = []
  for(var i = 0; i < i1239.length; i += 2) {
  request.r(i1239[i + 0], i1239[i + 1], 2, i1238, '')
  }
  i1236.streaks = i1238
  var i1241 = i1237[3]
  var i1240 = []
  for(var i = 0; i < i1241.length; i += 2) {
  request.r(i1241[i + 0], i1241[i + 1], 2, i1240, '')
  }
  i1236.streakBodies = i1240
  i1236.streakSpeed = i1237[4]
  request.r(i1237[5], i1237[6], 0, i1236, 'rings')
  request.r(i1237[7], i1237[8], 0, i1236, 'dust')
  request.r(i1237[9], i1237[10], 0, i1236, 'flash')
  request.r(i1237[11], i1237[12], 0, i1236, 'sparks')
  i1236.shakes = new pc.Vec3( i1237[13], i1237[14], i1237[15] )
  return i1236
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshFilter"] = function (request, data, root) {
  var i1242 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshFilter' )
  var i1243 = data
  request.r(i1243[0], i1243[1], 0, i1242, 'sharedMesh')
  return i1242
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshRenderer"] = function (request, data, root) {
  var i1244 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshRenderer' )
  var i1245 = data
  request.r(i1245[0], i1245[1], 0, i1244, 'additionalVertexStreams')
  i1244.enabled = !!i1245[2]
  request.r(i1245[3], i1245[4], 0, i1244, 'sharedMaterial')
  var i1247 = i1245[5]
  var i1246 = []
  for(var i = 0; i < i1247.length; i += 2) {
  request.r(i1247[i + 0], i1247[i + 1], 2, i1246, '')
  }
  i1244.sharedMaterials = i1246
  i1244.receiveShadows = !!i1245[6]
  i1244.shadowCastingMode = i1245[7]
  i1244.sortingLayerID = i1245[8]
  i1244.sortingOrder = i1245[9]
  i1244.lightmapIndex = i1245[10]
  i1244.lightmapSceneIndex = i1245[11]
  i1244.lightmapScaleOffset = new pc.Vec4( i1245[12], i1245[13], i1245[14], i1245[15] )
  i1244.lightProbeUsage = i1245[16]
  i1244.reflectionProbeUsage = i1245[17]
  return i1244
}

Deserializers["_Project.Scripts.Weapon.RangedWeapon"] = function (request, data, root) {
  var i1248 = root || request.c( '_Project.Scripts.Weapon.RangedWeapon' )
  var i1249 = data
  request.r(i1249[0], i1249[1], 0, i1248, 'bulletPrefab')
  request.r(i1249[2], i1249[3], 0, i1248, 'payload')
  request.r(i1249[4], i1249[5], 0, i1248, 'muzzle')
  i1248.pelletsMin = i1249[6]
  i1248.pelletsMax = i1249[7]
  i1248.spreadDegrees = i1249[8]
  i1248.manualCooldownMin = i1249[9]
  i1248.manualCooldownMax = i1249[10]
  i1248.autoCooldownMin = i1249[11]
  i1248.autoCooldownMax = i1249[12]
  i1248.manualRecoilTorque = i1249[13]
  i1248.autoHandRecoilImpulse = i1249[14]
  request.r(i1249[15], i1249[16], 0, i1248, 'muzzleEffect')
  var i1251 = i1249[17]
  var i1250 = []
  for(var i = 0; i < i1251.length; i += 2) {
  request.r(i1251[i + 0], i1251[i + 1], 2, i1250, '')
  }
  i1248.fireClips = i1250
  i1248.fireVolume = i1249[18]
  i1248.damage = i1249[19]
  request.r(i1249[20], i1249[21], 0, i1248, 'handHeldAnchor')
  i1248.aimRange = i1249[22]
  i1248.analyticsId = i1249[23]
  var i1253 = i1249[24]
  var i1252 = []
  for(var i = 0; i < i1253.length; i += 2) {
  request.r(i1253[i + 0], i1253[i + 1], 2, i1252, '')
  }
  i1248.equipClips = i1252
  i1248.equipVolume = i1249[25]
  return i1248
}

Deserializers["_Project.Scripts.Weapon.MuzzleEffect"] = function (request, data, root) {
  var i1256 = root || request.c( '_Project.Scripts.Weapon.MuzzleEffect' )
  var i1257 = data
  request.r(i1257[0], i1257[1], 0, i1256, 'particles')
  return i1256
}

Deserializers["_Project.Scripts.Weapon.BulletBody"] = function (request, data, root) {
  var i1258 = root || request.c( '_Project.Scripts.Weapon.BulletBody' )
  var i1259 = data
  i1258.speed = i1259[0]
  i1258.lifetimeSeconds = i1259[1]
  i1258.tipOffset = i1259[2]
  request.r(i1259[3], i1259[4], 0, i1258, 'body')
  request.r(i1259[5], i1259[6], 0, i1258, 'bulletCollider')
  request.r(i1259[7], i1259[8], 0, i1258, 'bulletRenderer')
  request.r(i1259[9], i1259[10], 0, i1258, 'hitBehaviour')
  return i1258
}

Deserializers["_Project.Scripts.Weapon.MeleeWeapon"] = function (request, data, root) {
  var i1260 = root || request.c( '_Project.Scripts.Weapon.MeleeWeapon' )
  var i1261 = data
  i1260.attackRange = i1261[0]
  i1260.looseHitSpeed = i1261[1]
  i1260.heldHitAngularSpeed = i1261[2]
  i1260.looseHitImpulse = i1261[3]
  i1260.heldHitImpulse = i1261[4]
  var i1263 = i1261[5]
  var i1262 = []
  for(var i = 0; i < i1263.length; i += 2) {
  request.r(i1263[i + 0], i1263[i + 1], 2, i1262, '')
  }
  i1260.hitClips = i1262
  i1260.hitVolume = i1261[6]
  i1260.damage = i1261[7]
  request.r(i1261[8], i1261[9], 0, i1260, 'handHeldAnchor')
  i1260.aimRange = i1261[10]
  i1260.analyticsId = i1261[11]
  var i1265 = i1261[12]
  var i1264 = []
  for(var i = 0; i < i1265.length; i += 2) {
  request.r(i1265[i + 0], i1265[i + 1], 2, i1264, '')
  }
  i1260.equipClips = i1264
  i1260.equipVolume = i1261[13]
  return i1260
}

Deserializers["_Project.Scripts.Ice.IceBulletHit"] = function (request, data, root) {
  var i1266 = root || request.c( '_Project.Scripts.Ice.IceBulletHit' )
  var i1267 = data
  i1266.freezeSeconds = i1267[0]
  return i1266
}

Deserializers["_Project.Scripts.Ricochet.RicochetPayload"] = function (request, data, root) {
  var i1268 = root || request.c( '_Project.Scripts.Ricochet.RicochetPayload' )
  var i1269 = data
  request.r(i1269[0], i1269[1], 0, i1268, 'roundPrefab')
  i1268.speed = i1269[2]
  i1268.lifetimeSeconds = i1269[3]
  i1268.bounceOffsetMinDegrees = i1269[4]
  i1268.bounceOffsetMaxDegrees = i1269[5]
  return i1268
}

Deserializers["_Project.Scripts.Ricochet.RicochetRound"] = function (request, data, root) {
  var i1270 = root || request.c( '_Project.Scripts.Ricochet.RicochetRound' )
  var i1271 = data
  i1270.radius = i1271[0]
  var i1273 = i1271[1]
  var i1272 = []
  for(var i = 0; i < i1273.length; i += 2) {
  request.r(i1273[i + 0], i1273[i + 1], 2, i1272, '')
  }
  i1270.trails = i1272
  return i1270
}

Deserializers["_Project.Scripts.Bomb.BombBody"] = function (request, data, root) {
  var i1274 = root || request.c( '_Project.Scripts.Bomb.BombBody' )
  var i1275 = data
  i1274.motionKind = i1275[0]
  i1274.launchDelaySeconds = i1275[1]
  i1274.launchSpeed = i1275[2]
  i1274.launchDirection = new pc.Vec2( i1275[3], i1275[4] )
  i1274.arcMinAngleDegrees = i1275[5]
  i1274.arcMaxAngleDegrees = i1275[6]
  i1274.arcSpeedJitter = i1275[7]
  i1274.arcCurveAcceleration = i1275[8]
  i1274.spawnSpinDegrees = i1275[9]
  i1274.graphicForwardOffsetDegrees = i1275[10]
  i1274.detonationMode = i1275[11]
  i1274.triggers = i1275[12]
  i1274.canExplode = !!i1275[13]
  i1274.impactSurfaces = UnityEngine.LayerMask.FromIntegerValue( i1275[14] )
  i1274.armingSurfaces = UnityEngine.LayerMask.FromIntegerValue( i1275[15] )
  i1274.impactImpulse = i1275[16]
  i1274.detonateWhileHeld = !!i1275[17]
  i1274.selfDetonateSeconds = i1275[18]
  i1274.maximumFuseSeconds = i1275[19]
  i1274.maxHp = i1275[20]
  i1274.acceptsProjectileDamage = !!i1275[21]
  i1274.acceptsExplosionDamage = !!i1275[22]
  i1274.vanishesWhenChained = !!i1275[23]
  i1274.acceptsMeleeDamage = !!i1275[24]
  i1274.acceptsAtomicDamage = !!i1275[25]
  i1274.collidesWithRicochet = !!i1275[26]
  i1274.isAtomic = !!i1275[27]
  i1274.fuseSeconds = i1275[28]
  i1274.blastRadius = i1275[29]
  i1274.actorBlastRadius = i1275[30]
  i1274.damage = i1275[31]
  i1274.damageArea = new pc.Vec2( i1275[32], i1275[33] )
  i1274.damagesTiles = !!i1275[34]
  i1274.damagesActors = !!i1275[35]
  i1274.affectsBreakables = !!i1275[36]
  i1274.damageLayers = UnityEngine.LayerMask.FromIntegerValue( i1275[37] )
  i1274.knockbackImpulse = i1275[38]
  request.r(i1275[39], i1275[40], 0, i1274, 'explosionVfx')
  i1274.vfxLifetime = i1275[41]
  var i1277 = i1275[42]
  var i1276 = []
  for(var i = 0; i < i1277.length; i += 2) {
  request.r(i1277[i + 0], i1277[i + 1], 2, i1276, '')
  }
  i1274.explodeClips = i1276
  i1274.explodeVolume = i1275[43]
  request.r(i1275[44], i1275[45], 0, i1274, 'startClip')
  i1274.startVolume = i1275[46]
  request.r(i1275[47], i1275[48], 0, i1274, 'fuseStartClip')
  i1274.fuseStartVolume = i1275[49]
  request.r(i1275[50], i1275[51], 0, i1274, 'graphic')
  i1274.cameraShakeMagnitude = i1275[52]
  i1274.analyticsId = i1275[53]
  return i1274
}

Deserializers["_Project.Scripts.Bomb.BombFrameBlink"] = function (request, data, root) {
  var i1278 = root || request.c( '_Project.Scripts.Bomb.BombFrameBlink' )
  var i1279 = data
  request.r(i1279[0], i1279[1], 0, i1278, 'target')
  request.r(i1279[2], i1279[3], 0, i1278, 'restFrame')
  request.r(i1279[4], i1279[5], 0, i1278, 'blinkFrame')
  i1278.intervalSeconds = i1279[6]
  return i1278
}

Deserializers["_Project.Scripts.Bomb.BombTriggeredFrame"] = function (request, data, root) {
  var i1280 = root || request.c( '_Project.Scripts.Bomb.BombTriggeredFrame' )
  var i1281 = data
  request.r(i1281[0], i1281[1], 0, i1280, 'target')
  request.r(i1281[2], i1281[3], 0, i1280, 'triggeredFrame')
  return i1280
}

Deserializers["_Project.Scripts.Breakable.BreakableBody"] = function (request, data, root) {
  var i1282 = root || request.c( '_Project.Scripts.Breakable.BreakableBody' )
  var i1283 = data
  i1282.immunity = i1283[0]
  request.r(i1283[1], i1283[2], 0, i1282, 'breakSound')
  i1282.breakVolume = i1283[3]
  return i1282
}

Deserializers["_Project.Scripts.Breakable.BreakablePiece"] = function (request, data, root) {
  var i1284 = root || request.c( '_Project.Scripts.Breakable.BreakablePiece' )
  var i1285 = data
  i1284.copyIndex = i1285[0]
  return i1284
}

Deserializers["Sandbox.Equipment.EquipmentBody"] = function (request, data, root) {
  var i1286 = root || request.c( 'Sandbox.Equipment.EquipmentBody' )
  var i1287 = data
  i1286.slot = i1287[0]
  i1286.protection = i1287[1]
  i1286.sortingOffset = i1287[2]
  var i1289 = i1287[3]
  var i1288 = []
  for(var i = 0; i < i1289.length; i += 2) {
  request.r(i1289[i + 0], i1289[i + 1], 2, i1288, '')
  }
  i1286.equipClips = i1288
  i1286.equipVolume = i1287[4]
  i1286.analyticsId = i1287[5]
  return i1286
}

Deserializers["_Project.Scripts.World.PlacedTile"] = function (request, data, root) {
  var i1290 = root || request.c( '_Project.Scripts.World.PlacedTile' )
  var i1291 = data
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

Deserializers["_Project.Scripts.Tutorial.TutorialPanelView"] = function (request, data, root) {
  var i1294 = root || request.c( '_Project.Scripts.Tutorial.TutorialPanelView' )
  var i1295 = data
  request.r(i1295[0], i1295[1], 0, i1294, 'target')
  request.r(i1295[2], i1295[3], 0, i1294, 'content')
  request.r(i1295[4], i1295[5], 0, i1294, 'handPointer')
  i1294.handTipOffset = new pc.Vec2( i1295[6], i1295[7] )
  i1294.tapPulseSeconds = i1295[8]
  i1294.tapPulseScale = i1295[9]
  i1294.holdDragFadeSeconds = i1295[10]
  i1294.holdDragPressSeconds = i1295[11]
  i1294.holdDragHoldSeconds = i1295[12]
  i1294.holdDragMoveSeconds = i1295[13]
  i1294.holdDragPauseSeconds = i1295[14]
  i1294.holdDragPressScale = i1295[15]
  i1294.easeCurve = new pc.AnimationCurve( { keys_flow: i1295[16] } )
  i1294.portraitNotchOffset = i1295[17]
  return i1294
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i1296 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i1297 = data
  i1296.cullTransparentMesh = !!i1297[0]
  return i1296
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i1298 = root || request.c( 'UnityEngine.UI.Image' )
  var i1299 = data
  request.r(i1299[0], i1299[1], 0, i1298, 'm_Sprite')
  i1298.m_Type = i1299[2]
  i1298.m_PreserveAspect = !!i1299[3]
  i1298.m_FillCenter = !!i1299[4]
  i1298.m_FillMethod = i1299[5]
  i1298.m_FillAmount = i1299[6]
  i1298.m_FillClockwise = !!i1299[7]
  i1298.m_FillOrigin = i1299[8]
  i1298.m_UseSpriteMesh = !!i1299[9]
  i1298.m_PixelsPerUnitMultiplier = i1299[10]
  request.r(i1299[11], i1299[12], 0, i1298, 'm_Material')
  i1298.m_Maskable = !!i1299[13]
  i1298.m_Color = new pc.Color(i1299[14], i1299[15], i1299[16], i1299[17])
  i1298.m_RaycastTarget = !!i1299[18]
  i1298.m_RaycastPadding = new pc.Vec4( i1299[19], i1299[20], i1299[21], i1299[22] )
  return i1298
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i1300 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i1301 = data
  i1300.m_hasFontAssetChanged = !!i1301[0]
  request.r(i1301[1], i1301[2], 0, i1300, 'm_baseMaterial')
  i1300.m_maskOffset = new pc.Vec4( i1301[3], i1301[4], i1301[5], i1301[6] )
  i1300.m_text = i1301[7]
  i1300.m_isRightToLeft = !!i1301[8]
  request.r(i1301[9], i1301[10], 0, i1300, 'm_fontAsset')
  request.r(i1301[11], i1301[12], 0, i1300, 'm_sharedMaterial')
  var i1303 = i1301[13]
  var i1302 = []
  for(var i = 0; i < i1303.length; i += 2) {
  request.r(i1303[i + 0], i1303[i + 1], 2, i1302, '')
  }
  i1300.m_fontSharedMaterials = i1302
  request.r(i1301[14], i1301[15], 0, i1300, 'm_fontMaterial')
  var i1305 = i1301[16]
  var i1304 = []
  for(var i = 0; i < i1305.length; i += 2) {
  request.r(i1305[i + 0], i1305[i + 1], 2, i1304, '')
  }
  i1300.m_fontMaterials = i1304
  i1300.m_fontColor32 = UnityEngine.Color32.ConstructColor(i1301[17], i1301[18], i1301[19], i1301[20])
  i1300.m_fontColor = new pc.Color(i1301[21], i1301[22], i1301[23], i1301[24])
  i1300.m_enableVertexGradient = !!i1301[25]
  i1300.m_colorMode = i1301[26]
  i1300.m_fontColorGradient = request.d('TMPro.VertexGradient', i1301[27], i1300.m_fontColorGradient)
  request.r(i1301[28], i1301[29], 0, i1300, 'm_fontColorGradientPreset')
  request.r(i1301[30], i1301[31], 0, i1300, 'm_spriteAsset')
  i1300.m_tintAllSprites = !!i1301[32]
  request.r(i1301[33], i1301[34], 0, i1300, 'm_StyleSheet')
  i1300.m_TextStyleHashCode = i1301[35]
  i1300.m_overrideHtmlColors = !!i1301[36]
  i1300.m_faceColor = UnityEngine.Color32.ConstructColor(i1301[37], i1301[38], i1301[39], i1301[40])
  i1300.m_fontSize = i1301[41]
  i1300.m_fontSizeBase = i1301[42]
  i1300.m_fontWeight = i1301[43]
  i1300.m_enableAutoSizing = !!i1301[44]
  i1300.m_fontSizeMin = i1301[45]
  i1300.m_fontSizeMax = i1301[46]
  i1300.m_fontStyle = i1301[47]
  i1300.m_HorizontalAlignment = i1301[48]
  i1300.m_VerticalAlignment = i1301[49]
  i1300.m_textAlignment = i1301[50]
  i1300.m_characterSpacing = i1301[51]
  i1300.m_wordSpacing = i1301[52]
  i1300.m_lineSpacing = i1301[53]
  i1300.m_lineSpacingMax = i1301[54]
  i1300.m_paragraphSpacing = i1301[55]
  i1300.m_charWidthMaxAdj = i1301[56]
  i1300.m_TextWrappingMode = i1301[57]
  i1300.m_wordWrappingRatios = i1301[58]
  i1300.m_overflowMode = i1301[59]
  request.r(i1301[60], i1301[61], 0, i1300, 'm_linkedTextComponent')
  request.r(i1301[62], i1301[63], 0, i1300, 'parentLinkedComponent')
  i1300.m_enableKerning = !!i1301[64]
  var i1307 = i1301[65]
  var i1306 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i1307.length; i += 1) {
    i1306.add(i1307[i + 0]);
  }
  i1300.m_ActiveFontFeatures = i1306
  i1300.m_enableExtraPadding = !!i1301[66]
  i1300.checkPaddingRequired = !!i1301[67]
  i1300.m_isRichText = !!i1301[68]
  i1300.m_parseCtrlCharacters = !!i1301[69]
  i1300.m_isOrthographic = !!i1301[70]
  i1300.m_isCullingEnabled = !!i1301[71]
  i1300.m_horizontalMapping = i1301[72]
  i1300.m_verticalMapping = i1301[73]
  i1300.m_uvLineOffset = i1301[74]
  i1300.m_geometrySortingOrder = i1301[75]
  i1300.m_IsTextObjectScaleStatic = !!i1301[76]
  i1300.m_VertexBufferAutoSizeReduction = !!i1301[77]
  i1300.m_useMaxVisibleDescender = !!i1301[78]
  i1300.m_pageToDisplay = i1301[79]
  i1300.m_margin = new pc.Vec4( i1301[80], i1301[81], i1301[82], i1301[83] )
  i1300.m_isUsingLegacyAnimationComponent = !!i1301[84]
  i1300.m_isVolumetricText = !!i1301[85]
  request.r(i1301[86], i1301[87], 0, i1300, 'm_Material')
  i1300.m_EmojiFallbackSupport = !!i1301[88]
  i1300.m_Maskable = !!i1301[89]
  i1300.m_Color = new pc.Color(i1301[90], i1301[91], i1301[92], i1301[93])
  i1300.m_RaycastTarget = !!i1301[94]
  i1300.m_RaycastPadding = new pc.Vec4( i1301[95], i1301[96], i1301[97], i1301[98] )
  return i1300
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i1308 = root || request.c( 'TMPro.VertexGradient' )
  var i1309 = data
  i1308.topLeft = new pc.Color(i1309[0], i1309[1], i1309[2], i1309[3])
  i1308.topRight = new pc.Color(i1309[4], i1309[5], i1309[6], i1309[7])
  i1308.bottomLeft = new pc.Color(i1309[8], i1309[9], i1309[10], i1309[11])
  i1308.bottomRight = new pc.Color(i1309[12], i1309[13], i1309[14], i1309[15])
  return i1308
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i1312 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i1313 = data
  i1312.name = i1313[0]
  i1312.index = i1313[1]
  i1312.startup = !!i1313[2]
  return i1312
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i1314 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i1315 = data
  i1314.aspect = i1315[0]
  i1314.orthographic = !!i1315[1]
  i1314.orthographicSize = i1315[2]
  i1314.backgroundColor = new pc.Color(i1315[3], i1315[4], i1315[5], i1315[6])
  i1314.nearClipPlane = i1315[7]
  i1314.farClipPlane = i1315[8]
  i1314.fieldOfView = i1315[9]
  i1314.depth = i1315[10]
  i1314.clearFlags = i1315[11]
  i1314.cullingMask = i1315[12]
  i1314.rect = i1315[13]
  request.r(i1315[14], i1315[15], 0, i1314, 'targetTexture')
  i1314.usePhysicalProperties = !!i1315[16]
  i1314.focalLength = i1315[17]
  i1314.sensorSize = new pc.Vec2( i1315[18], i1315[19] )
  i1314.lensShift = new pc.Vec2( i1315[20], i1315[21] )
  i1314.gateFit = i1315[22]
  i1314.commandBufferCount = i1315[23]
  i1314.cameraType = i1315[24]
  i1314.enabled = !!i1315[25]
  return i1314
}

Deserializers["_Project.Scripts.Bomb.CameraShake"] = function (request, data, root) {
  var i1316 = root || request.c( '_Project.Scripts.Bomb.CameraShake' )
  var i1317 = data
  return i1316
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i1318 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i1319 = data
  request.r(i1319[0], i1319[1], 0, i1318, 'm_FirstSelected')
  i1318.m_sendNavigationEvents = !!i1319[2]
  i1318.m_DragThreshold = i1319[3]
  return i1318
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i1320 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i1321 = data
  i1320.m_HorizontalAxis = i1321[0]
  i1320.m_VerticalAxis = i1321[1]
  i1320.m_SubmitButton = i1321[2]
  i1320.m_CancelButton = i1321[3]
  i1320.m_InputActionsPerSecond = i1321[4]
  i1320.m_RepeatDelay = i1321[5]
  i1320.m_ForceModuleActive = !!i1321[6]
  i1320.m_SendPointerHoverToParent = !!i1321[7]
  return i1320
}

Deserializers["Sandbox.Core.CharacterTickSystem"] = function (request, data, root) {
  var i1322 = root || request.c( 'Sandbox.Core.CharacterTickSystem' )
  var i1323 = data
  return i1322
}

Deserializers["_Project.Scripts.Bomb.BlastQueueRunner"] = function (request, data, root) {
  var i1324 = root || request.c( '_Project.Scripts.Bomb.BlastQueueRunner' )
  var i1325 = data
  return i1324
}

Deserializers["Sandbox.Combat.BloodFx"] = function (request, data, root) {
  var i1326 = root || request.c( 'Sandbox.Combat.BloodFx' )
  var i1327 = data
  request.r(i1327[0], i1327[1], 0, i1326, 'prefab')
  i1326.capacity = i1327[2]
  i1326.lifetime = i1327[3]
  return i1326
}

Deserializers["_Project.Scripts.World.PlacedTileGrid"] = function (request, data, root) {
  var i1328 = root || request.c( '_Project.Scripts.World.PlacedTileGrid' )
  var i1329 = data
  request.r(i1329[0], i1329[1], 0, i1328, 'placement')
  request.r(i1329[2], i1329[3], 0, i1328, 'eraseTool')
  request.r(i1329[4], i1329[5], 0, i1328, 'tileRoot')
  return i1328
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i1330 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i1331 = data
  request.r(i1331[0], i1331[1], 0, i1330, 'clip')
  request.r(i1331[2], i1331[3], 0, i1330, 'outputAudioMixerGroup')
  i1330.playOnAwake = !!i1331[4]
  i1330.loop = !!i1331[5]
  i1330.time = i1331[6]
  i1330.volume = i1331[7]
  i1330.pitch = i1331[8]
  i1330.enabled = !!i1331[9]
  return i1330
}

Deserializers["Sandbox.Interaction.PointerGestureInput"] = function (request, data, root) {
  var i1332 = root || request.c( 'Sandbox.Interaction.PointerGestureInput' )
  var i1333 = data
  i1332.holdSeconds = i1333[0]
  i1332.dragThreshold = i1333[1]
  return i1332
}

Deserializers["Sandbox.Interaction.DragController"] = function (request, data, root) {
  var i1334 = root || request.c( 'Sandbox.Interaction.DragController' )
  var i1335 = data
  request.r(i1335[0], i1335[1], 0, i1334, 'cam')
  i1334.proxyMass = i1335[2]
  i1334.throwSpeedDivisor = i1335[3]
  i1334.referenceOrthographicSize = i1335[4]
  return i1334
}

Deserializers["_Project.Scripts.Interaction.CameraPanController"] = function (request, data, root) {
  var i1336 = root || request.c( '_Project.Scripts.Interaction.CameraPanController' )
  var i1337 = data
  request.r(i1337[0], i1337[1], 0, i1336, 'cam')
  request.r(i1337[2], i1337[3], 0, i1336, 'panTransform')
  i1336.panMin = new pc.Vec2( i1337[4], i1337[5] )
  i1336.panMax = new pc.Vec2( i1337[6], i1337[7] )
  i1336.smoothTime = i1337[8]
  return i1336
}

Deserializers["Sandbox.Character.CharacterPlacementController"] = function (request, data, root) {
  var i1338 = root || request.c( 'Sandbox.Character.CharacterPlacementController' )
  var i1339 = data
  request.r(i1339[0], i1339[1], 0, i1338, 'cam')
  request.r(i1339[2], i1339[3], 0, i1338, 'armedPrefab')
  i1338.armedKind = i1339[4]
  request.r(i1339[5], i1339[6], 0, i1338, 'placeSound')
  i1338.placeVolume = i1339[7]
  request.r(i1339[8], i1339[9], 0, i1338, 'audioSource')
  request.r(i1339[10], i1339[11], 0, i1338, 'spawnEffectPrefab')
  i1338.spawnEffectLifetime = i1339[12]
  request.r(i1339[13], i1339[14], 0, i1338, 'characterRoot')
  request.r(i1339[15], i1339[16], 0, i1338, 'itemRoot')
  request.r(i1339[17], i1339[18], 0, i1338, 'eraseTool')
  request.r(i1339[19], i1339[20], 0, i1338, 'ropeTool')
  return i1338
}

Deserializers["_Project.Scripts.World.EraseTool"] = function (request, data, root) {
  var i1340 = root || request.c( '_Project.Scripts.World.EraseTool' )
  var i1341 = data
  request.r(i1341[0], i1341[1], 0, i1340, 'drag')
  return i1340
}

Deserializers["_Project.Scripts.Rope.RopeTool"] = function (request, data, root) {
  var i1342 = root || request.c( '_Project.Scripts.Rope.RopeTool' )
  var i1343 = data
  request.r(i1343[0], i1343[1], 0, i1342, 'ropeSprite')
  request.r(i1343[2], i1343[3], 0, i1342, 'anchorSprite')
  request.r(i1343[4], i1343[5], 0, i1342, 'spriteMaterial')
  request.r(i1343[6], i1343[7], 0, i1342, 'root')
  return i1342
}

Deserializers["_Project.Scripts.CameraRig.CameraZoomController"] = function (request, data, root) {
  var i1344 = root || request.c( '_Project.Scripts.CameraRig.CameraZoomController' )
  var i1345 = data
  i1344.minOrthographicSize = i1345[0]
  i1344.maxOrthographicSize = i1345[1]
  request.r(i1345[2], i1345[3], 0, i1344, 'targetCamera')
  request.r(i1345[4], i1345[5], 0, i1344, 'zoomInput')
  return i1344
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i1346 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i1347 = data
  i1346.planeDistance = i1347[0]
  i1346.referencePixelsPerUnit = i1347[1]
  i1346.isFallbackOverlay = !!i1347[2]
  i1346.renderMode = i1347[3]
  i1346.renderOrder = i1347[4]
  i1346.sortingLayerName = i1347[5]
  i1346.sortingOrder = i1347[6]
  i1346.scaleFactor = i1347[7]
  request.r(i1347[8], i1347[9], 0, i1346, 'worldCamera')
  i1346.overrideSorting = !!i1347[10]
  i1346.pixelPerfect = !!i1347[11]
  i1346.targetDisplay = i1347[12]
  i1346.overridePixelPerfect = !!i1347[13]
  i1346.enabled = !!i1347[14]
  return i1346
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i1348 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i1349 = data
  i1348.m_UiScaleMode = i1349[0]
  i1348.m_ReferencePixelsPerUnit = i1349[1]
  i1348.m_ScaleFactor = i1349[2]
  i1348.m_ReferenceResolution = new pc.Vec2( i1349[3], i1349[4] )
  i1348.m_ScreenMatchMode = i1349[5]
  i1348.m_MatchWidthOrHeight = i1349[6]
  i1348.m_PhysicalUnit = i1349[7]
  i1348.m_FallbackScreenDPI = i1349[8]
  i1348.m_DefaultSpriteDPI = i1349[9]
  i1348.m_DynamicPixelsPerUnit = i1349[10]
  i1348.m_PresetInfoIsWorld = !!i1349[11]
  return i1348
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i1350 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i1351 = data
  i1350.m_IgnoreReversedGraphics = !!i1351[0]
  i1350.m_BlockingObjects = i1351[1]
  i1350.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i1351[2] )
  return i1350
}

Deserializers["N99.Playable.N99Layout"] = function (request, data, root) {
  var i1352 = root || request.c( 'N99.Playable.N99Layout' )
  var i1353 = data
  request.r(i1353[0], i1353[1], 0, i1352, 'scaler')
  request.r(i1353[2], i1353[3], 0, i1352, 'worldCamera')
  request.r(i1353[4], i1353[5], 0, i1352, 'paletteRoot')
  request.r(i1353[6], i1353[7], 0, i1352, 'categoryPane')
  request.r(i1353[8], i1353[9], 0, i1352, 'categoryContent')
  request.r(i1353[10], i1353[11], 0, i1352, 'itemPane')
  request.r(i1353[12], i1353[13], 0, i1352, 'itemViewport')
  request.r(i1353[14], i1353[15], 0, i1352, 'itemScroll')
  request.r(i1353[16], i1353[17], 0, i1352, 'itemContent')
  request.r(i1353[18], i1353[19], 0, i1352, 'scrollbar')
  request.r(i1353[20], i1353[21], 0, i1352, 'buttonColumn')
  request.r(i1353[22], i1353[23], 0, i1352, 'grid')
  request.r(i1353[24], i1353[25], 0, i1352, 'palette')
  request.r(i1353[26], i1353[27], 0, i1352, 'zoomSlider')
  request.r(i1353[28], i1353[29], 0, i1352, 'safeArea')
  i1352.portraitPanelHeight = i1353[30]
  i1352.portraitToolRow = i1353[31]
  i1352.portraitTabRow = i1353[32]
  i1352.portraitTopInset = i1353[33]
  i1352.portraitTopButtonsDrop = i1353[34]
  i1352.landscapeSideInset = i1353[35]
  i1352.cell = i1353[36]
  i1352.spacing = i1353[37]
  i1352.padding = new pc.Vec4( i1353[38], i1353[39], i1353[40], i1353[41] )
  return i1352
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i1354 = root || request.c( 'UnityEngine.UI.Slider' )
  var i1355 = data
  request.r(i1355[0], i1355[1], 0, i1354, 'm_FillRect')
  request.r(i1355[2], i1355[3], 0, i1354, 'm_HandleRect')
  i1354.m_Direction = i1355[4]
  i1354.m_MinValue = i1355[5]
  i1354.m_MaxValue = i1355[6]
  i1354.m_WholeNumbers = !!i1355[7]
  i1354.m_Value = i1355[8]
  i1354.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i1355[9], i1354.m_OnValueChanged)
  i1354.m_Navigation = request.d('UnityEngine.UI.Navigation', i1355[10], i1354.m_Navigation)
  i1354.m_Transition = i1355[11]
  i1354.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1355[12], i1354.m_Colors)
  i1354.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1355[13], i1354.m_SpriteState)
  i1354.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1355[14], i1354.m_AnimationTriggers)
  i1354.m_Interactable = !!i1355[15]
  request.r(i1355[16], i1355[17], 0, i1354, 'm_TargetGraphic')
  return i1354
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i1356 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i1357 = data
  i1356.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1357[0], i1356.m_PersistentCalls)
  return i1356
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i1358 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i1359 = data
  var i1361 = i1359[0]
  var i1360 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i1361.length; i += 1) {
    i1360.add(request.d('UnityEngine.Events.PersistentCall', i1361[i + 0]));
  }
  i1358.m_Calls = i1360
  return i1358
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i1364 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i1365 = data
  request.r(i1365[0], i1365[1], 0, i1364, 'm_Target')
  i1364.m_TargetAssemblyTypeName = i1365[2]
  i1364.m_MethodName = i1365[3]
  i1364.m_Mode = i1365[4]
  i1364.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i1365[5], i1364.m_Arguments)
  i1364.m_CallState = i1365[6]
  return i1364
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i1366 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i1367 = data
  i1366.m_Mode = i1367[0]
  i1366.m_WrapAround = !!i1367[1]
  request.r(i1367[2], i1367[3], 0, i1366, 'm_SelectOnUp')
  request.r(i1367[4], i1367[5], 0, i1366, 'm_SelectOnDown')
  request.r(i1367[6], i1367[7], 0, i1366, 'm_SelectOnLeft')
  request.r(i1367[8], i1367[9], 0, i1366, 'm_SelectOnRight')
  return i1366
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i1368 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i1369 = data
  i1368.m_NormalColor = new pc.Color(i1369[0], i1369[1], i1369[2], i1369[3])
  i1368.m_HighlightedColor = new pc.Color(i1369[4], i1369[5], i1369[6], i1369[7])
  i1368.m_PressedColor = new pc.Color(i1369[8], i1369[9], i1369[10], i1369[11])
  i1368.m_SelectedColor = new pc.Color(i1369[12], i1369[13], i1369[14], i1369[15])
  i1368.m_DisabledColor = new pc.Color(i1369[16], i1369[17], i1369[18], i1369[19])
  i1368.m_ColorMultiplier = i1369[20]
  i1368.m_FadeDuration = i1369[21]
  return i1368
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i1370 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i1371 = data
  request.r(i1371[0], i1371[1], 0, i1370, 'm_HighlightedSprite')
  request.r(i1371[2], i1371[3], 0, i1370, 'm_PressedSprite')
  request.r(i1371[4], i1371[5], 0, i1370, 'm_SelectedSprite')
  request.r(i1371[6], i1371[7], 0, i1370, 'm_DisabledSprite')
  return i1370
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i1372 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i1373 = data
  i1372.m_NormalTrigger = i1373[0]
  i1372.m_HighlightedTrigger = i1373[1]
  i1372.m_PressedTrigger = i1373[2]
  i1372.m_SelectedTrigger = i1373[3]
  i1372.m_DisabledTrigger = i1373[4]
  return i1372
}

Deserializers["_Project.Scripts.CameraRig.UI.ZoomSliderInput"] = function (request, data, root) {
  var i1374 = root || request.c( '_Project.Scripts.CameraRig.UI.ZoomSliderInput' )
  var i1375 = data
  request.r(i1375[0], i1375[1], 0, i1374, 'slider')
  i1374.zoomSmoothFactor = i1375[2]
  return i1374
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i1376 = root || request.c( 'UnityEngine.UI.Button' )
  var i1377 = data
  i1376.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i1377[0], i1376.m_OnClick)
  i1376.m_Navigation = request.d('UnityEngine.UI.Navigation', i1377[1], i1376.m_Navigation)
  i1376.m_Transition = i1377[2]
  i1376.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1377[3], i1376.m_Colors)
  i1376.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1377[4], i1376.m_SpriteState)
  i1376.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1377[5], i1376.m_AnimationTriggers)
  i1376.m_Interactable = !!i1377[6]
  request.r(i1377[7], i1377[8], 0, i1376, 'm_TargetGraphic')
  return i1376
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i1378 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i1379 = data
  i1378.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1379[0], i1378.m_PersistentCalls)
  return i1378
}

Deserializers["N99.Playable.ButtonPressEffect"] = function (request, data, root) {
  var i1380 = root || request.c( 'N99.Playable.ButtonPressEffect' )
  var i1381 = data
  request.r(i1381[0], i1381[1], 0, i1380, 'target')
  i1380.pressedScale = i1381[2]
  i1380.pressDuration = i1381[3]
  i1380.releaseDuration = i1381[4]
  return i1380
}

Deserializers["_Project.Scripts.Palette.UI.PalettePanelController"] = function (request, data, root) {
  var i1382 = root || request.c( '_Project.Scripts.Palette.UI.PalettePanelController' )
  var i1383 = data
  request.r(i1383[0], i1383[1], 0, i1382, 'placement')
  var i1385 = i1383[2]
  var i1384 = new (System.Collections.Generic.List$1(Bridge.ns('_Project.Scripts.Palette.UI.PaletteTab')))
  for(var i = 0; i < i1385.length; i += 1) {
    i1384.add(request.d('_Project.Scripts.Palette.UI.PaletteTab', i1385[i + 0]));
  }
  i1382.tabs = i1384
  request.r(i1383[3], i1383[4], 0, i1382, 'grid')
  i1382.activeTab = i1383[5]
  return i1382
}

Deserializers["_Project.Scripts.Palette.UI.PaletteTab"] = function (request, data, root) {
  var i1388 = root || request.c( '_Project.Scripts.Palette.UI.PaletteTab' )
  var i1389 = data
  i1388.categoryId = i1389[0]
  request.r(i1389[1], i1389[2], 0, i1388, 'tabButton')
  request.r(i1389[3], i1389[4], 0, i1388, 'selectionOutline')
  var i1391 = i1389[5]
  var i1390 = new (System.Collections.Generic.List$1(Bridge.ns('_Project.Scripts.Palette.UI.PaletteCell')))
  for(var i = 0; i < i1391.length; i += 1) {
    i1390.add(request.d('_Project.Scripts.Palette.UI.PaletteCell', i1391[i + 0]));
  }
  i1388.cells = i1390
  return i1388
}

Deserializers["_Project.Scripts.Palette.UI.PaletteCell"] = function (request, data, root) {
  var i1394 = root || request.c( '_Project.Scripts.Palette.UI.PaletteCell' )
  var i1395 = data
  i1394.displayName = i1395[0]
  i1394.kind = i1395[1]
  request.r(i1395[2], i1395[3], 0, i1394, 'prefab')
  request.r(i1395[4], i1395[5], 0, i1394, 'icon')
  request.r(i1395[6], i1395[7], 0, i1394, 'button')
  request.r(i1395[8], i1395[9], 0, i1394, 'selectedOutline')
  request.r(i1395[10], i1395[11], 0, i1394, 'rect')
  return i1394
}

Deserializers["N99.Playable.N99PaletteTools"] = function (request, data, root) {
  var i1396 = root || request.c( 'N99.Playable.N99PaletteTools' )
  var i1397 = data
  request.r(i1397[0], i1397[1], 0, i1396, 'palette')
  request.r(i1397[2], i1397[3], 0, i1396, 'placement')
  request.r(i1397[4], i1397[5], 0, i1396, 'layout')
  request.r(i1397[6], i1397[7], 0, i1396, 'slidingRoot')
  request.r(i1397[8], i1397[9], 0, i1396, 'paletteRoot')
  request.r(i1397[10], i1397[11], 0, i1396, 'toggleButton')
  request.r(i1397[12], i1397[13], 0, i1396, 'modeButton')
  request.r(i1397[14], i1397[15], 0, i1396, 'modeFill')
  var i1399 = i1397[16]
  var i1398 = []
  for(var i = 0; i < i1399.length; i += 2) {
  request.r(i1399[i + 0], i1399[i + 1], 2, i1398, '')
  }
  i1396.inertButtons = i1398
  i1396.slideSeconds = i1397[17]
  i1396.activeFill = new pc.Color(i1397[18], i1397[19], i1397[20], i1397[21])
  request.r(i1397[22], i1397[23], 0, i1396, 'eraseTool')
  request.r(i1397[24], i1397[25], 0, i1396, 'eraseButton')
  request.r(i1397[26], i1397[27], 0, i1396, 'eraseFill')
  request.r(i1397[28], i1397[29], 0, i1396, 'resetButton')
  request.r(i1397[30], i1397[31], 0, i1396, 'ropeTool')
  request.r(i1397[32], i1397[33], 0, i1396, 'ropeButton')
  request.r(i1397[34], i1397[35], 0, i1396, 'ropeFill')
  return i1396
}

Deserializers["UnityEngine.UI.ScrollRect"] = function (request, data, root) {
  var i1402 = root || request.c( 'UnityEngine.UI.ScrollRect' )
  var i1403 = data
  request.r(i1403[0], i1403[1], 0, i1402, 'm_Content')
  i1402.m_Horizontal = !!i1403[2]
  i1402.m_Vertical = !!i1403[3]
  i1402.m_MovementType = i1403[4]
  i1402.m_Elasticity = i1403[5]
  i1402.m_Inertia = !!i1403[6]
  i1402.m_DecelerationRate = i1403[7]
  i1402.m_ScrollSensitivity = i1403[8]
  request.r(i1403[9], i1403[10], 0, i1402, 'm_Viewport')
  request.r(i1403[11], i1403[12], 0, i1402, 'm_HorizontalScrollbar')
  request.r(i1403[13], i1403[14], 0, i1402, 'm_VerticalScrollbar')
  i1402.m_HorizontalScrollbarVisibility = i1403[15]
  i1402.m_VerticalScrollbarVisibility = i1403[16]
  i1402.m_HorizontalScrollbarSpacing = i1403[17]
  i1402.m_VerticalScrollbarSpacing = i1403[18]
  i1402.m_OnValueChanged = request.d('UnityEngine.UI.ScrollRect+ScrollRectEvent', i1403[19], i1402.m_OnValueChanged)
  return i1402
}

Deserializers["UnityEngine.UI.ScrollRect+ScrollRectEvent"] = function (request, data, root) {
  var i1404 = root || request.c( 'UnityEngine.UI.ScrollRect+ScrollRectEvent' )
  var i1405 = data
  i1404.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1405[0], i1404.m_PersistentCalls)
  return i1404
}

Deserializers["UnityEngine.UI.RectMask2D"] = function (request, data, root) {
  var i1406 = root || request.c( 'UnityEngine.UI.RectMask2D' )
  var i1407 = data
  i1406.m_Padding = new pc.Vec4( i1407[0], i1407[1], i1407[2], i1407[3] )
  i1406.m_Softness = new pc.Vec2( i1407[4], i1407[5] )
  return i1406
}

Deserializers["UnityEngine.UI.VerticalLayoutGroup"] = function (request, data, root) {
  var i1408 = root || request.c( 'UnityEngine.UI.VerticalLayoutGroup' )
  var i1409 = data
  i1408.m_Spacing = i1409[0]
  i1408.m_ChildForceExpandWidth = !!i1409[1]
  i1408.m_ChildForceExpandHeight = !!i1409[2]
  i1408.m_ChildControlWidth = !!i1409[3]
  i1408.m_ChildControlHeight = !!i1409[4]
  i1408.m_ChildScaleWidth = !!i1409[5]
  i1408.m_ChildScaleHeight = !!i1409[6]
  i1408.m_ReverseArrangement = !!i1409[7]
  i1408.m_Padding = UnityEngine.RectOffset.FromPaddings(i1409[8], i1409[9], i1409[10], i1409[11])
  i1408.m_ChildAlignment = i1409[12]
  return i1408
}

Deserializers["UnityEngine.UI.ContentSizeFitter"] = function (request, data, root) {
  var i1410 = root || request.c( 'UnityEngine.UI.ContentSizeFitter' )
  var i1411 = data
  i1410.m_HorizontalFit = i1411[0]
  i1410.m_VerticalFit = i1411[1]
  return i1410
}

Deserializers["UnityEngine.UI.LayoutElement"] = function (request, data, root) {
  var i1412 = root || request.c( 'UnityEngine.UI.LayoutElement' )
  var i1413 = data
  i1412.m_IgnoreLayout = !!i1413[0]
  i1412.m_MinWidth = i1413[1]
  i1412.m_MinHeight = i1413[2]
  i1412.m_PreferredWidth = i1413[3]
  i1412.m_PreferredHeight = i1413[4]
  i1412.m_FlexibleWidth = i1413[5]
  i1412.m_FlexibleHeight = i1413[6]
  i1412.m_LayoutPriority = i1413[7]
  return i1412
}

Deserializers["_Project.Scripts.Interaction.CameraViewObstruction"] = function (request, data, root) {
  var i1414 = root || request.c( '_Project.Scripts.Interaction.CameraViewObstruction' )
  var i1415 = data
  i1414.edge = i1415[0]
  return i1414
}

Deserializers["UnityEngine.UI.Scrollbar"] = function (request, data, root) {
  var i1416 = root || request.c( 'UnityEngine.UI.Scrollbar' )
  var i1417 = data
  request.r(i1417[0], i1417[1], 0, i1416, 'm_HandleRect')
  i1416.m_Direction = i1417[2]
  i1416.m_Value = i1417[3]
  i1416.m_Size = i1417[4]
  i1416.m_NumberOfSteps = i1417[5]
  i1416.m_OnValueChanged = request.d('UnityEngine.UI.Scrollbar+ScrollEvent', i1417[6], i1416.m_OnValueChanged)
  i1416.m_Navigation = request.d('UnityEngine.UI.Navigation', i1417[7], i1416.m_Navigation)
  i1416.m_Transition = i1417[8]
  i1416.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1417[9], i1416.m_Colors)
  i1416.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1417[10], i1416.m_SpriteState)
  i1416.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1417[11], i1416.m_AnimationTriggers)
  i1416.m_Interactable = !!i1417[12]
  request.r(i1417[13], i1417[14], 0, i1416, 'm_TargetGraphic')
  return i1416
}

Deserializers["UnityEngine.UI.Scrollbar+ScrollEvent"] = function (request, data, root) {
  var i1418 = root || request.c( 'UnityEngine.UI.Scrollbar+ScrollEvent' )
  var i1419 = data
  i1418.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1419[0], i1418.m_PersistentCalls)
  return i1418
}

Deserializers["_Project.Scripts.Palette.UI.PaletteItemGridAdapter"] = function (request, data, root) {
  var i1420 = root || request.c( '_Project.Scripts.Palette.UI.PaletteItemGridAdapter' )
  var i1421 = data
  request.r(i1421[0], i1421[1], 0, i1420, 'scroll')
  var i1423 = i1421[2]
  var i1422 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.RectTransform')))
  for(var i = 0; i < i1423.length; i += 2) {
  request.r(i1423[i + 0], i1423[i + 1], 1, i1422, '')
  }
  i1420.cells = i1422
  return i1420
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

Deserializers["N99.Playable.N99TutorialRunner"] = function (request, data, root) {
  var i1430 = root || request.c( 'N99.Playable.N99TutorialRunner' )
  var i1431 = data
  i1430.mode = i1431[0]
  request.r(i1431[1], i1431[2], 0, i1430, 'onboardingConfig')
  request.r(i1431[3], i1431[4], 0, i1430, 'monsterSpawnConfig')
  var i1433 = i1431[5]
  var i1432 = []
  for(var i = 0; i < i1433.length; i += 1) {
    i1432.push( i1433[i + 0] );
  }
  i1430.spawnMonsters = i1432
  request.r(i1431[6], i1431[7], 0, i1430, 'referenceCanvas')
  request.r(i1431[8], i1431[9], 0, i1430, 'worldCamera')
  request.r(i1431[10], i1431[11], 0, i1430, 'palettePanel')
  request.r(i1431[12], i1431[13], 0, i1430, 'paletteGrid')
  request.r(i1431[14], i1431[15], 0, i1430, 'characterPlacement')
  request.r(i1431[16], i1431[17], 0, i1430, 'pointerGesture')
  request.r(i1431[18], i1431[19], 0, i1430, 'cameraPan')
  return i1430
}

Deserializers["N99.Playable.N99EndgameView"] = function (request, data, root) {
  var i1436 = root || request.c( 'N99.Playable.N99EndgameView' )
  var i1437 = data
  request.r(i1437[0], i1437[1], 0, i1436, 'root')
  request.r(i1437[2], i1437[3], 0, i1436, 'playNowButton')
  request.r(i1437[4], i1437[5], 0, i1436, 'pulseTarget')
  request.r(i1437[6], i1437[7], 0, i1436, 'group')
  request.r(i1437[8], i1437[9], 0, i1436, 'scaler')
  return i1436
}

Deserializers["N99.Playable.N99Playable"] = function (request, data, root) {
  var i1438 = root || request.c( 'N99.Playable.N99Playable' )
  var i1439 = data
  i1438.EndMode = i1439[0]
  i1438.ClickCount = i1439[1]
  i1438.TimeLimit = i1439[2]
  i1438.ShowEndgame = !!i1439[3]
  i1438.EndgameAutoStore = i1439[4]
  i1438.TutorialEndDelay = i1439[5]
  request.r(i1439[6], i1439[7], 0, i1438, 'BGM')
  request.r(i1439[8], i1439[9], 0, i1438, 'Background')
  request.r(i1439[10], i1439[11], 0, i1438, 'tutorial')
  request.r(i1439[12], i1439[13], 0, i1438, 'palette')
  request.r(i1439[14], i1439[15], 0, i1438, 'placement')
  request.r(i1439[16], i1439[17], 0, i1438, 'drag')
  request.r(i1439[18], i1439[19], 0, i1438, 'gesture')
  request.r(i1439[20], i1439[21], 0, i1438, 'endgame')
  request.r(i1439[22], i1439[23], 0, i1438, 'backgroundRenderer')
  request.r(i1439[24], i1439[25], 0, i1438, 'sfxSource')
  request.r(i1439[26], i1439[27], 0, i1438, 'musicSource')
  request.r(i1439[28], i1439[29], 0, i1438, 'clickSound')
  i1438.clickVolume = i1439[30]
  request.r(i1439[31], i1439[32], 0, i1438, 'impactSound')
  i1438.impactVolume = i1439[33]
  return i1438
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

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.PhysicsMaterial2D"] = function (request, data, root) {
  var i1454 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.PhysicsMaterial2D' )
  var i1455 = data
  i1454.name = i1455[0]
  i1454.bounciness = i1455[1]
  i1454.friction = i1455[2]
  return i1454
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
  var i1474 = root || new pc.UnityShaderPass()
  var i1475 = data
  i1474.id = i1475[0]
  i1474.subShaderIndex = i1475[1]
  i1474.name = i1475[2]
  i1474.passType = i1475[3]
  i1474.grabPassTextureName = i1475[4]
  i1474.usePass = !!i1475[5]
  i1474.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1475[6], i1474.zTest)
  i1474.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1475[7], i1474.zWrite)
  i1474.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1475[8], i1474.culling)
  i1474.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1475[9], i1474.blending)
  i1474.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1475[10], i1474.alphaBlending)
  i1474.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1475[11], i1474.colorWriteMask)
  i1474.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1475[12], i1474.offsetUnits)
  i1474.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1475[13], i1474.offsetFactor)
  i1474.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1475[14], i1474.stencilRef)
  i1474.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1475[15], i1474.stencilReadMask)
  i1474.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1475[16], i1474.stencilWriteMask)
  i1474.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1475[17], i1474.stencilOp)
  i1474.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1475[18], i1474.stencilOpFront)
  i1474.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1475[19], i1474.stencilOpBack)
  var i1477 = i1475[20]
  var i1476 = []
  for(var i = 0; i < i1477.length; i += 1) {
    i1476.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i1477[i + 0]) );
  }
  i1474.tags = i1476
  var i1479 = i1475[21]
  var i1478 = []
  for(var i = 0; i < i1479.length; i += 1) {
    i1478.push( i1479[i + 0] );
  }
  i1474.passDefinedKeywords = i1478
  var i1481 = i1475[22]
  var i1480 = []
  for(var i = 0; i < i1481.length; i += 1) {
    i1480.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i1481[i + 0]) );
  }
  i1474.passDefinedKeywordGroups = i1480
  var i1483 = i1475[23]
  var i1482 = []
  for(var i = 0; i < i1483.length; i += 1) {
    i1482.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1483[i + 0]) );
  }
  i1474.variants = i1482
  var i1485 = i1475[24]
  var i1484 = []
  for(var i = 0; i < i1485.length; i += 1) {
    i1484.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1485[i + 0]) );
  }
  i1474.excludedVariants = i1484
  i1474.hasDepthReader = !!i1475[25]
  return i1474
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i1486 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i1487 = data
  i1486.val = i1487[0]
  i1486.name = i1487[1]
  return i1486
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i1488 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i1489 = data
  i1488.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1489[0], i1488.src)
  i1488.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1489[1], i1488.dst)
  i1488.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1489[2], i1488.op)
  return i1488
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i1490 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i1491 = data
  i1490.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1491[0], i1490.pass)
  i1490.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1491[1], i1490.fail)
  i1490.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1491[2], i1490.zFail)
  i1490.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1491[3], i1490.comp)
  return i1490
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i1494 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i1495 = data
  i1494.name = i1495[0]
  i1494.value = i1495[1]
  return i1494
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i1498 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i1499 = data
  var i1501 = i1499[0]
  var i1500 = []
  for(var i = 0; i < i1501.length; i += 1) {
    i1500.push( i1501[i + 0] );
  }
  i1498.keywords = i1500
  i1498.hasDiscard = !!i1499[1]
  return i1498
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i1504 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i1505 = data
  i1504.passId = i1505[0]
  i1504.subShaderIndex = i1505[1]
  var i1507 = i1505[2]
  var i1506 = []
  for(var i = 0; i < i1507.length; i += 1) {
    i1506.push( i1507[i + 0] );
  }
  i1504.keywords = i1506
  i1504.vertexProgram = i1505[3]
  i1504.fragmentProgram = i1505[4]
  i1504.exportedForWebGl2 = !!i1505[5]
  i1504.readDepth = !!i1505[6]
  return i1504
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i1510 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i1511 = data
  request.r(i1511[0], i1511[1], 0, i1510, 'shader')
  i1510.pass = i1511[2]
  return i1510
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i1514 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i1515 = data
  i1514.name = i1515[0]
  i1514.type = i1515[1]
  i1514.value = new pc.Vec4( i1515[2], i1515[3], i1515[4], i1515[5] )
  i1514.textureValue = i1515[6]
  i1514.shaderPropertyFlag = i1515[7]
  return i1514
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i1516 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i1517 = data
  i1516.name = i1517[0]
  request.r(i1517[1], i1517[2], 0, i1516, 'texture')
  i1516.aabb = i1517[3]
  i1516.vertices = i1517[4]
  i1516.triangles = i1517[5]
  i1516.textureRect = UnityEngine.Rect.MinMaxRect(i1517[6], i1517[7], i1517[8], i1517[9])
  i1516.packedRect = UnityEngine.Rect.MinMaxRect(i1517[10], i1517[11], i1517[12], i1517[13])
  i1516.border = new pc.Vec4( i1517[14], i1517[15], i1517[16], i1517[17] )
  i1516.transparency = i1517[18]
  i1516.bounds = i1517[19]
  i1516.pixelsPerUnit = i1517[20]
  i1516.textureWidth = i1517[21]
  i1516.textureHeight = i1517[22]
  i1516.nativeSize = new pc.Vec2( i1517[23], i1517[24] )
  i1516.pivot = new pc.Vec2( i1517[25], i1517[26] )
  i1516.textureRectOffset = new pc.Vec2( i1517[27], i1517[28] )
  return i1516
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i1518 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i1519 = data
  i1518.name = i1519[0]
  return i1518
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i1520 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i1521 = data
  i1520.name = i1521[0]
  i1520.wrapMode = i1521[1]
  i1520.isLooping = !!i1521[2]
  i1520.length = i1521[3]
  var i1523 = i1521[4]
  var i1522 = []
  for(var i = 0; i < i1523.length; i += 1) {
    i1522.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i1523[i + 0]) );
  }
  i1520.curves = i1522
  var i1525 = i1521[5]
  var i1524 = []
  for(var i = 0; i < i1525.length; i += 1) {
    i1524.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i1525[i + 0]) );
  }
  i1520.events = i1524
  i1520.halfPrecision = !!i1521[6]
  i1520._frameRate = i1521[7]
  i1520.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i1521[8], i1520.localBounds)
  i1520.hasMuscleCurves = !!i1521[9]
  var i1527 = i1521[10]
  var i1526 = []
  for(var i = 0; i < i1527.length; i += 1) {
    i1526.push( i1527[i + 0] );
  }
  i1520.clipMuscleConstant = i1526
  i1520.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i1521[11], i1520.clipBindingConstant)
  return i1520
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i1530 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i1531 = data
  i1530.path = i1531[0]
  i1530.hash = i1531[1]
  i1530.componentType = i1531[2]
  i1530.property = i1531[3]
  i1530.keys = i1531[4]
  var i1533 = i1531[5]
  var i1532 = []
  for(var i = 0; i < i1533.length; i += 1) {
    i1532.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i1533[i + 0]) );
  }
  i1530.objectReferenceKeys = i1532
  return i1530
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i1536 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i1537 = data
  i1536.time = i1537[0]
  request.r(i1537[1], i1537[2], 0, i1536, 'value')
  return i1536
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i1540 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i1541 = data
  i1540.functionName = i1541[0]
  i1540.floatParameter = i1541[1]
  i1540.intParameter = i1541[2]
  i1540.stringParameter = i1541[3]
  request.r(i1541[4], i1541[5], 0, i1540, 'objectReferenceParameter')
  i1540.time = i1541[6]
  return i1540
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i1542 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i1543 = data
  i1542.center = new pc.Vec3( i1543[0], i1543[1], i1543[2] )
  i1542.extends = new pc.Vec3( i1543[3], i1543[4], i1543[5] )
  return i1542
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i1546 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i1547 = data
  var i1549 = i1547[0]
  var i1548 = []
  for(var i = 0; i < i1549.length; i += 1) {
    i1548.push( i1549[i + 0] );
  }
  i1546.genericBindings = i1548
  var i1551 = i1547[1]
  var i1550 = []
  for(var i = 0; i < i1551.length; i += 1) {
    i1550.push( i1551[i + 0] );
  }
  i1546.pptrCurveMapping = i1550
  return i1546
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i1552 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i1553 = data
  i1552.name = i1553[0]
  i1552.ascent = i1553[1]
  i1552.originalLineHeight = i1553[2]
  i1552.fontSize = i1553[3]
  var i1555 = i1553[4]
  var i1554 = []
  for(var i = 0; i < i1555.length; i += 1) {
    i1554.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i1555[i + 0]) );
  }
  i1552.characterInfo = i1554
  request.r(i1553[5], i1553[6], 0, i1552, 'texture')
  i1552.originalFontSize = i1553[7]
  return i1552
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i1558 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i1559 = data
  i1558.index = i1559[0]
  i1558.advance = i1559[1]
  i1558.bearing = i1559[2]
  i1558.glyphWidth = i1559[3]
  i1558.glyphHeight = i1559[4]
  i1558.minX = i1559[5]
  i1558.maxX = i1559[6]
  i1558.minY = i1559[7]
  i1558.maxY = i1559[8]
  i1558.uvBottomLeftX = i1559[9]
  i1558.uvBottomLeftY = i1559[10]
  i1558.uvBottomRightX = i1559[11]
  i1558.uvBottomRightY = i1559[12]
  i1558.uvTopLeftX = i1559[13]
  i1558.uvTopLeftY = i1559[14]
  i1558.uvTopRightX = i1559[15]
  i1558.uvTopRightY = i1559[16]
  return i1558
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i1560 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i1561 = data
  i1560.name = i1561[0]
  var i1563 = i1561[1]
  var i1562 = []
  for(var i = 0; i < i1563.length; i += 1) {
    i1562.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i1563[i + 0]) );
  }
  i1560.layers = i1562
  var i1565 = i1561[2]
  var i1564 = []
  for(var i = 0; i < i1565.length; i += 1) {
    i1564.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i1565[i + 0]) );
  }
  i1560.parameters = i1564
  i1560.animationClips = i1561[3]
  i1560.avatarUnsupported = i1561[4]
  return i1560
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i1568 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i1569 = data
  i1568.name = i1569[0]
  i1568.defaultWeight = i1569[1]
  i1568.blendingMode = i1569[2]
  i1568.avatarMask = i1569[3]
  i1568.syncedLayerIndex = i1569[4]
  i1568.syncedLayerAffectsTiming = !!i1569[5]
  i1568.syncedLayers = i1569[6]
  i1568.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1569[7], i1568.stateMachine)
  return i1568
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i1570 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i1571 = data
  i1570.id = i1571[0]
  i1570.name = i1571[1]
  i1570.path = i1571[2]
  var i1573 = i1571[3]
  var i1572 = []
  for(var i = 0; i < i1573.length; i += 1) {
    i1572.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i1573[i + 0]) );
  }
  i1570.states = i1572
  var i1575 = i1571[4]
  var i1574 = []
  for(var i = 0; i < i1575.length; i += 1) {
    i1574.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1575[i + 0]) );
  }
  i1570.machines = i1574
  var i1577 = i1571[5]
  var i1576 = []
  for(var i = 0; i < i1577.length; i += 1) {
    i1576.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1577[i + 0]) );
  }
  i1570.entryStateTransitions = i1576
  var i1579 = i1571[6]
  var i1578 = []
  for(var i = 0; i < i1579.length; i += 1) {
    i1578.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1579[i + 0]) );
  }
  i1570.exitStateTransitions = i1578
  var i1581 = i1571[7]
  var i1580 = []
  for(var i = 0; i < i1581.length; i += 1) {
    i1580.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1581[i + 0]) );
  }
  i1570.anyStateTransitions = i1580
  i1570.defaultStateId = i1571[8]
  return i1570
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i1584 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i1585 = data
  i1584.id = i1585[0]
  i1584.name = i1585[1]
  i1584.cycleOffset = i1585[2]
  i1584.cycleOffsetParameter = i1585[3]
  i1584.cycleOffsetParameterActive = !!i1585[4]
  i1584.mirror = !!i1585[5]
  i1584.mirrorParameter = i1585[6]
  i1584.mirrorParameterActive = !!i1585[7]
  i1584.motionId = i1585[8]
  i1584.nameHash = i1585[9]
  i1584.fullPathHash = i1585[10]
  i1584.speed = i1585[11]
  i1584.speedParameter = i1585[12]
  i1584.speedParameterActive = !!i1585[13]
  i1584.tag = i1585[14]
  i1584.tagHash = i1585[15]
  i1584.writeDefaultValues = !!i1585[16]
  var i1587 = i1585[17]
  var i1586 = []
  for(var i = 0; i < i1587.length; i += 2) {
  request.r(i1587[i + 0], i1587[i + 1], 2, i1586, '')
  }
  i1584.behaviours = i1586
  var i1589 = i1585[18]
  var i1588 = []
  for(var i = 0; i < i1589.length; i += 1) {
    i1588.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1589[i + 0]) );
  }
  i1584.transitions = i1588
  return i1584
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i1594 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i1595 = data
  i1594.fullPath = i1595[0]
  i1594.canTransitionToSelf = !!i1595[1]
  i1594.duration = i1595[2]
  i1594.exitTime = i1595[3]
  i1594.hasExitTime = !!i1595[4]
  i1594.hasFixedDuration = !!i1595[5]
  i1594.interruptionSource = i1595[6]
  i1594.offset = i1595[7]
  i1594.orderedInterruption = !!i1595[8]
  i1594.destinationStateId = i1595[9]
  i1594.isExit = !!i1595[10]
  i1594.mute = !!i1595[11]
  i1594.solo = !!i1595[12]
  var i1597 = i1595[13]
  var i1596 = []
  for(var i = 0; i < i1597.length; i += 1) {
    i1596.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1597[i + 0]) );
  }
  i1594.conditions = i1596
  return i1594
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i1600 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i1601 = data
  i1600.mode = i1601[0]
  i1600.parameter = i1601[1]
  i1600.threshold = i1601[2]
  return i1600
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i1606 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i1607 = data
  i1606.destinationStateId = i1607[0]
  i1606.isExit = !!i1607[1]
  i1606.mute = !!i1607[2]
  i1606.solo = !!i1607[3]
  var i1609 = i1607[4]
  var i1608 = []
  for(var i = 0; i < i1609.length; i += 1) {
    i1608.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1609[i + 0]) );
  }
  i1606.conditions = i1608
  return i1606
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i1612 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i1613 = data
  i1612.defaultBool = !!i1613[0]
  i1612.defaultFloat = i1613[1]
  i1612.defaultInt = i1613[2]
  i1612.name = i1613[3]
  i1612.nameHash = i1613[4]
  i1612.type = i1613[5]
  return i1612
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i1614 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i1615 = data
  i1614.name = i1615[0]
  i1614.bytes64 = i1615[1]
  i1614.data = i1615[2]
  return i1614
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i1616 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i1617 = data
  i1616.normalStyle = i1617[0]
  i1616.normalSpacingOffset = i1617[1]
  i1616.boldStyle = i1617[2]
  i1616.boldSpacing = i1617[3]
  i1616.italicStyle = i1617[4]
  i1616.tabSize = i1617[5]
  request.r(i1617[6], i1617[7], 0, i1616, 'atlas')
  i1616.m_SourceFontFileGUID = i1617[8]
  i1616.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i1617[9], i1616.m_CreationSettings)
  request.r(i1617[10], i1617[11], 0, i1616, 'm_SourceFontFile')
  i1616.m_SourceFontFilePath = i1617[12]
  i1616.m_AtlasPopulationMode = i1617[13]
  i1616.InternalDynamicOS = !!i1617[14]
  var i1619 = i1617[15]
  var i1618 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i1619.length; i += 1) {
    i1618.add(request.d('UnityEngine.TextCore.Glyph', i1619[i + 0]));
  }
  i1616.m_GlyphTable = i1618
  var i1621 = i1617[16]
  var i1620 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i1621.length; i += 1) {
    i1620.add(request.d('TMPro.TMP_Character', i1621[i + 0]));
  }
  i1616.m_CharacterTable = i1620
  var i1623 = i1617[17]
  var i1622 = []
  for(var i = 0; i < i1623.length; i += 2) {
  request.r(i1623[i + 0], i1623[i + 1], 2, i1622, '')
  }
  i1616.m_AtlasTextures = i1622
  i1616.m_AtlasTextureIndex = i1617[18]
  i1616.m_IsMultiAtlasTexturesEnabled = !!i1617[19]
  i1616.m_GetFontFeatures = !!i1617[20]
  i1616.m_ClearDynamicDataOnBuild = !!i1617[21]
  i1616.m_AtlasWidth = i1617[22]
  i1616.m_AtlasHeight = i1617[23]
  i1616.m_AtlasPadding = i1617[24]
  i1616.m_AtlasRenderMode = i1617[25]
  var i1625 = i1617[26]
  var i1624 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1625.length; i += 1) {
    i1624.add(request.d('UnityEngine.TextCore.GlyphRect', i1625[i + 0]));
  }
  i1616.m_UsedGlyphRects = i1624
  var i1627 = i1617[27]
  var i1626 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1627.length; i += 1) {
    i1626.add(request.d('UnityEngine.TextCore.GlyphRect', i1627[i + 0]));
  }
  i1616.m_FreeGlyphRects = i1626
  i1616.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i1617[28], i1616.m_FontFeatureTable)
  i1616.m_ShouldReimportFontFeatures = !!i1617[29]
  var i1629 = i1617[30]
  var i1628 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1629.length; i += 2) {
  request.r(i1629[i + 0], i1629[i + 1], 1, i1628, '')
  }
  i1616.m_FallbackFontAssetTable = i1628
  var i1631 = i1617[31]
  var i1630 = []
  for(var i = 0; i < i1631.length; i += 1) {
    i1630.push( request.d('TMPro.TMP_FontWeightPair', i1631[i + 0]) );
  }
  i1616.m_FontWeightTable = i1630
  var i1633 = i1617[32]
  var i1632 = []
  for(var i = 0; i < i1633.length; i += 1) {
    i1632.push( request.d('TMPro.TMP_FontWeightPair', i1633[i + 0]) );
  }
  i1616.fontWeights = i1632
  i1616.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i1617[33], i1616.m_fontInfo)
  var i1635 = i1617[34]
  var i1634 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i1635.length; i += 1) {
    i1634.add(request.d('TMPro.TMP_Glyph', i1635[i + 0]));
  }
  i1616.m_glyphInfoList = i1634
  i1616.m_KerningTable = request.d('TMPro.KerningTable', i1617[35], i1616.m_KerningTable)
  var i1637 = i1617[36]
  var i1636 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1637.length; i += 2) {
  request.r(i1637[i + 0], i1637[i + 1], 1, i1636, '')
  }
  i1616.fallbackFontAssets = i1636
  i1616.m_Version = i1617[37]
  i1616.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1617[38], i1616.m_FaceInfo)
  request.r(i1617[39], i1617[40], 0, i1616, 'm_Material')
  return i1616
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i1638 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i1639 = data
  i1638.sourceFontFileName = i1639[0]
  i1638.sourceFontFileGUID = i1639[1]
  i1638.faceIndex = i1639[2]
  i1638.pointSizeSamplingMode = i1639[3]
  i1638.pointSize = i1639[4]
  i1638.padding = i1639[5]
  i1638.paddingMode = i1639[6]
  i1638.packingMode = i1639[7]
  i1638.atlasWidth = i1639[8]
  i1638.atlasHeight = i1639[9]
  i1638.characterSetSelectionMode = i1639[10]
  i1638.characterSequence = i1639[11]
  i1638.referencedFontAssetGUID = i1639[12]
  i1638.referencedTextAssetGUID = i1639[13]
  i1638.fontStyle = i1639[14]
  i1638.fontStyleModifier = i1639[15]
  i1638.renderMode = i1639[16]
  i1638.includeFontFeatures = !!i1639[17]
  return i1638
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i1642 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i1643 = data
  i1642.m_Index = i1643[0]
  i1642.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1643[1], i1642.m_Metrics)
  i1642.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1643[2], i1642.m_GlyphRect)
  i1642.m_Scale = i1643[3]
  i1642.m_AtlasIndex = i1643[4]
  i1642.m_ClassDefinitionType = i1643[5]
  return i1642
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i1644 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i1645 = data
  i1644.m_Width = i1645[0]
  i1644.m_Height = i1645[1]
  i1644.m_HorizontalBearingX = i1645[2]
  i1644.m_HorizontalBearingY = i1645[3]
  i1644.m_HorizontalAdvance = i1645[4]
  return i1644
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i1646 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i1647 = data
  i1646.m_X = i1647[0]
  i1646.m_Y = i1647[1]
  i1646.m_Width = i1647[2]
  i1646.m_Height = i1647[3]
  return i1646
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i1650 = root || request.c( 'TMPro.TMP_Character' )
  var i1651 = data
  i1650.m_ElementType = i1651[0]
  i1650.m_Unicode = i1651[1]
  i1650.m_GlyphIndex = i1651[2]
  i1650.m_Scale = i1651[3]
  return i1650
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i1656 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i1657 = data
  var i1659 = i1657[0]
  var i1658 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i1659.length; i += 1) {
    i1658.add(request.d('TMPro.MultipleSubstitutionRecord', i1659[i + 0]));
  }
  i1656.m_MultipleSubstitutionRecords = i1658
  var i1661 = i1657[1]
  var i1660 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i1661.length; i += 1) {
    i1660.add(request.d('TMPro.LigatureSubstitutionRecord', i1661[i + 0]));
  }
  i1656.m_LigatureSubstitutionRecords = i1660
  var i1663 = i1657[2]
  var i1662 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i1663.length; i += 1) {
    i1662.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i1663[i + 0]));
  }
  i1656.m_GlyphPairAdjustmentRecords = i1662
  var i1665 = i1657[3]
  var i1664 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i1665.length; i += 1) {
    i1664.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i1665[i + 0]));
  }
  i1656.m_MarkToBaseAdjustmentRecords = i1664
  var i1667 = i1657[4]
  var i1666 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i1667.length; i += 1) {
    i1666.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i1667[i + 0]));
  }
  i1656.m_MarkToMarkAdjustmentRecords = i1666
  return i1656
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i1670 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i1671 = data
  i1670.m_TargetGlyphID = i1671[0]
  i1670.m_SubstituteGlyphIDs = i1671[1]
  return i1670
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i1674 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i1675 = data
  i1674.m_ComponentGlyphIDs = i1675[0]
  i1674.m_LigatureGlyphID = i1675[1]
  return i1674
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i1678 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i1679 = data
  i1678.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1679[0], i1678.m_FirstAdjustmentRecord)
  i1678.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1679[1], i1678.m_SecondAdjustmentRecord)
  i1678.m_FeatureLookupFlags = i1679[2]
  return i1678
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i1682 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i1683 = data
  i1682.m_BaseGlyphID = i1683[0]
  i1682.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1683[1], i1682.m_BaseGlyphAnchorPoint)
  i1682.m_MarkGlyphID = i1683[2]
  i1682.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1683[3], i1682.m_MarkPositionAdjustment)
  return i1682
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i1686 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i1687 = data
  i1686.m_BaseMarkGlyphID = i1687[0]
  i1686.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1687[1], i1686.m_BaseMarkGlyphAnchorPoint)
  i1686.m_CombiningMarkGlyphID = i1687[2]
  i1686.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1687[3], i1686.m_CombiningMarkPositionAdjustment)
  return i1686
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i1692 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i1693 = data
  request.r(i1693[0], i1693[1], 0, i1692, 'regularTypeface')
  request.r(i1693[2], i1693[3], 0, i1692, 'italicTypeface')
  return i1692
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i1694 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i1695 = data
  i1694.Name = i1695[0]
  i1694.PointSize = i1695[1]
  i1694.Scale = i1695[2]
  i1694.CharacterCount = i1695[3]
  i1694.LineHeight = i1695[4]
  i1694.Baseline = i1695[5]
  i1694.Ascender = i1695[6]
  i1694.CapHeight = i1695[7]
  i1694.Descender = i1695[8]
  i1694.CenterLine = i1695[9]
  i1694.SuperscriptOffset = i1695[10]
  i1694.SubscriptOffset = i1695[11]
  i1694.SubSize = i1695[12]
  i1694.Underline = i1695[13]
  i1694.UnderlineThickness = i1695[14]
  i1694.strikethrough = i1695[15]
  i1694.strikethroughThickness = i1695[16]
  i1694.TabWidth = i1695[17]
  i1694.Padding = i1695[18]
  i1694.AtlasWidth = i1695[19]
  i1694.AtlasHeight = i1695[20]
  return i1694
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i1698 = root || request.c( 'TMPro.TMP_Glyph' )
  var i1699 = data
  i1698.id = i1699[0]
  i1698.x = i1699[1]
  i1698.y = i1699[2]
  i1698.width = i1699[3]
  i1698.height = i1699[4]
  i1698.xOffset = i1699[5]
  i1698.yOffset = i1699[6]
  i1698.xAdvance = i1699[7]
  i1698.scale = i1699[8]
  return i1698
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i1700 = root || request.c( 'TMPro.KerningTable' )
  var i1701 = data
  var i1703 = i1701[0]
  var i1702 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i1703.length; i += 1) {
    i1702.add(request.d('TMPro.KerningPair', i1703[i + 0]));
  }
  i1700.kerningPairs = i1702
  return i1700
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i1706 = root || request.c( 'TMPro.KerningPair' )
  var i1707 = data
  i1706.xOffset = i1707[0]
  i1706.m_FirstGlyph = i1707[1]
  i1706.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1707[2], i1706.m_FirstGlyphAdjustments)
  i1706.m_SecondGlyph = i1707[3]
  i1706.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1707[4], i1706.m_SecondGlyphAdjustments)
  i1706.m_IgnoreSpacingAdjustments = !!i1707[5]
  return i1706
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i1708 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i1709 = data
  i1708.m_FaceIndex = i1709[0]
  i1708.m_FamilyName = i1709[1]
  i1708.m_StyleName = i1709[2]
  i1708.m_PointSize = i1709[3]
  i1708.m_Scale = i1709[4]
  i1708.m_UnitsPerEM = i1709[5]
  i1708.m_LineHeight = i1709[6]
  i1708.m_AscentLine = i1709[7]
  i1708.m_CapLine = i1709[8]
  i1708.m_MeanLine = i1709[9]
  i1708.m_Baseline = i1709[10]
  i1708.m_DescentLine = i1709[11]
  i1708.m_SuperscriptOffset = i1709[12]
  i1708.m_SuperscriptSize = i1709[13]
  i1708.m_SubscriptOffset = i1709[14]
  i1708.m_SubscriptSize = i1709[15]
  i1708.m_UnderlineOffset = i1709[16]
  i1708.m_UnderlineThickness = i1709[17]
  i1708.m_StrikethroughOffset = i1709[18]
  i1708.m_StrikethroughThickness = i1709[19]
  i1708.m_TabWidth = i1709[20]
  return i1708
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i1710 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i1711 = data
  i1710.m_GlyphIndex = i1711[0]
  i1710.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i1711[1], i1710.m_GlyphValueRecord)
  return i1710
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i1712 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i1713 = data
  i1712.m_XPlacement = i1713[0]
  i1712.m_YPlacement = i1713[1]
  i1712.m_XAdvance = i1713[2]
  i1712.m_YAdvance = i1713[3]
  return i1712
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i1714 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i1715 = data
  i1714.m_XCoordinate = i1715[0]
  i1714.m_YCoordinate = i1715[1]
  return i1714
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i1716 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i1717 = data
  i1716.m_XPositionAdjustment = i1717[0]
  i1716.m_YPositionAdjustment = i1717[1]
  return i1716
}

Deserializers["Sandbox.Ragdoll.RagdollConfig"] = function (request, data, root) {
  var i1718 = root || request.c( 'Sandbox.Ragdoll.RagdollConfig' )
  var i1719 = data
  i1718.MaxBalanceGain = i1719[0]
  i1718.BalanceGainRamp = i1719[1]
  i1718.SleepTiltTolerance = i1719[2]
  i1718.SpawnLimbTorque = i1719[3]
  i1718.GravityScale = i1719[4]
  i1718.NeckAngleMin = i1719[5]
  i1718.NeckAngleMax = i1719[6]
  i1718.LegAngleLimit = i1719[7]
  return i1718
}

Deserializers["Sandbox.Character.CharacterImpactConfig"] = function (request, data, root) {
  var i1720 = root || request.c( 'Sandbox.Character.CharacterImpactConfig' )
  var i1721 = data
  i1720.MinTorsoImpulse = i1721[0]
  i1720.CooldownSeconds = i1721[1]
  return i1720
}

Deserializers["Sandbox.Character.CharacterRoster"] = function (request, data, root) {
  var i1722 = root || request.c( 'Sandbox.Character.CharacterRoster' )
  var i1723 = data
  var i1725 = i1723[0]
  var i1724 = new (System.Collections.Generic.List$1(Bridge.ns('Sandbox.Character.CharacterRoster+Entry')))
  for(var i = 0; i < i1725.length; i += 1) {
    i1724.add(request.d('Sandbox.Character.CharacterRoster+Entry', i1725[i + 0]));
  }
  i1722.Entries = i1724
  return i1722
}

Deserializers["Sandbox.Character.CharacterRoster+Entry"] = function (request, data, root) {
  var i1728 = root || request.c( 'Sandbox.Character.CharacterRoster+Entry' )
  var i1729 = data
  i1728.VariantId = i1729[0]
  request.r(i1729[1], i1729[2], 0, i1728, 'HumanPrefab')
  request.r(i1729[3], i1729[4], 0, i1728, 'ZombiePrefab')
  return i1728
}

Deserializers["_Project.Scripts.Tutorial.Config.TutorialConfig"] = function (request, data, root) {
  var i1730 = root || request.c( '_Project.Scripts.Tutorial.Config.TutorialConfig' )
  var i1731 = data
  i1730.tutorialId = i1731[0]
  i1730.savePolicy = i1731[1]
  request.r(i1731[2], i1731[3], 0, i1730, 'panelPrefab')
  i1730.canvasSortingOrder = i1731[4]
  i1730.shouldBlockInput = !!i1731[5]
  i1730.blockerColor = new pc.Color(i1731[6], i1731[7], i1731[8], i1731[9])
  request.r(i1731[10], i1731[11], 0, i1730, 'holeCircleSprite')
  i1730.dimColor = new pc.Color(i1731[12], i1731[13], i1731[14], i1731[15])
  var i1733 = i1731[16]
  var i1732 = new (System.Collections.Generic.List$1(Bridge.ns('_Project.Scripts.Tutorial.Config.TutorialStepConfig')))
  for(var i = 0; i < i1733.length; i += 1) {
    i1732.add(request.d('_Project.Scripts.Tutorial.Config.TutorialStepConfig', i1733[i + 0]));
  }
  i1730.steps = i1732
  return i1730
}

Deserializers["_Project.Scripts.Tutorial.Config.TutorialStepConfig"] = function (request, data, root) {
  var i1736 = root || request.c( '_Project.Scripts.Tutorial.Config.TutorialStepConfig' )
  var i1737 = data
  i1736.instructionText = i1737[0]
  i1736.handGesture = i1737[1]
  i1736.handDragOffset = new pc.Vec2( i1737[2], i1737[3] )
  i1736.holePadding = new pc.Vec2( i1737[4], i1737[5] )
  i1736.holeWorldSize = new pc.Vec2( i1737[6], i1737[7] )
  i1736.worldPoint = new pc.Vec2( i1737[8], i1737[9] )
  i1736.shouldDimBackground = !!i1737[10]
  i1736.isHoleCircular = !!i1737[11]
  i1736.analyticsId = i1737[12]
  return i1736
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i1738 = root || request.c( 'TMPro.TMP_Settings' )
  var i1739 = data
  i1738.assetVersion = i1739[0]
  i1738.m_TextWrappingMode = i1739[1]
  i1738.m_enableKerning = !!i1739[2]
  var i1741 = i1739[3]
  var i1740 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i1741.length; i += 1) {
    i1740.add(i1741[i + 0]);
  }
  i1738.m_ActiveFontFeatures = i1740
  i1738.m_enableExtraPadding = !!i1739[4]
  i1738.m_enableTintAllSprites = !!i1739[5]
  i1738.m_enableParseEscapeCharacters = !!i1739[6]
  i1738.m_EnableRaycastTarget = !!i1739[7]
  i1738.m_GetFontFeaturesAtRuntime = !!i1739[8]
  i1738.m_missingGlyphCharacter = i1739[9]
  i1738.m_ClearDynamicDataOnBuild = !!i1739[10]
  i1738.m_warningsDisabled = !!i1739[11]
  request.r(i1739[12], i1739[13], 0, i1738, 'm_defaultFontAsset')
  i1738.m_defaultFontAssetPath = i1739[14]
  i1738.m_defaultFontSize = i1739[15]
  i1738.m_defaultAutoSizeMinRatio = i1739[16]
  i1738.m_defaultAutoSizeMaxRatio = i1739[17]
  i1738.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i1739[18], i1739[19] )
  i1738.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i1739[20], i1739[21] )
  i1738.m_autoSizeTextContainer = !!i1739[22]
  i1738.m_IsTextObjectScaleStatic = !!i1739[23]
  var i1743 = i1739[24]
  var i1742 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1743.length; i += 2) {
  request.r(i1743[i + 0], i1743[i + 1], 1, i1742, '')
  }
  i1738.m_fallbackFontAssets = i1742
  i1738.m_matchMaterialPreset = !!i1739[25]
  i1738.m_HideSubTextObjects = !!i1739[26]
  request.r(i1739[27], i1739[28], 0, i1738, 'm_defaultSpriteAsset')
  i1738.m_defaultSpriteAssetPath = i1739[29]
  i1738.m_enableEmojiSupport = !!i1739[30]
  i1738.m_MissingCharacterSpriteUnicode = i1739[31]
  var i1745 = i1739[32]
  var i1744 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i1745.length; i += 2) {
  request.r(i1745[i + 0], i1745[i + 1], 1, i1744, '')
  }
  i1738.m_EmojiFallbackTextAssets = i1744
  i1738.m_defaultColorGradientPresetsPath = i1739[33]
  request.r(i1739[34], i1739[35], 0, i1738, 'm_defaultStyleSheet')
  i1738.m_StyleSheetsResourcePath = i1739[36]
  request.r(i1739[37], i1739[38], 0, i1738, 'm_leadingCharacters')
  request.r(i1739[39], i1739[40], 0, i1738, 'm_followingCharacters')
  i1738.m_UseModernHangulLineBreakingRules = !!i1739[41]
  return i1738
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i1748 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i1749 = data
  request.r(i1749[0], i1749[1], 0, i1748, 'spriteSheet')
  var i1751 = i1749[2]
  var i1750 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i1751.length; i += 1) {
    i1750.add(request.d('TMPro.TMP_Sprite', i1751[i + 0]));
  }
  i1748.spriteInfoList = i1750
  var i1753 = i1749[3]
  var i1752 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i1753.length; i += 2) {
  request.r(i1753[i + 0], i1753[i + 1], 1, i1752, '')
  }
  i1748.fallbackSpriteAssets = i1752
  var i1755 = i1749[4]
  var i1754 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i1755.length; i += 1) {
    i1754.add(request.d('TMPro.TMP_SpriteCharacter', i1755[i + 0]));
  }
  i1748.m_SpriteCharacterTable = i1754
  var i1757 = i1749[5]
  var i1756 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i1757.length; i += 1) {
    i1756.add(request.d('TMPro.TMP_SpriteGlyph', i1757[i + 0]));
  }
  i1748.m_GlyphTable = i1756
  i1748.m_Version = i1749[6]
  i1748.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1749[7], i1748.m_FaceInfo)
  request.r(i1749[8], i1749[9], 0, i1748, 'm_Material')
  return i1748
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i1760 = root || request.c( 'TMPro.TMP_Sprite' )
  var i1761 = data
  i1760.name = i1761[0]
  i1760.hashCode = i1761[1]
  i1760.unicode = i1761[2]
  i1760.pivot = new pc.Vec2( i1761[3], i1761[4] )
  request.r(i1761[5], i1761[6], 0, i1760, 'sprite')
  i1760.id = i1761[7]
  i1760.x = i1761[8]
  i1760.y = i1761[9]
  i1760.width = i1761[10]
  i1760.height = i1761[11]
  i1760.xOffset = i1761[12]
  i1760.yOffset = i1761[13]
  i1760.xAdvance = i1761[14]
  i1760.scale = i1761[15]
  return i1760
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i1766 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i1767 = data
  i1766.m_Name = i1767[0]
  i1766.m_ElementType = i1767[1]
  i1766.m_Unicode = i1767[2]
  i1766.m_GlyphIndex = i1767[3]
  i1766.m_Scale = i1767[4]
  return i1766
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i1770 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i1771 = data
  request.r(i1771[0], i1771[1], 0, i1770, 'sprite')
  i1770.m_Index = i1771[2]
  i1770.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1771[3], i1770.m_Metrics)
  i1770.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1771[4], i1770.m_GlyphRect)
  i1770.m_Scale = i1771[5]
  i1770.m_AtlasIndex = i1771[6]
  i1770.m_ClassDefinitionType = i1771[7]
  return i1770
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i1772 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i1773 = data
  var i1775 = i1773[0]
  var i1774 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i1775.length; i += 1) {
    i1774.add(request.d('TMPro.TMP_Style', i1775[i + 0]));
  }
  i1772.m_StyleList = i1774
  return i1772
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i1778 = root || request.c( 'TMPro.TMP_Style' )
  var i1779 = data
  i1778.m_Name = i1779[0]
  i1778.m_HashCode = i1779[1]
  i1778.m_OpeningDefinition = i1779[2]
  i1778.m_ClosingDefinition = i1779[3]
  i1778.m_OpeningTagArray = i1779[4]
  i1778.m_ClosingTagArray = i1779[5]
  return i1778
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1780 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1781 = data
  var i1783 = i1781[0]
  var i1782 = []
  for(var i = 0; i < i1783.length; i += 1) {
    i1782.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1783[i + 0]) );
  }
  i1780.files = i1782
  i1780.componentToPrefabIds = i1781[1]
  return i1780
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1786 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1787 = data
  i1786.path = i1787[0]
  request.r(i1787[1], i1787[2], 0, i1786, 'unityObject')
  return i1786
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1788 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1789 = data
  var i1791 = i1789[0]
  var i1790 = []
  for(var i = 0; i < i1791.length; i += 1) {
    i1790.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1791[i + 0]) );
  }
  i1788.scriptsExecutionOrder = i1790
  var i1793 = i1789[1]
  var i1792 = []
  for(var i = 0; i < i1793.length; i += 1) {
    i1792.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1793[i + 0]) );
  }
  i1788.sortingLayers = i1792
  var i1795 = i1789[2]
  var i1794 = []
  for(var i = 0; i < i1795.length; i += 1) {
    i1794.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1795[i + 0]) );
  }
  i1788.cullingLayers = i1794
  i1788.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1789[3], i1788.timeSettings)
  i1788.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1789[4], i1788.physicsSettings)
  i1788.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1789[5], i1788.physics2DSettings)
  i1788.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1789[6], i1788.qualitySettings)
  i1788.enableRealtimeShadows = !!i1789[7]
  i1788.enableAutoInstancing = !!i1789[8]
  i1788.enableStaticBatching = !!i1789[9]
  i1788.enableDynamicBatching = !!i1789[10]
  i1788.usePreservativeDynamicBatching = !!i1789[11]
  i1788.lightmapEncodingQuality = i1789[12]
  i1788.desiredColorSpace = i1789[13]
  var i1797 = i1789[14]
  var i1796 = []
  for(var i = 0; i < i1797.length; i += 1) {
    i1796.push( i1797[i + 0] );
  }
  i1788.allTags = i1796
  return i1788
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1800 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1801 = data
  i1800.name = i1801[0]
  i1800.value = i1801[1]
  return i1800
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1804 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1805 = data
  i1804.id = i1805[0]
  i1804.name = i1805[1]
  i1804.value = i1805[2]
  return i1804
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1808 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1809 = data
  i1808.id = i1809[0]
  i1808.name = i1809[1]
  return i1808
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1810 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1811 = data
  i1810.fixedDeltaTime = i1811[0]
  i1810.maximumDeltaTime = i1811[1]
  i1810.timeScale = i1811[2]
  i1810.maximumParticleTimestep = i1811[3]
  return i1810
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1812 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1813 = data
  i1812.gravity = new pc.Vec3( i1813[0], i1813[1], i1813[2] )
  i1812.defaultSolverIterations = i1813[3]
  i1812.bounceThreshold = i1813[4]
  i1812.autoSyncTransforms = !!i1813[5]
  i1812.autoSimulation = !!i1813[6]
  var i1815 = i1813[7]
  var i1814 = []
  for(var i = 0; i < i1815.length; i += 1) {
    i1814.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1815[i + 0]) );
  }
  i1812.collisionMatrix = i1814
  return i1812
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1818 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1819 = data
  i1818.enabled = !!i1819[0]
  i1818.layerId = i1819[1]
  i1818.otherLayerId = i1819[2]
  return i1818
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1820 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1821 = data
  request.r(i1821[0], i1821[1], 0, i1820, 'material')
  i1820.gravity = new pc.Vec2( i1821[2], i1821[3] )
  i1820.positionIterations = i1821[4]
  i1820.velocityIterations = i1821[5]
  i1820.velocityThreshold = i1821[6]
  i1820.maxLinearCorrection = i1821[7]
  i1820.maxAngularCorrection = i1821[8]
  i1820.maxTranslationSpeed = i1821[9]
  i1820.maxRotationSpeed = i1821[10]
  i1820.baumgarteScale = i1821[11]
  i1820.baumgarteTOIScale = i1821[12]
  i1820.timeToSleep = i1821[13]
  i1820.linearSleepTolerance = i1821[14]
  i1820.angularSleepTolerance = i1821[15]
  i1820.defaultContactOffset = i1821[16]
  i1820.autoSimulation = !!i1821[17]
  i1820.queriesHitTriggers = !!i1821[18]
  i1820.queriesStartInColliders = !!i1821[19]
  i1820.callbacksOnDisable = !!i1821[20]
  i1820.reuseCollisionCallbacks = !!i1821[21]
  i1820.autoSyncTransforms = !!i1821[22]
  var i1823 = i1821[23]
  var i1822 = []
  for(var i = 0; i < i1823.length; i += 1) {
    i1822.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1823[i + 0]) );
  }
  i1820.collisionMatrix = i1822
  return i1820
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1826 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1827 = data
  i1826.enabled = !!i1827[0]
  i1826.layerId = i1827[1]
  i1826.otherLayerId = i1827[2]
  return i1826
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1828 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1829 = data
  var i1831 = i1829[0]
  var i1830 = []
  for(var i = 0; i < i1831.length; i += 1) {
    i1830.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1831[i + 0]) );
  }
  i1828.qualityLevels = i1830
  var i1833 = i1829[1]
  var i1832 = []
  for(var i = 0; i < i1833.length; i += 1) {
    i1832.push( i1833[i + 0] );
  }
  i1828.names = i1832
  i1828.shadows = i1829[2]
  i1828.anisotropicFiltering = i1829[3]
  i1828.antiAliasing = i1829[4]
  i1828.lodBias = i1829[5]
  i1828.shadowCascades = i1829[6]
  i1828.shadowDistance = i1829[7]
  i1828.shadowmaskMode = i1829[8]
  i1828.shadowProjection = i1829[9]
  i1828.shadowResolution = i1829[10]
  i1828.softParticles = !!i1829[11]
  i1828.softVegetation = !!i1829[12]
  i1828.activeColorSpace = i1829[13]
  i1828.desiredColorSpace = i1829[14]
  i1828.masterTextureLimit = i1829[15]
  i1828.maxQueuedFrames = i1829[16]
  i1828.particleRaycastBudget = i1829[17]
  i1828.pixelLightCount = i1829[18]
  i1828.realtimeReflectionProbes = !!i1829[19]
  i1828.shadowCascade2Split = i1829[20]
  i1828.shadowCascade4Split = new pc.Vec3( i1829[21], i1829[22], i1829[23] )
  i1828.streamingMipmapsActive = !!i1829[24]
  i1828.vSyncCount = i1829[25]
  i1828.asyncUploadBufferSize = i1829[26]
  i1828.asyncUploadTimeSlice = i1829[27]
  i1828.billboardsFaceCameraPosition = !!i1829[28]
  i1828.shadowNearPlaneOffset = i1829[29]
  i1828.streamingMipmapsMemoryBudget = i1829[30]
  i1828.maximumLODLevel = i1829[31]
  i1828.streamingMipmapsAddAllCameras = !!i1829[32]
  i1828.streamingMipmapsMaxLevelReduction = i1829[33]
  i1828.streamingMipmapsRenderersPerFrame = i1829[34]
  i1828.resolutionScalingFixedDPIFactor = i1829[35]
  i1828.streamingMipmapsMaxFileIORequests = i1829[36]
  i1828.currentQualityLevel = i1829[37]
  return i1828
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i1836 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i1837 = data
  request.r(i1837[0], i1837[1], 0, i1836, 'm_ObjectArgument')
  i1836.m_ObjectArgumentAssemblyTypeName = i1837[2]
  i1836.m_IntArgument = i1837[3]
  i1836.m_FloatArgument = i1837[4]
  i1836.m_StringArgument = i1837[5]
  i1836.m_BoolArgument = !!i1837[6]
  return i1836
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i1838 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i1839 = data
  i1838.xPlacement = i1839[0]
  i1838.yPlacement = i1839[1]
  i1838.xAdvance = i1839[2]
  i1838.yAdvance = i1839[3]
  return i1838
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystem":{"main":0,"colorBySpeed":1,"colorOverLifetime":2,"emission":3,"rotationBySpeed":4,"rotationOverLifetime":5,"shape":6,"sizeBySpeed":7,"sizeOverLifetime":8,"textureSheetAnimation":9,"velocityOverLifetime":10,"noise":11,"inheritVelocity":12,"forceOverLifetime":13,"limitVelocityOverLifetime":14,"useAutoRandomSeed":15,"randomSeed":16},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule":{"duration":0,"loop":1,"prewarm":2,"startDelay":3,"startLifetime":4,"startSpeed":5,"startSize3D":6,"startSizeX":7,"startSizeY":8,"startSizeZ":9,"startRotation3D":10,"startRotationX":11,"startRotationY":12,"startRotationZ":13,"startColor":14,"gravityModifier":15,"simulationSpace":16,"customSimulationSpace":17,"simulationSpeed":19,"useUnscaledTime":20,"scalingMode":21,"playOnAwake":22,"maxParticles":23,"emitterVelocityMode":24,"stopAction":25},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve":{"mode":0,"curveMin":1,"curveMax":2,"curveMultiplier":3,"constantMin":4,"constantMax":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient":{"mode":0,"gradientMin":1,"gradientMax":2,"colorMin":3,"colorMax":7},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient":{"mode":0,"colorKeys":1,"alphaKeys":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule":{"enabled":0,"color":1,"range":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey":{"color":0,"time":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey":{"alpha":0,"time":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule":{"enabled":0,"color":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule":{"enabled":0,"rateOverTime":1,"rateOverDistance":2,"bursts":3},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst":{"count":0,"cycleCount":1,"minCount":2,"maxCount":3,"repeatInterval":4,"time":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule":{"enabled":0,"shapeType":1,"randomDirectionAmount":2,"sphericalDirectionAmount":3,"randomPositionAmount":4,"alignToDirection":5,"radius":6,"radiusMode":7,"radiusSpread":8,"radiusSpeed":9,"radiusThickness":10,"angle":11,"length":12,"boxThickness":13,"meshShapeType":16,"mesh":17,"meshRenderer":19,"skinnedMeshRenderer":21,"useMeshMaterialIndex":23,"meshMaterialIndex":24,"useMeshColors":25,"normalOffset":26,"arc":27,"arcMode":28,"arcSpread":29,"arcSpeed":30,"donutRadius":31,"position":32,"rotation":35,"scale":38},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule":{"enabled":0,"mode":1,"animation":2,"numTilesX":3,"numTilesY":4,"useRandomRow":5,"frameOverTime":6,"startFrame":7,"cycleCount":8,"rowIndex":9,"flipU":10,"flipV":11,"spriteCount":12,"sprites":13},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"radial":4,"speedModifier":5,"space":6,"orbitalX":7,"orbitalY":8,"orbitalZ":9,"orbitalOffsetX":10,"orbitalOffsetY":11,"orbitalOffsetZ":12},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule":{"enabled":0,"separateAxes":1,"strengthX":2,"strengthY":3,"strengthZ":4,"frequency":5,"damping":6,"octaveCount":7,"octaveMultiplier":8,"octaveScale":9,"quality":10,"scrollSpeed":11,"scrollSpeedMultiplier":12,"remapEnabled":13,"remapX":14,"remapY":15,"remapZ":16,"positionAmount":17,"rotationAmount":18,"sizeAmount":19},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule":{"enabled":0,"mode":1,"curve":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"space":4,"randomized":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule":{"enabled":0,"limit":1,"limitX":2,"limitY":3,"limitZ":4,"dampen":5,"separateAxes":6,"space":7,"drag":8,"multiplyDragByParticleSize":9,"multiplyDragByParticleVelocity":10},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer":{"mesh":0,"meshCount":2,"activeVertexStreamsCount":3,"alignment":4,"renderMode":5,"sortMode":6,"lengthScale":7,"velocityScale":8,"cameraVelocityScale":9,"normalDirection":10,"sortingFudge":11,"minParticleSize":12,"maxParticleSize":13,"pivot":14,"trailMaterial":17,"applyActiveColorSpace":19,"enabled":20,"sharedMaterial":21,"sharedMaterials":23,"receiveShadows":24,"shadowCastingMode":25,"sortingLayerID":26,"sortingOrder":27,"lightmapIndex":28,"lightmapSceneIndex":29,"lightmapScaleOffset":30,"lightProbeUsage":34,"reflectionProbeUsage":35},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Components.SortingGroup":{"sortingLayerIndex":0,"sortingOrder":1,"sortingLayerName":2,"enabled":3},"Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer":{"color":0,"sprite":4,"flipX":6,"flipY":7,"drawMode":8,"size":9,"tileMode":11,"adaptiveModeThreshold":12,"maskInteraction":13,"spriteSortPoint":14,"enabled":15,"sharedMaterial":16,"sharedMaterials":18,"receiveShadows":19,"shadowCastingMode":20,"sortingLayerID":21,"sortingOrder":22,"lightmapIndex":23,"lightmapSceneIndex":24,"lightmapScaleOffset":25,"lightProbeUsage":29,"reflectionProbeUsage":30},"Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D":{"bodyType":0,"material":1,"simulated":3,"useAutoMass":4,"mass":5,"drag":6,"angularDrag":7,"gravityScale":8,"collisionDetectionMode":9,"sleepMode":10,"constraints":11},"Luna.Unity.DTO.UnityEngine.Components.PolygonCollider2D":{"usedByComposite":0,"autoTiling":1,"points":2,"enabled":3,"isTrigger":4,"usedByEffector":5,"density":6,"offset":7,"material":9},"Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D":{"useLimits":0,"limits":1,"useMotor":2,"motor":3,"anchor":4,"connectedAnchor":6,"autoConfigureConnectedAnchor":8,"connectedBody":9,"breakForce":11,"breakTorque":12,"enableCollision":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D":{"usedByComposite":0,"autoTiling":1,"size":2,"edgeRadius":4,"enabled":5,"isTrigger":6,"usedByEffector":7,"density":8,"offset":9,"material":11},"Luna.Unity.DTO.UnityEngine.Components.Animator":{"animatorController":0,"avatar":2,"updateMode":4,"hasTransformHierarchy":5,"applyRootMotion":6,"humanBones":7,"enabled":8},"Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider2D":{"size":0,"direction":2,"enabled":3,"isTrigger":4,"usedByEffector":5,"density":6,"offset":7,"material":9},"Luna.Unity.DTO.UnityEngine.Components.TrailRenderer":{"positions":0,"positionCount":1,"time":2,"startWidth":3,"endWidth":4,"widthMultiplier":5,"autodestruct":6,"emitting":7,"numCornerVertices":8,"numCapVertices":9,"minVertexDistance":10,"colorGradient":11,"startColor":12,"endColor":16,"generateLightingData":20,"textureMode":21,"alignment":22,"widthCurve":23,"enabled":24,"sharedMaterial":25,"sharedMaterials":27,"receiveShadows":28,"shadowCastingMode":29,"sortingLayerID":30,"sortingOrder":31,"lightmapIndex":32,"lightmapSceneIndex":33,"lightmapScaleOffset":34,"lightProbeUsage":38,"reflectionProbeUsage":39},"Luna.Unity.DTO.UnityEngine.Components.CircleCollider2D":{"radius":0,"enabled":1,"isTrigger":2,"usedByEffector":3,"density":4,"offset":5,"material":7},"Luna.Unity.DTO.UnityEngine.Components.SliderJoint2D":{"autoConfigureAngle":0,"angle":1,"useMotor":2,"motor":3,"useLimits":4,"limits":5,"anchor":6,"connectedAnchor":8,"autoConfigureConnectedAnchor":10,"connectedBody":11,"breakForce":13,"breakTorque":14,"enableCollision":15,"enabled":16},"Luna.Unity.DTO.UnityEngine.Components.MeshFilter":{"sharedMesh":0},"Luna.Unity.DTO.UnityEngine.Components.MeshRenderer":{"additionalVertexStreams":0,"enabled":2,"sharedMaterial":3,"sharedMaterials":5,"receiveShadows":6,"shadowCastingMode":7,"sortingLayerID":8,"sortingOrder":9,"lightmapIndex":10,"lightmapSceneIndex":11,"lightmapScaleOffset":12,"lightProbeUsage":16,"reflectionProbeUsage":17},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasGroup":{"m_Alpha":0,"m_Interactable":1,"m_BlocksRaycasts":2,"m_IgnoreParentGroups":3,"enabled":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.PhysicsMaterial2D":{"name":0,"bounciness":1,"friction":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip":{"name":0,"wrapMode":1,"isLooping":2,"length":3,"curves":4,"events":5,"halfPrecision":6,"_frameRate":7,"localBounds":8,"hasMuscleCurves":9,"clipMuscleConstant":10,"clipBindingConstant":11},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve":{"path":0,"hash":1,"componentType":2,"property":3,"keys":4,"objectReferenceKeys":5},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey":{"time":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent":{"functionName":0,"floatParameter":1,"intParameter":2,"stringParameter":3,"objectReferenceParameter":4,"time":6},"Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds":{"center":0,"extends":3},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant":{"genericBindings":0,"pptrCurveMapping":1},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController":{"name":0,"layers":1,"parameters":2,"animationClips":3,"avatarUnsupported":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer":{"name":0,"defaultWeight":1,"blendingMode":2,"avatarMask":3,"syncedLayerIndex":4,"syncedLayerAffectsTiming":5,"syncedLayers":6,"stateMachine":7},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine":{"id":0,"name":1,"path":2,"states":3,"machines":4,"entryStateTransitions":5,"exitStateTransitions":6,"anyStateTransitions":7,"defaultStateId":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState":{"id":0,"name":1,"cycleOffset":2,"cycleOffsetParameter":3,"cycleOffsetParameterActive":4,"mirror":5,"mirrorParameter":6,"mirrorParameterActive":7,"motionId":8,"nameHash":9,"fullPathHash":10,"speed":11,"speedParameter":12,"speedParameterActive":13,"tag":14,"tagHash":15,"writeDefaultValues":16,"behaviours":17,"transitions":18},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition":{"fullPath":0,"canTransitionToSelf":1,"duration":2,"exitTime":3,"hasExitTime":4,"hasFixedDuration":5,"interruptionSource":6,"offset":7,"orderedInterruption":8,"destinationStateId":9,"isExit":10,"mute":11,"solo":12,"conditions":13},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition":{"mode":0,"parameter":1,"threshold":2},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition":{"destinationStateId":0,"isExit":1,"mute":2,"solo":3,"conditions":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter":{"defaultBool":0,"defaultFloat":1,"defaultInt":2,"name":3,"nameHash":4,"type":5},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"127":[128],"129":[128],"130":[128],"131":[128],"132":[128],"133":[128],"134":[135],"136":[81],"137":[138],"139":[138],"140":[138],"141":[138],"142":[138],"143":[138],"144":[20],"145":[20],"146":[20],"147":[20],"148":[20],"149":[20],"26":[20],"150":[20],"50":[20],"151":[20],"152":[20],"153":[20],"154":[20],"155":[81],"156":[58],"157":[158],"159":[158],"99":[74],"28":[8],"29":[8],"41":[33],"39":[20],"40":[39],"45":[35],"72":[20,18],"12":[8],"90":[93],"62":[20],"59":[20],"160":[20],"161":[74],"162":[79],"104":[103],"95":[93],"114":[74],"163":[20],"98":[106],"70":[20],"71":[20],"66":[20],"164":[81],"165":[79],"166":[18],"167":[81],"168":[169],"170":[84],"171":[99],"172":[74],"173":[58,74],"76":[74,77],"174":[74],"175":[77,74],"176":[58],"177":[77,74],"178":[74],"179":[180],"181":[180],"182":[180],"183":[74],"184":[74],"101":[99],"79":[77,74],"185":[74],"100":[99],"112":[74],"186":[74],"187":[74],"188":[74],"113":[74],"189":[74],"111":[74],"116":[74],"190":[74],"191":[77,74],"110":[74],"115":[74],"103":[74],"106":[74],"192":[77,74],"193":[74],"194":[84],"195":[84],"85":[84],"196":[84],"197":[81],"198":[81]}

Deserializers.types = ["UnityEngine.Transform","UnityEngine.ParticleSystem","UnityEngine.ParticleSystemRenderer","UnityEngine.Material","UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Rendering.SortingGroup","UnityEngine.MonoBehaviour","Sandbox.Ragdoll.Ragdoll","Sandbox.Ragdoll.RagdollConfig","Sandbox.Character.CharacterIdentity","Sandbox.Character.CharacterHandle","Sandbox.Character.CharacterImpactSensor","Sandbox.Character.CharacterImpactConfig","Sandbox.Combat.CharacterLife","Sandbox.Zombie.HumanInfection","Sandbox.Character.CharacterRoster","_Project.Scripts.Ice.CharacterIce","UnityEngine.SpriteRenderer","UnityEngine.Sprite","UnityEngine.Rigidbody2D","Sandbox.Ragdoll.RagdollPart","UnityEngine.PolygonCollider2D","UnityEngine.PhysicsMaterial2D","Sandbox.Combat.PartHealth","Sandbox.Zombie.InfectionCounter","UnityEngine.HingeJoint2D","UnityEngine.BoxCollider2D","Sandbox.Zombie.ZombieChaseAgent","Sandbox.Zombie.ZombieInfector","Sandbox.Zombie.ZombiePartContact","UnityEngine.Animator","UnityEditor.Animations.AnimatorController","Sandbox.Monster.MonsterStance","Sandbox.Monster.MonsterBrain","Sandbox.Monster.MonsterHealth","Sandbox.Monster.MonsterPoundEffects","UnityEngine.TrailRenderer","UnityEngine.CapsuleCollider2D","Sandbox.Monster.MonsterPart","Sandbox.Monster.MonsterPartHealth","Sandbox.Monster.MonsterFistSprites","Sandbox.Monster.MonsterSounds","UnityEngine.AudioClip","Sandbox.Monster.VerityBody","Sandbox.Monster.VerityFace","UnityEngine.CircleCollider2D","Sandbox.Monster.PrototypeStance","Sandbox.Monster.PrototypeHingeLeg","Sandbox.Monster.PrototypeTelescopeLeg","UnityEngine.SliderJoint2D","Sandbox.Monster.MonsterSweepEffects","Sandbox.Monster.MonsterArmStretch","Sandbox.Monster.CatnapStance","Sandbox.Monster.CatnapTail","Sandbox.Monster.CatnapTailStrip","UnityEngine.MeshFilter","Sandbox.Monster.CatnapAttackEffects","UnityEngine.MeshRenderer","_Project.Scripts.Weapon.RangedWeapon","_Project.Scripts.Weapon.BulletBody","_Project.Scripts.Weapon.MuzzleEffect","_Project.Scripts.Weapon.MeleeWeapon","_Project.Scripts.Ice.IceBulletHit","_Project.Scripts.Ricochet.RicochetPayload","_Project.Scripts.Ricochet.RicochetRound","_Project.Scripts.Bomb.BombBody","UnityEngine.GameObject","_Project.Scripts.Bomb.BombFrameBlink","_Project.Scripts.Bomb.BombTriggeredFrame","_Project.Scripts.Breakable.BreakableBody","_Project.Scripts.Breakable.BreakablePiece","Sandbox.Equipment.EquipmentBody","_Project.Scripts.World.PlacedTile","UnityEngine.RectTransform","_Project.Scripts.Tutorial.TutorialPanelView","TMPro.TextMeshProUGUI","UnityEngine.CanvasRenderer","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.Image","TMPro.TMP_FontAsset","UnityEngine.Camera","UnityEngine.AudioListener","_Project.Scripts.Bomb.CameraShake","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","Sandbox.Core.CharacterTickSystem","_Project.Scripts.Bomb.BlastQueueRunner","Sandbox.Combat.BloodFx","_Project.Scripts.World.PlacedTileGrid","Sandbox.Character.CharacterPlacementController","_Project.Scripts.World.EraseTool","UnityEngine.AudioSource","Sandbox.Interaction.PointerGestureInput","Sandbox.Interaction.DragController","_Project.Scripts.Interaction.CameraPanController","_Project.Scripts.Rope.RopeTool","_Project.Scripts.CameraRig.CameraZoomController","_Project.Scripts.CameraRig.UI.ZoomSliderInput","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","N99.Playable.N99Layout","UnityEngine.UI.ScrollRect","_Project.Scripts.Palette.UI.PaletteItemGridAdapter","_Project.Scripts.Palette.UI.PalettePanelController","UnityEngine.UI.Slider","UnityEngine.UI.Button","N99.Playable.ButtonPressEffect","N99.Playable.N99PaletteTools","UnityEngine.UI.RectMask2D","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.LayoutElement","_Project.Scripts.Interaction.CameraViewObstruction","UnityEngine.UI.Scrollbar","UnityEngine.UI.Mask","UnityEngine.CanvasGroup","N99.Playable.N99TutorialRunner","_Project.Scripts.Tutorial.Config.TutorialConfig","N99.Playable.N99EndgameView","N99.Playable.N99Playable","UnityEngine.Font","TMPro.TMP_Settings","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","_Project.Scripts.Weapon.WeaponBody","_Project.Scripts.Tutorial.TutorialDimmer","_Project.Scripts.Tutorial.TutorialInputBlocker","_Project.Scripts.Interaction.PointerAnchor","MelonAd.CameraFit","MelonAd.CtaOverlay","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","UnityEngine.InputSystem.UI.InputSystemUIInputModule","UnityEngine.InputSystem.UI.TrackedDeviceRaycaster","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.60f1";

Deserializers.productName = "SRP_V05";

Deserializers.lunaInitializationTime = "10/12/2026 09:00:17";

Deserializers.lunaDaysRunning = "58.0";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_HuyNQ_RSFN2_V02_DungNV";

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

Deserializers.runtimeAnalysisExcludedClassesCount = "1620";

Deserializers.runtimeAnalysisExcludedMethodsCount = "5354";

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

Deserializers.buildID = "e2a3c512-d6ff-4efa-ac01-1957d37b8ead";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["Sandbox","Core","CharacterTickSystem","CreateDriver"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","InputSystem","InputSystem","RunInitialUpdate"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","InputSystem","Plugins","InputForUI","InputSystemProvider","Bootstrap"],["UnityEngine","InputSystem","UI","InputSystemUIInputModule","ResetDefaultActions"],["UnityEngine","InputSystem","InputSystem","RunInitializeInPlayer"],["_Project","Scripts","Bomb","BombBlast","ResetStatics"],["_Project","Scripts","Weapon","WeaponBody","ResetStatics"],["_Project","Scripts","Weapon","MuzzleEffect","ResetStatics"],["_Project","Scripts","Interaction","CameraViewObstruction","ResetStatics"],["Sandbox","Zombie","ZombieInfector","ResetStatics"],["Sandbox","Core","CharacterTickSystem","ResetStatics"],["Sandbox","Ragdoll","Ragdoll","ResetStatics"],["_Project","Scripts","World","PlacedObjects","ResetStatics"],["_Project","Scripts","Bomb","BlastQueue","ResetStatics"],["_Project","Scripts","Weapon","BulletBody","ResetStatics"],["Sandbox","Monster","MonsterBrain","ResetStatics"],["_Project","Scripts","Bomb","BombBody","ResetStatics"],["Sandbox","Combat","BloodFx","ResetStatics"],["Sandbox","Combat","Damage","ResetStatics"],["_Project","Scripts","Ricochet","RicochetSystem","ResetStatics"],["Sandbox","Character","CharacterSorting","ResetStatics"],["Sandbox","Character","CharacterSystem","ResetStatics"],["_Project","Scripts","Bomb","CameraShake","ResetStatics"],["Sandbox","Equipment","EquipmentBody","ResetStatics"],["_Project","Scripts","Weapon","WeaponSystem","ResetStatics"],["_Project","Scripts","Rope","RopeTool","ResetStatics"],["_Project","Scripts","Breakable","BreakablePiece","ResetStatics"],["_Project","Scripts","Rope","RopeLink","ResetStatics"],["Sandbox","Character","CharacterConverter","ResetStatics"],["Sandbox","Interaction","TwoFingerPinch","ResetStatics"],["Sandbox","Interaction","DragController","ResetLiveControllers"],["Sandbox","Zombie","ZombieTargeting","ResetStatics"],["Sandbox","Monster","MonsterAttackEvents","ResetStatics"],["Sandbox","Monster","MonsterSounds","ResetStatics"],["_Project","Scripts","Breakable","BreakableBody","ResetStatics"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

