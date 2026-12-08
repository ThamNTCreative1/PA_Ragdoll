var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i886 = root || request.c( 'UnityEngine.JointSpring' )
  var i887 = data
  i886.spring = i887[0]
  i886.damper = i887[1]
  i886.targetPosition = i887[2]
  return i886
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i888 = root || request.c( 'UnityEngine.JointMotor' )
  var i889 = data
  i888.m_TargetVelocity = i889[0]
  i888.m_Force = i889[1]
  i888.m_FreeSpin = i889[2]
  return i888
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i890 = root || request.c( 'UnityEngine.JointLimits' )
  var i891 = data
  i890.m_Min = i891[0]
  i890.m_Max = i891[1]
  i890.m_Bounciness = i891[2]
  i890.m_BounceMinVelocity = i891[3]
  i890.m_ContactDistance = i891[4]
  i890.minBounce = i891[5]
  i890.maxBounce = i891[6]
  return i890
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i892 = root || request.c( 'UnityEngine.JointDrive' )
  var i893 = data
  i892.m_PositionSpring = i893[0]
  i892.m_PositionDamper = i893[1]
  i892.m_MaximumForce = i893[2]
  i892.m_UseAcceleration = i893[3]
  return i892
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i894 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i895 = data
  i894.m_Spring = i895[0]
  i894.m_Damper = i895[1]
  return i894
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i896 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i897 = data
  i896.m_Limit = i897[0]
  i896.m_Bounciness = i897[1]
  i896.m_ContactDistance = i897[2]
  return i896
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i898 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i899 = data
  i898.m_ExtremumSlip = i899[0]
  i898.m_ExtremumValue = i899[1]
  i898.m_AsymptoteSlip = i899[2]
  i898.m_AsymptoteValue = i899[3]
  i898.m_Stiffness = i899[4]
  return i898
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i900 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i901 = data
  i900.m_LowerAngle = i901[0]
  i900.m_UpperAngle = i901[1]
  return i900
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i902 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i903 = data
  i902.m_MotorSpeed = i903[0]
  i902.m_MaximumMotorTorque = i903[1]
  return i902
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i904 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i905 = data
  i904.m_DampingRatio = i905[0]
  i904.m_Frequency = i905[1]
  i904.m_Angle = i905[2]
  return i904
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i906 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i907 = data
  i906.m_LowerTranslation = i907[0]
  i906.m_UpperTranslation = i907[1]
  return i906
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i908 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i909 = data
  i908.position = new pc.Vec3( i909[0], i909[1], i909[2] )
  i908.scale = new pc.Vec3( i909[3], i909[4], i909[5] )
  i908.rotation = new pc.Quat(i909[6], i909[7], i909[8], i909[9])
  return i908
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i910 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i911 = data
  i910.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i911[0], i910.main)
  i910.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i911[1], i910.colorBySpeed)
  i910.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i911[2], i910.colorOverLifetime)
  i910.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i911[3], i910.emission)
  i910.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i911[4], i910.rotationBySpeed)
  i910.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i911[5], i910.rotationOverLifetime)
  i910.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i911[6], i910.shape)
  i910.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i911[7], i910.sizeBySpeed)
  i910.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i911[8], i910.sizeOverLifetime)
  i910.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i911[9], i910.textureSheetAnimation)
  i910.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i911[10], i910.velocityOverLifetime)
  i910.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i911[11], i910.noise)
  i910.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i911[12], i910.inheritVelocity)
  i910.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i911[13], i910.forceOverLifetime)
  i910.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i911[14], i910.limitVelocityOverLifetime)
  i910.useAutoRandomSeed = !!i911[15]
  i910.randomSeed = i911[16]
  return i910
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i912 = root || new pc.ParticleSystemMain()
  var i913 = data
  i912.duration = i913[0]
  i912.loop = !!i913[1]
  i912.prewarm = !!i913[2]
  i912.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i913[3], i912.startDelay)
  i912.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i913[4], i912.startLifetime)
  i912.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i913[5], i912.startSpeed)
  i912.startSize3D = !!i913[6]
  i912.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i913[7], i912.startSizeX)
  i912.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i913[8], i912.startSizeY)
  i912.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i913[9], i912.startSizeZ)
  i912.startRotation3D = !!i913[10]
  i912.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i913[11], i912.startRotationX)
  i912.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i913[12], i912.startRotationY)
  i912.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i913[13], i912.startRotationZ)
  i912.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i913[14], i912.startColor)
  i912.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i913[15], i912.gravityModifier)
  i912.simulationSpace = i913[16]
  request.r(i913[17], i913[18], 0, i912, 'customSimulationSpace')
  i912.simulationSpeed = i913[19]
  i912.useUnscaledTime = !!i913[20]
  i912.scalingMode = i913[21]
  i912.playOnAwake = !!i913[22]
  i912.maxParticles = i913[23]
  i912.emitterVelocityMode = i913[24]
  i912.stopAction = i913[25]
  return i912
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i914 = root || new pc.MinMaxCurve()
  var i915 = data
  i914.mode = i915[0]
  i914.curveMin = new pc.AnimationCurve( { keys_flow: i915[1] } )
  i914.curveMax = new pc.AnimationCurve( { keys_flow: i915[2] } )
  i914.curveMultiplier = i915[3]
  i914.constantMin = i915[4]
  i914.constantMax = i915[5]
  return i914
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i916 = root || new pc.MinMaxGradient()
  var i917 = data
  i916.mode = i917[0]
  i916.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i917[1], i916.gradientMin)
  i916.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i917[2], i916.gradientMax)
  i916.colorMin = new pc.Color(i917[3], i917[4], i917[5], i917[6])
  i916.colorMax = new pc.Color(i917[7], i917[8], i917[9], i917[10])
  return i916
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i918 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i919 = data
  i918.mode = i919[0]
  var i921 = i919[1]
  var i920 = []
  for(var i = 0; i < i921.length; i += 1) {
    i920.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i921[i + 0]) );
  }
  i918.colorKeys = i920
  var i923 = i919[2]
  var i922 = []
  for(var i = 0; i < i923.length; i += 1) {
    i922.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i923[i + 0]) );
  }
  i918.alphaKeys = i922
  return i918
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i924 = root || new pc.ParticleSystemColorBySpeed()
  var i925 = data
  i924.enabled = !!i925[0]
  i924.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i925[1], i924.color)
  i924.range = new pc.Vec2( i925[2], i925[3] )
  return i924
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i928 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i929 = data
  i928.color = new pc.Color(i929[0], i929[1], i929[2], i929[3])
  i928.time = i929[4]
  return i928
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i932 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i933 = data
  i932.alpha = i933[0]
  i932.time = i933[1]
  return i932
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i934 = root || new pc.ParticleSystemColorOverLifetime()
  var i935 = data
  i934.enabled = !!i935[0]
  i934.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i935[1], i934.color)
  return i934
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i936 = root || new pc.ParticleSystemEmitter()
  var i937 = data
  i936.enabled = !!i937[0]
  i936.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i937[1], i936.rateOverTime)
  i936.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i937[2], i936.rateOverDistance)
  var i939 = i937[3]
  var i938 = []
  for(var i = 0; i < i939.length; i += 1) {
    i938.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i939[i + 0]) );
  }
  i936.bursts = i938
  return i936
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i942 = root || new pc.ParticleSystemBurst()
  var i943 = data
  i942.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i943[0], i942.count)
  i942.cycleCount = i943[1]
  i942.minCount = i943[2]
  i942.maxCount = i943[3]
  i942.repeatInterval = i943[4]
  i942.time = i943[5]
  return i942
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i944 = root || new pc.ParticleSystemRotationBySpeed()
  var i945 = data
  i944.enabled = !!i945[0]
  i944.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i945[1], i944.x)
  i944.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i945[2], i944.y)
  i944.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i945[3], i944.z)
  i944.separateAxes = !!i945[4]
  i944.range = new pc.Vec2( i945[5], i945[6] )
  return i944
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i946 = root || new pc.ParticleSystemRotationOverLifetime()
  var i947 = data
  i946.enabled = !!i947[0]
  i946.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i947[1], i946.x)
  i946.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i947[2], i946.y)
  i946.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i947[3], i946.z)
  i946.separateAxes = !!i947[4]
  return i946
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i948 = root || new pc.ParticleSystemShape()
  var i949 = data
  i948.enabled = !!i949[0]
  i948.shapeType = i949[1]
  i948.randomDirectionAmount = i949[2]
  i948.sphericalDirectionAmount = i949[3]
  i948.randomPositionAmount = i949[4]
  i948.alignToDirection = !!i949[5]
  i948.radius = i949[6]
  i948.radiusMode = i949[7]
  i948.radiusSpread = i949[8]
  i948.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i949[9], i948.radiusSpeed)
  i948.radiusThickness = i949[10]
  i948.angle = i949[11]
  i948.length = i949[12]
  i948.boxThickness = new pc.Vec3( i949[13], i949[14], i949[15] )
  i948.meshShapeType = i949[16]
  request.r(i949[17], i949[18], 0, i948, 'mesh')
  request.r(i949[19], i949[20], 0, i948, 'meshRenderer')
  request.r(i949[21], i949[22], 0, i948, 'skinnedMeshRenderer')
  i948.useMeshMaterialIndex = !!i949[23]
  i948.meshMaterialIndex = i949[24]
  i948.useMeshColors = !!i949[25]
  i948.normalOffset = i949[26]
  i948.arc = i949[27]
  i948.arcMode = i949[28]
  i948.arcSpread = i949[29]
  i948.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i949[30], i948.arcSpeed)
  i948.donutRadius = i949[31]
  i948.position = new pc.Vec3( i949[32], i949[33], i949[34] )
  i948.rotation = new pc.Vec3( i949[35], i949[36], i949[37] )
  i948.scale = new pc.Vec3( i949[38], i949[39], i949[40] )
  return i948
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i950 = root || new pc.ParticleSystemSizeBySpeed()
  var i951 = data
  i950.enabled = !!i951[0]
  i950.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i951[1], i950.x)
  i950.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i951[2], i950.y)
  i950.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i951[3], i950.z)
  i950.separateAxes = !!i951[4]
  i950.range = new pc.Vec2( i951[5], i951[6] )
  return i950
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i952 = root || new pc.ParticleSystemSizeOverLifetime()
  var i953 = data
  i952.enabled = !!i953[0]
  i952.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i953[1], i952.x)
  i952.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i953[2], i952.y)
  i952.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i953[3], i952.z)
  i952.separateAxes = !!i953[4]
  return i952
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i954 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i955 = data
  i954.enabled = !!i955[0]
  i954.mode = i955[1]
  i954.animation = i955[2]
  i954.numTilesX = i955[3]
  i954.numTilesY = i955[4]
  i954.useRandomRow = !!i955[5]
  i954.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i955[6], i954.frameOverTime)
  i954.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i955[7], i954.startFrame)
  i954.cycleCount = i955[8]
  i954.rowIndex = i955[9]
  i954.flipU = i955[10]
  i954.flipV = i955[11]
  i954.spriteCount = i955[12]
  var i957 = i955[13]
  var i956 = []
  for(var i = 0; i < i957.length; i += 2) {
  request.r(i957[i + 0], i957[i + 1], 2, i956, '')
  }
  i954.sprites = i956
  return i954
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i960 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i961 = data
  i960.enabled = !!i961[0]
  i960.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i961[1], i960.x)
  i960.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i961[2], i960.y)
  i960.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i961[3], i960.z)
  i960.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i961[4], i960.radial)
  i960.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i961[5], i960.speedModifier)
  i960.space = i961[6]
  i960.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i961[7], i960.orbitalX)
  i960.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i961[8], i960.orbitalY)
  i960.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i961[9], i960.orbitalZ)
  i960.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i961[10], i960.orbitalOffsetX)
  i960.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i961[11], i960.orbitalOffsetY)
  i960.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i961[12], i960.orbitalOffsetZ)
  return i960
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i962 = root || new pc.ParticleSystemNoise()
  var i963 = data
  i962.enabled = !!i963[0]
  i962.separateAxes = !!i963[1]
  i962.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i963[2], i962.strengthX)
  i962.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i963[3], i962.strengthY)
  i962.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i963[4], i962.strengthZ)
  i962.frequency = i963[5]
  i962.damping = !!i963[6]
  i962.octaveCount = i963[7]
  i962.octaveMultiplier = i963[8]
  i962.octaveScale = i963[9]
  i962.quality = i963[10]
  i962.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i963[11], i962.scrollSpeed)
  i962.scrollSpeedMultiplier = i963[12]
  i962.remapEnabled = !!i963[13]
  i962.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i963[14], i962.remapX)
  i962.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i963[15], i962.remapY)
  i962.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i963[16], i962.remapZ)
  i962.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i963[17], i962.positionAmount)
  i962.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i963[18], i962.rotationAmount)
  i962.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i963[19], i962.sizeAmount)
  return i962
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i964 = root || new pc.ParticleSystemInheritVelocity()
  var i965 = data
  i964.enabled = !!i965[0]
  i964.mode = i965[1]
  i964.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i965[2], i964.curve)
  return i964
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i966 = root || new pc.ParticleSystemForceOverLifetime()
  var i967 = data
  i966.enabled = !!i967[0]
  i966.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i967[1], i966.x)
  i966.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i967[2], i966.y)
  i966.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i967[3], i966.z)
  i966.space = i967[4]
  i966.randomized = !!i967[5]
  return i966
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i968 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i969 = data
  i968.enabled = !!i969[0]
  i968.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i969[1], i968.limit)
  i968.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i969[2], i968.limitX)
  i968.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i969[3], i968.limitY)
  i968.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i969[4], i968.limitZ)
  i968.dampen = i969[5]
  i968.separateAxes = !!i969[6]
  i968.space = i969[7]
  i968.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i969[8], i968.drag)
  i968.multiplyDragByParticleSize = !!i969[9]
  i968.multiplyDragByParticleVelocity = !!i969[10]
  return i968
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i970 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i971 = data
  request.r(i971[0], i971[1], 0, i970, 'mesh')
  i970.meshCount = i971[2]
  i970.activeVertexStreamsCount = i971[3]
  i970.alignment = i971[4]
  i970.renderMode = i971[5]
  i970.sortMode = i971[6]
  i970.lengthScale = i971[7]
  i970.velocityScale = i971[8]
  i970.cameraVelocityScale = i971[9]
  i970.normalDirection = i971[10]
  i970.sortingFudge = i971[11]
  i970.minParticleSize = i971[12]
  i970.maxParticleSize = i971[13]
  i970.pivot = new pc.Vec3( i971[14], i971[15], i971[16] )
  request.r(i971[17], i971[18], 0, i970, 'trailMaterial')
  i970.applyActiveColorSpace = !!i971[19]
  i970.enabled = !!i971[20]
  request.r(i971[21], i971[22], 0, i970, 'sharedMaterial')
  var i973 = i971[23]
  var i972 = []
  for(var i = 0; i < i973.length; i += 2) {
  request.r(i973[i + 0], i973[i + 1], 2, i972, '')
  }
  i970.sharedMaterials = i972
  i970.receiveShadows = !!i971[24]
  i970.shadowCastingMode = i971[25]
  i970.sortingLayerID = i971[26]
  i970.sortingOrder = i971[27]
  i970.lightmapIndex = i971[28]
  i970.lightmapSceneIndex = i971[29]
  i970.lightmapScaleOffset = new pc.Vec4( i971[30], i971[31], i971[32], i971[33] )
  i970.lightProbeUsage = i971[34]
  i970.reflectionProbeUsage = i971[35]
  return i970
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i976 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i977 = data
  i976.name = i977[0]
  i976.tagId = i977[1]
  i976.enabled = !!i977[2]
  i976.isStatic = !!i977[3]
  i976.layer = i977[4]
  return i976
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i978 = root || new pc.UnityMaterial()
  var i979 = data
  i978.name = i979[0]
  request.r(i979[1], i979[2], 0, i978, 'shader')
  i978.renderQueue = i979[3]
  i978.enableInstancing = !!i979[4]
  var i981 = i979[5]
  var i980 = []
  for(var i = 0; i < i981.length; i += 1) {
    i980.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i981[i + 0]) );
  }
  i978.floatParameters = i980
  var i983 = i979[6]
  var i982 = []
  for(var i = 0; i < i983.length; i += 1) {
    i982.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i983[i + 0]) );
  }
  i978.colorParameters = i982
  var i985 = i979[7]
  var i984 = []
  for(var i = 0; i < i985.length; i += 1) {
    i984.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i985[i + 0]) );
  }
  i978.vectorParameters = i984
  var i987 = i979[8]
  var i986 = []
  for(var i = 0; i < i987.length; i += 1) {
    i986.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i987[i + 0]) );
  }
  i978.textureParameters = i986
  var i989 = i979[9]
  var i988 = []
  for(var i = 0; i < i989.length; i += 1) {
    i988.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i989[i + 0]) );
  }
  i978.materialFlags = i988
  return i978
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i992 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i993 = data
  i992.name = i993[0]
  i992.value = i993[1]
  return i992
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i996 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i997 = data
  i996.name = i997[0]
  i996.value = new pc.Color(i997[1], i997[2], i997[3], i997[4])
  return i996
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i1000 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i1001 = data
  i1000.name = i1001[0]
  i1000.value = new pc.Vec4( i1001[1], i1001[2], i1001[3], i1001[4] )
  return i1000
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i1004 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i1005 = data
  i1004.name = i1005[0]
  request.r(i1005[1], i1005[2], 0, i1004, 'value')
  return i1004
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i1008 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i1009 = data
  i1008.name = i1009[0]
  i1008.enabled = !!i1009[1]
  return i1008
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i1010 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i1011 = data
  i1010.name = i1011[0]
  i1010.width = i1011[1]
  i1010.height = i1011[2]
  i1010.mipmapCount = i1011[3]
  i1010.anisoLevel = i1011[4]
  i1010.filterMode = i1011[5]
  i1010.hdr = !!i1011[6]
  i1010.format = i1011[7]
  i1010.wrapMode = i1011[8]
  i1010.alphaIsTransparency = !!i1011[9]
  i1010.alphaSource = i1011[10]
  i1010.graphicsFormat = i1011[11]
  i1010.sRGBTexture = !!i1011[12]
  i1010.desiredColorSpace = i1011[13]
  i1010.wrapU = i1011[14]
  i1010.wrapV = i1011[15]
  return i1010
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SortingGroup"] = function (request, data, root) {
  var i1012 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SortingGroup' )
  var i1013 = data
  i1012.sortingLayerIndex = i1013[0]
  i1012.sortingOrder = i1013[1]
  i1012.sortingLayerName = i1013[2]
  i1012.enabled = !!i1013[3]
  return i1012
}

Deserializers["Sandbox.Ragdoll.Ragdoll"] = function (request, data, root) {
  var i1014 = root || request.c( 'Sandbox.Ragdoll.Ragdoll' )
  var i1015 = data
  request.r(i1015[0], i1015[1], 0, i1014, 'Config')
  return i1014
}

Deserializers["Sandbox.Character.CharacterIdentity"] = function (request, data, root) {
  var i1016 = root || request.c( 'Sandbox.Character.CharacterIdentity' )
  var i1017 = data
  i1016.Faction = i1017[0]
  i1016.VariantId = i1017[1]
  i1016.analyticsId = i1017[2]
  return i1016
}

Deserializers["Sandbox.Character.CharacterHandle"] = function (request, data, root) {
  var i1018 = root || request.c( 'Sandbox.Character.CharacterHandle' )
  var i1019 = data
  return i1018
}

Deserializers["Sandbox.Character.CharacterImpactSensor"] = function (request, data, root) {
  var i1020 = root || request.c( 'Sandbox.Character.CharacterImpactSensor' )
  var i1021 = data
  request.r(i1021[0], i1021[1], 0, i1020, 'config')
  return i1020
}

Deserializers["Sandbox.Combat.CharacterLife"] = function (request, data, root) {
  var i1022 = root || request.c( 'Sandbox.Combat.CharacterLife' )
  var i1023 = data
  return i1022
}

Deserializers["Sandbox.Zombie.HumanInfection"] = function (request, data, root) {
  var i1024 = root || request.c( 'Sandbox.Zombie.HumanInfection' )
  var i1025 = data
  request.r(i1025[0], i1025[1], 0, i1024, 'Roster')
  return i1024
}

Deserializers["_Project.Scripts.Ice.CharacterIce"] = function (request, data, root) {
  var i1026 = root || request.c( '_Project.Scripts.Ice.CharacterIce' )
  var i1027 = data
  return i1026
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i1028 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i1029 = data
  i1028.color = new pc.Color(i1029[0], i1029[1], i1029[2], i1029[3])
  request.r(i1029[4], i1029[5], 0, i1028, 'sprite')
  i1028.flipX = !!i1029[6]
  i1028.flipY = !!i1029[7]
  i1028.drawMode = i1029[8]
  i1028.size = new pc.Vec2( i1029[9], i1029[10] )
  i1028.tileMode = i1029[11]
  i1028.adaptiveModeThreshold = i1029[12]
  i1028.maskInteraction = i1029[13]
  i1028.spriteSortPoint = i1029[14]
  i1028.enabled = !!i1029[15]
  request.r(i1029[16], i1029[17], 0, i1028, 'sharedMaterial')
  var i1031 = i1029[18]
  var i1030 = []
  for(var i = 0; i < i1031.length; i += 2) {
  request.r(i1031[i + 0], i1031[i + 1], 2, i1030, '')
  }
  i1028.sharedMaterials = i1030
  i1028.receiveShadows = !!i1029[19]
  i1028.shadowCastingMode = i1029[20]
  i1028.sortingLayerID = i1029[21]
  i1028.sortingOrder = i1029[22]
  i1028.lightmapIndex = i1029[23]
  i1028.lightmapSceneIndex = i1029[24]
  i1028.lightmapScaleOffset = new pc.Vec4( i1029[25], i1029[26], i1029[27], i1029[28] )
  i1028.lightProbeUsage = i1029[29]
  i1028.reflectionProbeUsage = i1029[30]
  return i1028
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D"] = function (request, data, root) {
  var i1032 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D' )
  var i1033 = data
  i1032.bodyType = i1033[0]
  request.r(i1033[1], i1033[2], 0, i1032, 'material')
  i1032.simulated = !!i1033[3]
  i1032.useAutoMass = !!i1033[4]
  i1032.mass = i1033[5]
  i1032.drag = i1033[6]
  i1032.angularDrag = i1033[7]
  i1032.gravityScale = i1033[8]
  i1032.collisionDetectionMode = i1033[9]
  i1032.sleepMode = i1033[10]
  i1032.constraints = i1033[11]
  return i1032
}

Deserializers["Sandbox.Ragdoll.RagdollPart"] = function (request, data, root) {
  var i1034 = root || request.c( 'Sandbox.Ragdoll.RagdollPart' )
  var i1035 = data
  i1034.Kind = i1035[0]
  request.r(i1035[1], i1035[2], 0, i1034, 'Owner')
  request.r(i1035[3], i1035[4], 0, i1034, 'Rigidbody')
  request.r(i1035[5], i1035[6], 0, i1034, 'HingeJoint')
  i1034.equipmentAnchor = new pc.Vec2( i1035[7], i1035[8] )
  return i1034
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.PolygonCollider2D"] = function (request, data, root) {
  var i1036 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.PolygonCollider2D' )
  var i1037 = data
  i1036.usedByComposite = !!i1037[0]
  i1036.autoTiling = !!i1037[1]
  var i1039 = i1037[2]
  var i1038 = []
  for(var i = 0; i < i1039.length; i += 1) {
  var i1041 = i1039[i + 0]
  var i1040 = []
  for(var i = 0; i < i1041.length; i += 2) {
    i1040.push( new pc.Vec2( i1041[i + 0], i1041[i + 1] ) );
  }
    i1038.push( i1040 );
  }
  i1036.points = i1038
  i1036.enabled = !!i1037[3]
  i1036.isTrigger = !!i1037[4]
  i1036.usedByEffector = !!i1037[5]
  i1036.density = i1037[6]
  i1036.offset = new pc.Vec2( i1037[7], i1037[8] )
  request.r(i1037[9], i1037[10], 0, i1036, 'material')
  return i1036
}

Deserializers["Sandbox.Combat.PartHealth"] = function (request, data, root) {
  var i1048 = root || request.c( 'Sandbox.Combat.PartHealth' )
  var i1049 = data
  i1048.MaxHp = i1049[0]
  i1048.Protection = i1049[1]
  return i1048
}

Deserializers["Sandbox.Zombie.InfectionCounter"] = function (request, data, root) {
  var i1050 = root || request.c( 'Sandbox.Zombie.InfectionCounter' )
  var i1051 = data
  i1050.MaxLife = i1051[0]
  return i1050
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D"] = function (request, data, root) {
  var i1052 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D' )
  var i1053 = data
  i1052.useLimits = !!i1053[0]
  i1052.limits = request.d('UnityEngine.JointAngleLimits2D', i1053[1], i1052.limits)
  i1052.useMotor = !!i1053[2]
  i1052.motor = request.d('UnityEngine.JointMotor2D', i1053[3], i1052.motor)
  i1052.anchor = new pc.Vec2( i1053[4], i1053[5] )
  i1052.connectedAnchor = new pc.Vec2( i1053[6], i1053[7] )
  i1052.autoConfigureConnectedAnchor = !!i1053[8]
  request.r(i1053[9], i1053[10], 0, i1052, 'connectedBody')
  i1052.breakForce = i1053[11]
  i1052.breakTorque = i1053[12]
  i1052.enableCollision = !!i1053[13]
  i1052.enabled = !!i1053[14]
  return i1052
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D"] = function (request, data, root) {
  var i1054 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D' )
  var i1055 = data
  i1054.usedByComposite = !!i1055[0]
  i1054.autoTiling = !!i1055[1]
  i1054.size = new pc.Vec2( i1055[2], i1055[3] )
  i1054.edgeRadius = i1055[4]
  i1054.enabled = !!i1055[5]
  i1054.isTrigger = !!i1055[6]
  i1054.usedByEffector = !!i1055[7]
  i1054.density = i1055[8]
  i1054.offset = new pc.Vec2( i1055[9], i1055[10] )
  request.r(i1055[11], i1055[12], 0, i1054, 'material')
  return i1054
}

Deserializers["Sandbox.Zombie.ZombieChaseAgent"] = function (request, data, root) {
  var i1056 = root || request.c( 'Sandbox.Zombie.ZombieChaseAgent' )
  var i1057 = data
  i1056.TargetLayerMask = UnityEngine.LayerMask.FromIntegerValue( i1057[0] )
  i1056.DetectionRange = i1057[1]
  i1056.AttackHalfPeriod = i1057[2]
  i1056.AttackSwing = i1057[3]
  i1056.HandAimGain = i1057[4]
  i1056.HeadShoveForce = i1057[5]
  i1056.GlideForce = i1057[6]
  i1056.JumpImpulse = i1057[7]
  i1056.JumpCooldown = i1057[8]
  i1056.JumpSurfaceMask = UnityEngine.LayerMask.FromIntegerValue( i1057[9] )
  return i1056
}

Deserializers["Sandbox.Zombie.ZombieInfector"] = function (request, data, root) {
  var i1058 = root || request.c( 'Sandbox.Zombie.ZombieInfector' )
  var i1059 = data
  return i1058
}

Deserializers["Sandbox.Zombie.ZombiePartContact"] = function (request, data, root) {
  var i1060 = root || request.c( 'Sandbox.Zombie.ZombiePartContact' )
  var i1061 = data
  return i1060
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i1062 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i1063 = data
  request.r(i1063[0], i1063[1], 0, i1062, 'animatorController')
  request.r(i1063[2], i1063[3], 0, i1062, 'avatar')
  i1062.updateMode = i1063[4]
  i1062.hasTransformHierarchy = !!i1063[5]
  i1062.applyRootMotion = !!i1063[6]
  var i1065 = i1063[7]
  var i1064 = []
  for(var i = 0; i < i1065.length; i += 2) {
  request.r(i1065[i + 0], i1065[i + 1], 2, i1064, '')
  }
  i1062.humanBones = i1064
  i1062.enabled = !!i1063[8]
  return i1062
}

Deserializers["Sandbox.Monster.MonsterStance"] = function (request, data, root) {
  var i1068 = root || request.c( 'Sandbox.Monster.MonsterStance' )
  var i1069 = data
  request.r(i1069[0], i1069[1], 0, i1068, 'torso')
  request.r(i1069[2], i1069[3], 0, i1068, 'neck')
  var i1071 = i1069[4]
  var i1070 = []
  for(var i = 0; i < i1071.length; i += 2) {
  request.r(i1071[i + 0], i1071[i + 1], 2, i1070, '')
  }
  i1068.feet = i1070
  request.r(i1069[5], i1069[6], 0, i1068, 'animator')
  i1068.groundMask = UnityEngine.LayerMask.FromIntegerValue( i1069[7] )
  i1068.distance = i1069[8]
  i1068.height = i1069[9]
  i1068.nearFootGrounded = !!i1069[10]
  i1068.farFootGrounded = !!i1069[11]
  i1068.follow = request.d('Sandbox.Monster.MonsterFollowSettings', i1069[12], i1068.follow)
  i1068.muscleSettings = request.d('Sandbox.Monster.MonsterMuscleSettings', i1069[13], i1068.muscleSettings)
  i1068.footSettings = request.d('Sandbox.Monster.MonsterFootSettings', i1069[14], i1068.footSettings)
  i1068.pelvisSettings = request.d('Sandbox.Monster.MonsterPelvisSettings', i1069[15], i1068.pelvisSettings)
  i1068.ragdollSettings = request.d('Sandbox.Monster.MonsterRagdollSettings', i1069[16], i1068.ragdollSettings)
  i1068.getUpSettings = request.d('Sandbox.Monster.MonsterGetUpSettings', i1069[17], i1068.getUpSettings)
  i1068.attackSettings = request.d('Sandbox.Monster.MonsterAttackSettings', i1069[18], i1068.attackSettings)
  return i1068
}

Deserializers["Sandbox.Monster.MonsterFollowSettings"] = function (request, data, root) {
  var i1074 = root || request.c( 'Sandbox.Monster.MonsterFollowSettings' )
  var i1075 = data
  i1074.followStrength = i1075[0]
  i1074.pinStiffness = i1075[1]
  i1074.pinDamping = i1075[2]
  i1074.maxPinAccel = i1075[3]
  i1074.standPinScale = i1075[4]
  i1074.alignStiffness = i1075[5]
  i1074.alignDamping = i1075[6]
  i1074.maxAlignAccel = i1075[7]
  return i1074
}

Deserializers["Sandbox.Monster.MonsterMuscleSettings"] = function (request, data, root) {
  var i1076 = root || request.c( 'Sandbox.Monster.MonsterMuscleSettings' )
  var i1077 = data
  i1076.boneKp = i1077[0]
  i1076.boneMaxTorque = i1077[1]
  i1076.boneFeedforward = i1077[2]
  return i1076
}

Deserializers["Sandbox.Monster.MonsterFootSettings"] = function (request, data, root) {
  var i1078 = root || request.c( 'Sandbox.Monster.MonsterFootSettings' )
  var i1079 = data
  i1078.footGroundBlend = i1079[0]
  i1078.groundedFriction = i1079[1]
  i1078.groundReach = !!i1079[2]
  i1078.groundReachUp = i1079[3]
  i1078.groundReachDown = i1079[4]
  i1078.groundReachRampIn = i1079[5]
  i1078.groundReachRampOut = i1079[6]
  i1078.groundReachWeight = i1079[7]
  return i1078
}

Deserializers["Sandbox.Monster.MonsterPelvisSettings"] = function (request, data, root) {
  var i1080 = root || request.c( 'Sandbox.Monster.MonsterPelvisSettings' )
  var i1081 = data
  i1080.trackBlendSeconds = i1081[0]
  i1080.liftReleaseFactor = i1081[1]
  i1080.facing = i1081[2]
  return i1080
}

Deserializers["Sandbox.Monster.MonsterRagdollSettings"] = function (request, data, root) {
  var i1082 = root || request.c( 'Sandbox.Monster.MonsterRagdollSettings' )
  var i1083 = data
  i1082.maxPinDrift = i1083[0]
  i1082.maxPinTilt = i1083[1]
  i1082.pinDriftSeconds = i1083[2]
  i1082.settleSpeed = i1083[3]
  i1082.settleSeconds = i1083[4]
  return i1082
}

Deserializers["Sandbox.Monster.MonsterGetUpSettings"] = function (request, data, root) {
  var i1084 = root || request.c( 'Sandbox.Monster.MonsterGetUpSettings' )
  var i1085 = data
  i1084.getUpAfterFall = !!i1085[0]
  i1084.fallenTiltAngle = i1085[1]
  i1084.fallenSettleSeconds = i1085[2]
  i1084.getUpBlendSeconds = i1085[3]
  i1084.getUpTorqueScale = i1085[4]
  return i1084
}

Deserializers["Sandbox.Monster.MonsterAttackSettings"] = function (request, data, root) {
  var i1086 = root || request.c( 'Sandbox.Monster.MonsterAttackSettings' )
  var i1087 = data
  i1086.attackRange = i1087[0]
  i1086.damage = i1087[1]
  i1086.windupSeconds = i1087[2]
  i1086.strikeSeconds = i1087[3]
  i1086.holdSeconds = i1087[4]
  i1086.cooldownSeconds = i1087[5]
  i1086.raiseHeight = i1087[6]
  i1086.strikeDepth = i1087[7]
  i1086.unaimedPoint = new pc.Vec2( i1087[8], i1087[9] )
  i1086.torsoLean = new pc.Vec2( i1087[10], i1087[11] )
  i1086.headGaze = i1087[12]
  i1086.guardPose = new pc.Vec2( i1087[13], i1087[14] )
  i1086.recoverySeconds = i1087[15]
  i1086.recoveryElbowFold = i1087[16]
  i1086.windupTorqueScale = i1087[17]
  i1086.strikeTorqueScale = i1087[18]
  i1086.strikeShoulderTorqueScale = i1087[19]
  i1086.hitImpulse = i1087[20]
  i1086.victimMask = UnityEngine.LayerMask.FromIntegerValue( i1087[21] )
  i1086.fightsOneArmed = !!i1087[22]
  i1086.isTwoHanded = !!i1087[23]
  i1086.secondFistOffset = new pc.Vec2( i1087[24], i1087[25] )
  i1086.overheadPoint = new pc.Vec2( i1087[26], i1087[27] )
  i1086.isUppercut = !!i1087[28]
  i1086.squatDepth = i1087[29]
  i1086.uppercutLow = new pc.Vec2( i1087[30], i1087[31] )
  i1086.uppercutHigh = new pc.Vec2( i1087[32], i1087[33] )
  i1086.isSweep = !!i1087[34]
  i1086.sweepAngles = new pc.Vec2( i1087[35], i1087[36] )
  i1086.sweepClearance = i1087[37]
  i1086.sweepStretch = i1087[38]
  i1086.launchAngle = i1087[39]
  i1086.knockDownSeconds = i1087[40]
  i1086.wallProbeDistance = i1087[41]
  i1086.wallMask = UnityEngine.LayerMask.FromIntegerValue( i1087[42] )
  i1086.isGroundPound = !!i1087[43]
  i1086.poundAhead = new pc.Vec2( i1087[44], i1087[45] )
  i1086.poundArmDrive = i1087[46]
  i1086.poundWindupArmDrive = i1087[47]
  i1086.poundClearance = i1087[48]
  i1086.shockwaveRadius = i1087[49]
  i1086.shockwaveSpeed = i1087[50]
  i1086.shockwaveTipSpin = i1087[51]
  i1086.shockwaveDamage = i1087[52]
  return i1086
}

Deserializers["Sandbox.Monster.MonsterBrain"] = function (request, data, root) {
  var i1088 = root || request.c( 'Sandbox.Monster.MonsterBrain' )
  var i1089 = data
  i1088.targetLayers = UnityEngine.LayerMask.FromIntegerValue( i1089[0] )
  i1088.detectionRange = i1089[1]
  i1088.extraTargetLayers = UnityEngine.LayerMask.FromIntegerValue( i1089[2] )
  i1088.reach = i1089[3]
  i1088.minReach = i1089[4]
  i1088.turnSlack = i1089[5]
  i1088.turnCooldown = i1089[6]
  i1088.activeOnSpawn = !!i1089[7]
  return i1088
}

Deserializers["Sandbox.Monster.MonsterHealth"] = function (request, data, root) {
  var i1090 = root || request.c( 'Sandbox.Monster.MonsterHealth' )
  var i1091 = data
  return i1090
}

Deserializers["Sandbox.Monster.MonsterFistSprites"] = function (request, data, root) {
  var i1092 = root || request.c( 'Sandbox.Monster.MonsterFistSprites' )
  var i1093 = data
  var i1095 = i1093[0]
  var i1094 = []
  for(var i = 0; i < i1095.length; i += 2) {
  request.r(i1095[i + 0], i1095[i + 1], 2, i1094, '')
  }
  i1092.forearms = i1094
  var i1097 = i1093[1]
  var i1096 = []
  for(var i = 0; i < i1097.length; i += 2) {
  request.r(i1097[i + 0], i1097[i + 1], 2, i1096, '')
  }
  i1092.fists = i1096
  return i1092
}

Deserializers["Sandbox.Monster.MonsterSounds"] = function (request, data, root) {
  var i1100 = root || request.c( 'Sandbox.Monster.MonsterSounds' )
  var i1101 = data
  request.r(i1101[0], i1101[1], 0, i1100, 'attackStart')
  i1100.attackStartVolume = i1101[2]
  request.r(i1101[3], i1101[4], 0, i1100, 'swing')
  i1100.swingVolume = i1101[5]
  request.r(i1101[6], i1101[7], 0, i1100, 'attackHit')
  i1100.attackHitVolume = i1101[8]
  request.r(i1101[9], i1101[10], 0, i1100, 'stomp')
  request.r(i1101[11], i1101[12], 0, i1100, 'kick')
  request.r(i1101[13], i1101[14], 0, i1100, 'tailWhip')
  i1100.blowVolume = i1101[15]
  return i1100
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider2D"] = function (request, data, root) {
  var i1102 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider2D' )
  var i1103 = data
  i1102.size = new pc.Vec2( i1103[0], i1103[1] )
  i1102.direction = i1103[2]
  i1102.enabled = !!i1103[3]
  i1102.isTrigger = !!i1103[4]
  i1102.usedByEffector = !!i1103[5]
  i1102.density = i1103[6]
  i1102.offset = new pc.Vec2( i1103[7], i1103[8] )
  request.r(i1103[9], i1103[10], 0, i1102, 'material')
  return i1102
}

Deserializers["Sandbox.Monster.MonsterPart"] = function (request, data, root) {
  var i1104 = root || request.c( 'Sandbox.Monster.MonsterPart' )
  var i1105 = data
  i1104.restRotation = i1105[0]
  i1104.isHead = !!i1105[1]
  i1104.isLoose = !!i1105[2]
  request.r(i1105[3], i1105[4], 0, i1104, 'lead')
  i1104.isVital = !!i1105[5]
  i1104.isOutOfReach = !!i1105[6]
  return i1104
}

Deserializers["Sandbox.Monster.MonsterPartHealth"] = function (request, data, root) {
  var i1106 = root || request.c( 'Sandbox.Monster.MonsterPartHealth' )
  var i1107 = data
  i1106.maxHealth = i1107[0]
  return i1106
}

Deserializers["Sandbox.Monster.MonsterSweepEffects"] = function (request, data, root) {
  var i1108 = root || request.c( 'Sandbox.Monster.MonsterSweepEffects' )
  var i1109 = data
  request.r(i1109[0], i1109[1], 0, i1108, 'stance')
  var i1111 = i1109[2]
  var i1110 = []
  for(var i = 0; i < i1111.length; i += 2) {
  request.r(i1111[i + 0], i1111[i + 1], 2, i1110, '')
  }
  i1108.smears = i1110
  var i1113 = i1109[3]
  var i1112 = []
  for(var i = 0; i < i1113.length; i += 2) {
  request.r(i1113[i + 0], i1113[i + 1], 2, i1112, '')
  }
  i1108.smearBodies = i1112
  i1108.smearSpeed = i1109[4]
  request.r(i1109[5], i1109[6], 0, i1108, 'dust')
  request.r(i1109[7], i1109[8], 0, i1108, 'flash')
  request.r(i1109[9], i1109[10], 0, i1108, 'sparks')
  request.r(i1109[11], i1109[12], 0, i1108, 'streaks')
  return i1108
}

Deserializers["Sandbox.Monster.MonsterArmStretch"] = function (request, data, root) {
  var i1116 = root || request.c( 'Sandbox.Monster.MonsterArmStretch' )
  var i1117 = data
  var i1119 = i1117[0]
  var i1118 = []
  for(var i = 0; i < i1119.length; i += 2) {
  request.r(i1119[i + 0], i1119[i + 1], 2, i1118, '')
  }
  i1116.sliding = i1118
  var i1121 = i1117[1]
  var i1120 = []
  for(var i = 0; i < i1121.length; i += 2) {
  request.r(i1121[i + 0], i1121[i + 1], 2, i1120, '')
  }
  i1116.fillers = i1120
  request.r(i1117[2], i1117[3], 0, i1116, 'reach')
  i1116.gapTop = i1117[4]
  return i1116
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.TrailRenderer"] = function (request, data, root) {
  var i1122 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.TrailRenderer' )
  var i1123 = data
  var i1125 = i1123[0]
  var i1124 = []
  for(var i = 0; i < i1125.length; i += 3) {
    i1124.push( new pc.Vec3( i1125[i + 0], i1125[i + 1], i1125[i + 2] ) );
  }
  i1122.positions = i1124
  i1122.positionCount = i1123[1]
  i1122.time = i1123[2]
  i1122.startWidth = i1123[3]
  i1122.endWidth = i1123[4]
  i1122.widthMultiplier = i1123[5]
  i1122.autodestruct = !!i1123[6]
  i1122.emitting = !!i1123[7]
  i1122.numCornerVertices = i1123[8]
  i1122.numCapVertices = i1123[9]
  i1122.minVertexDistance = i1123[10]
  i1122.colorGradient = i1123[11] ? new pc.ColorGradient(i1123[11][0], i1123[11][1], i1123[11][2]) : null
  i1122.startColor = new pc.Color(i1123[12], i1123[13], i1123[14], i1123[15])
  i1122.endColor = new pc.Color(i1123[16], i1123[17], i1123[18], i1123[19])
  i1122.generateLightingData = !!i1123[20]
  i1122.textureMode = i1123[21]
  i1122.alignment = i1123[22]
  i1122.widthCurve = new pc.AnimationCurve( { keys_flow: i1123[23] } )
  i1122.enabled = !!i1123[24]
  request.r(i1123[25], i1123[26], 0, i1122, 'sharedMaterial')
  var i1127 = i1123[27]
  var i1126 = []
  for(var i = 0; i < i1127.length; i += 2) {
  request.r(i1127[i + 0], i1127[i + 1], 2, i1126, '')
  }
  i1122.sharedMaterials = i1126
  i1122.receiveShadows = !!i1123[28]
  i1122.shadowCastingMode = i1123[29]
  i1122.sortingLayerID = i1123[30]
  i1122.sortingOrder = i1123[31]
  i1122.lightmapIndex = i1123[32]
  i1122.lightmapSceneIndex = i1123[33]
  i1122.lightmapScaleOffset = new pc.Vec4( i1123[34], i1123[35], i1123[36], i1123[37] )
  i1122.lightProbeUsage = i1123[38]
  i1122.reflectionProbeUsage = i1123[39]
  return i1122
}

Deserializers["Sandbox.Monster.MonsterPoundEffects"] = function (request, data, root) {
  var i1130 = root || request.c( 'Sandbox.Monster.MonsterPoundEffects' )
  var i1131 = data
  request.r(i1131[0], i1131[1], 0, i1130, 'stance')
  var i1133 = i1131[2]
  var i1132 = []
  for(var i = 0; i < i1133.length; i += 2) {
  request.r(i1133[i + 0], i1133[i + 1], 2, i1132, '')
  }
  i1130.smears = i1132
  var i1135 = i1131[3]
  var i1134 = []
  for(var i = 0; i < i1135.length; i += 2) {
  request.r(i1135[i + 0], i1135[i + 1], 2, i1134, '')
  }
  i1130.smearBodies = i1134
  i1130.smearSpeed = i1131[4]
  request.r(i1131[5], i1131[6], 0, i1130, 'flash')
  request.r(i1131[7], i1131[8], 0, i1130, 'rings')
  request.r(i1131[9], i1131[10], 0, i1130, 'dust')
  request.r(i1131[11], i1131[12], 0, i1130, 'sparks')
  request.r(i1131[13], i1131[14], 0, i1130, 'debris')
  request.r(i1131[15], i1131[16], 0, i1130, 'cracks')
  i1130.shakes = new pc.Vec2( i1131[17], i1131[18] )
  return i1130
}

Deserializers["Sandbox.Monster.CatnapStance"] = function (request, data, root) {
  var i1136 = root || request.c( 'Sandbox.Monster.CatnapStance' )
  var i1137 = data
  request.r(i1137[0], i1137[1], 0, i1136, 'hindquarters')
  request.r(i1137[2], i1137[3], 0, i1136, 'chest')
  request.r(i1137[4], i1137[5], 0, i1136, 'head')
  var i1139 = i1137[6]
  var i1138 = []
  for(var i = 0; i < i1139.length; i += 1) {
    i1138.push( request.d('Sandbox.Monster.CatnapLeg', i1139[i + 0]) );
  }
  i1136.legs = i1138
  i1136.groundMask = UnityEngine.LayerMask.FromIntegerValue( i1137[7] )
  i1136.bodySettings = request.d('Sandbox.Monster.CatnapBodySettings', i1137[8], i1136.bodySettings)
  i1136.gaitSettings = request.d('Sandbox.Monster.CatnapGaitSettings', i1137[9], i1136.gaitSettings)
  i1136.attackSettings = request.d('Sandbox.Monster.CatnapAttackSettings', i1137[10], i1136.attackSettings)
  i1136.recoverySettings = request.d('Sandbox.Monster.PrototypeRecoverySettings', i1137[11], i1136.recoverySettings)
  return i1136
}

Deserializers["Sandbox.Monster.CatnapLeg"] = function (request, data, root) {
  var i1142 = root || request.c( 'Sandbox.Monster.CatnapLeg' )
  var i1143 = data
  request.r(i1143[0], i1143[1], 0, i1142, 'upper')
  request.r(i1143[2], i1143[3], 0, i1142, 'lower')
  request.r(i1143[4], i1143[5], 0, i1142, 'paw')
  i1142.isFront = !!i1143[6]
  i1142.phase = i1143[7]
  return i1142
}

Deserializers["Sandbox.Monster.CatnapBodySettings"] = function (request, data, root) {
  var i1144 = root || request.c( 'Sandbox.Monster.CatnapBodySettings' )
  var i1145 = data
  i1144.walkSpeed = i1145[0]
  i1144.chaseSpeed = i1145[1]
  i1144.chaseDistance = i1145[2]
  i1144.limpSpeedShare = i1145[3]
  i1144.inputRate = i1145[4]
  i1144.rideDrop = i1145[5]
  i1144.standRiseRate = i1145[6]
  i1144.chestDip = i1145[7]
  i1144.suspensionStiffness = i1145[8]
  i1144.suspensionDamping = i1145[9]
  i1144.suspensionIntegral = i1145[10]
  i1144.maxSuspensionIntegral = i1145[11]
  i1144.maxSuspensionAccel = i1145[12]
  i1144.tractionGain = i1145[13]
  i1144.maxTraction = i1145[14]
  i1144.standGain = i1145[15]
  i1144.standRecapture = i1145[16]
  i1144.yieldSpeed = i1145[17]
  i1144.yieldFadeEnd = i1145[18]
  i1144.probeRangeFactor = i1145[19]
  i1144.postureGain = i1145[20]
  i1144.postureMaxSpeed = i1145[21]
  i1144.waistTorquePerKilogram = i1145[22]
  i1144.neckTorquePerKilogram = i1145[23]
  i1144.spineSway = i1145[24]
  i1144.headStabilization = i1145[25]
  i1144.heldSwingDamping = i1145[26]
  i1144.supportSlack = i1145[27]
  i1144.supportLead = i1145[28]
  i1144.rightingStiffness = i1145[29]
  i1144.rightingDamping = i1145[30]
  i1144.maxRightingAccel = i1145[31]
  i1144.rollClearance = i1145[32]
  return i1144
}

Deserializers["Sandbox.Monster.CatnapGaitSettings"] = function (request, data, root) {
  var i1146 = root || request.c( 'Sandbox.Monster.CatnapGaitSettings' )
  var i1147 = data
  i1146.walkDuty = i1147[0]
  i1146.chaseDuty = i1147[1]
  i1146.stride = i1147[2]
  i1146.chaseStride = i1147[3]
  i1146.minCadence = i1147[4]
  i1146.maxCadence = i1147[5]
  i1146.liftHeight = i1147[6]
  i1146.swingFold = i1147[7]
  i1146.restSlack = i1147[8]
  i1146.overreach = i1147[9]
  i1146.maxStepHeight = i1147[10]
  i1146.legGain = i1147[11]
  i1146.legMaxSpeed = i1147[12]
  i1146.legAcceleration = i1147[13]
  return i1146
}

Deserializers["Sandbox.Monster.CatnapAttackSettings"] = function (request, data, root) {
  var i1148 = root || request.c( 'Sandbox.Monster.CatnapAttackSettings' )
  var i1149 = data
  i1148.stompRange = i1149[0]
  i1148.rearSeconds = i1149[1]
  i1148.rearTopSeconds = i1149[2]
  i1148.slamSeconds = i1149[3]
  i1148.stompRecoverSeconds = i1149[4]
  i1148.rearPitch = i1149[5]
  i1148.slamPitch = i1149[6]
  i1148.lunge = i1149[7]
  i1148.slamReach = new pc.Vec2( i1149[8], i1149[9] )
  i1148.foreTuck = new pc.Vec2( i1149[10], i1149[11] )
  i1148.tuckPawAngle = i1149[12]
  i1148.rearDrops = new pc.Vec2( i1149[13], i1149[14] )
  i1148.stompDamage = i1149[15]
  i1148.stompHitLinger = i1149[16]
  i1148.shockwaveRadius = i1149[17]
  i1148.shockwaveSpeed = i1149[18]
  i1148.knockTipSpin = i1149[19]
  i1148.maxRearSpin = i1149[20]
  i1148.kickRange = i1149[21]
  i1148.chamberSeconds = i1149[22]
  i1148.chamberHoldSeconds = i1149[23]
  i1148.kickSeconds = i1149[24]
  i1148.kickFollowSeconds = i1149[25]
  i1148.kickRecoverSeconds = i1149[26]
  i1148.chamberOffset = new pc.Vec2( i1149[27], i1149[28] )
  i1148.kickCrouch = i1149[29]
  i1148.kickAimRise = i1149[30]
  i1148.kickPawAngles = new pc.Vec2( i1149[31], i1149[32] )
  i1148.kickDamage = i1149[33]
  i1148.kickHitLinger = i1149[34]
  i1148.kickLaunchSpeed = i1149[35]
  i1148.kickLaunchAngle = i1149[36]
  i1148.whipRange = i1149[37]
  i1148.whipWindupSeconds = i1149[38]
  i1148.whipTopSeconds = i1149[39]
  i1148.whipStrikeSeconds = i1149[40]
  i1148.whipImpactSeconds = i1149[41]
  i1148.whipRecoverSeconds = i1149[42]
  i1148.whipDrops = new pc.Vec2( i1149[43], i1149[44] )
  i1148.whipWindupArc = new pc.Vec2( i1149[45], i1149[46] )
  i1148.whipMaxMiss = i1149[47]
  i1148.spadeRadius = i1149[48]
  i1148.whipDamage = i1149[49]
  i1148.whipLaunchSpeed = i1149[50]
  i1148.whipLaunchAngle = i1149[51]
  i1148.cooldownSeconds = i1149[52]
  i1148.knockDownSeconds = i1149[53]
  i1148.attackLegBoost = i1149[54]
  i1148.victimMask = UnityEngine.LayerMask.FromIntegerValue( i1149[55] )
  return i1148
}

Deserializers["Sandbox.Monster.PrototypeRecoverySettings"] = function (request, data, root) {
  var i1150 = root || request.c( 'Sandbox.Monster.PrototypeRecoverySettings' )
  var i1151 = data
  i1150.knockdownSeconds = i1151[0]
  i1150.restSpeed = i1151[1]
  i1150.restSpin = i1151[2]
  i1150.rollOverDelay = i1151[3]
  i1150.rollSpin = i1151[4]
  i1150.rollHop = i1151[5]
  i1150.assistStiffness = i1151[6]
  i1150.assistDamping = i1151[7]
  i1150.maxAssistAccel = i1151[8]
  i1150.overturnedAngle = i1151[9]
  return i1150
}

Deserializers["Sandbox.Monster.CatnapTail"] = function (request, data, root) {
  var i1152 = root || request.c( 'Sandbox.Monster.CatnapTail' )
  var i1153 = data
  var i1155 = i1153[0]
  var i1154 = []
  for(var i = 0; i < i1155.length; i += 2) {
  request.r(i1155[i + 0], i1155[i + 1], 2, i1154, '')
  }
  i1152.segments = i1154
  request.r(i1153[1], i1153[2], 0, i1152, 'hindquarters')
  request.r(i1153[3], i1153[4], 0, i1152, 'stance')
  i1152.tipLocal = new pc.Vec2( i1153[5], i1153[6] )
  i1152.rootSway = i1153[7]
  i1152.jointSway = i1153[8]
  i1152.swayHertz = i1153[9]
  i1152.waveLag = i1153[10]
  i1152.trail = i1153[11]
  i1152.maxTrail = i1153[12]
  i1152.rootDelay = i1153[13]
  i1152.tipDelay = i1153[14]
  return i1152
}

Deserializers["Sandbox.Monster.CatnapTailStrip"] = function (request, data, root) {
  var i1156 = root || request.c( 'Sandbox.Monster.CatnapTailStrip' )
  var i1157 = data
  request.r(i1157[0], i1157[1], 0, i1156, 'body')
  var i1159 = i1157[2]
  var i1158 = []
  for(var i = 0; i < i1159.length; i += 2) {
  request.r(i1159[i + 0], i1159[i + 1], 2, i1158, '')
  }
  i1156.bones = i1158
  request.r(i1157[3], i1157[4], 0, i1156, 'strip')
  request.r(i1157[5], i1157[6], 0, i1156, 'cap')
  request.r(i1157[7], i1157[8], 0, i1156, 'spade')
  var i1161 = i1157[9]
  var i1160 = []
  for(var i = 0; i < i1161.length; i += 1) {
    i1160.push( request.d('Sandbox.Monster.CatnapTailStrip+Point', i1161[i + 0]) );
  }
  i1156.stripPoints = i1160
  var i1163 = i1157[10]
  var i1162 = []
  for(var i = 0; i < i1163.length; i += 1) {
    i1162.push( request.d('Sandbox.Monster.CatnapTailStrip+Point', i1163[i + 0]) );
  }
  i1156.capPoints = i1162
  return i1156
}

Deserializers["Sandbox.Monster.CatnapTailStrip+Point"] = function (request, data, root) {
  var i1166 = root || request.c( 'Sandbox.Monster.CatnapTailStrip+Point' )
  var i1167 = data
  i1166.parent = i1167[0]
  i1166.child = i1167[1]
  i1166.parentLocal = new pc.Vec2( i1167[2], i1167[3] )
  i1166.childLocal = new pc.Vec2( i1167[4], i1167[5] )
  i1166.blend = i1167[6]
  i1166.halfWidth = i1167[7]
  i1166.along = i1167[8]
  return i1166
}

Deserializers["Sandbox.Monster.CatnapAttackEffects"] = function (request, data, root) {
  var i1168 = root || request.c( 'Sandbox.Monster.CatnapAttackEffects' )
  var i1169 = data
  request.r(i1169[0], i1169[1], 0, i1168, 'stance')
  var i1171 = i1169[2]
  var i1170 = []
  for(var i = 0; i < i1171.length; i += 2) {
  request.r(i1171[i + 0], i1171[i + 1], 2, i1170, '')
  }
  i1168.streaks = i1170
  var i1173 = i1169[3]
  var i1172 = []
  for(var i = 0; i < i1173.length; i += 2) {
  request.r(i1173[i + 0], i1173[i + 1], 2, i1172, '')
  }
  i1168.streakBodies = i1172
  i1168.streakSpeed = i1169[4]
  request.r(i1169[5], i1169[6], 0, i1168, 'rings')
  request.r(i1169[7], i1169[8], 0, i1168, 'dust')
  request.r(i1169[9], i1169[10], 0, i1168, 'flash')
  request.r(i1169[11], i1169[12], 0, i1168, 'sparks')
  i1168.shakes = new pc.Vec3( i1169[13], i1169[14], i1169[15] )
  return i1168
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CircleCollider2D"] = function (request, data, root) {
  var i1174 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CircleCollider2D' )
  var i1175 = data
  i1174.radius = i1175[0]
  i1174.enabled = !!i1175[1]
  i1174.isTrigger = !!i1175[2]
  i1174.usedByEffector = !!i1175[3]
  i1174.density = i1175[4]
  i1174.offset = new pc.Vec2( i1175[5], i1175[6] )
  request.r(i1175[7], i1175[8], 0, i1174, 'material')
  return i1174
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshFilter"] = function (request, data, root) {
  var i1176 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshFilter' )
  var i1177 = data
  request.r(i1177[0], i1177[1], 0, i1176, 'sharedMesh')
  return i1176
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshRenderer"] = function (request, data, root) {
  var i1178 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshRenderer' )
  var i1179 = data
  request.r(i1179[0], i1179[1], 0, i1178, 'additionalVertexStreams')
  i1178.enabled = !!i1179[2]
  request.r(i1179[3], i1179[4], 0, i1178, 'sharedMaterial')
  var i1181 = i1179[5]
  var i1180 = []
  for(var i = 0; i < i1181.length; i += 2) {
  request.r(i1181[i + 0], i1181[i + 1], 2, i1180, '')
  }
  i1178.sharedMaterials = i1180
  i1178.receiveShadows = !!i1179[6]
  i1178.shadowCastingMode = i1179[7]
  i1178.sortingLayerID = i1179[8]
  i1178.sortingOrder = i1179[9]
  i1178.lightmapIndex = i1179[10]
  i1178.lightmapSceneIndex = i1179[11]
  i1178.lightmapScaleOffset = new pc.Vec4( i1179[12], i1179[13], i1179[14], i1179[15] )
  i1178.lightProbeUsage = i1179[16]
  i1178.reflectionProbeUsage = i1179[17]
  return i1178
}

Deserializers["_Project.Scripts.Weapon.RangedWeapon"] = function (request, data, root) {
  var i1182 = root || request.c( '_Project.Scripts.Weapon.RangedWeapon' )
  var i1183 = data
  request.r(i1183[0], i1183[1], 0, i1182, 'bulletPrefab')
  request.r(i1183[2], i1183[3], 0, i1182, 'payload')
  request.r(i1183[4], i1183[5], 0, i1182, 'muzzle')
  i1182.pelletsMin = i1183[6]
  i1182.pelletsMax = i1183[7]
  i1182.spreadDegrees = i1183[8]
  i1182.manualCooldownMin = i1183[9]
  i1182.manualCooldownMax = i1183[10]
  i1182.autoCooldownMin = i1183[11]
  i1182.autoCooldownMax = i1183[12]
  i1182.manualRecoilTorque = i1183[13]
  i1182.autoHandRecoilImpulse = i1183[14]
  request.r(i1183[15], i1183[16], 0, i1182, 'muzzleEffect')
  var i1185 = i1183[17]
  var i1184 = []
  for(var i = 0; i < i1185.length; i += 2) {
  request.r(i1185[i + 0], i1185[i + 1], 2, i1184, '')
  }
  i1182.fireClips = i1184
  i1182.fireVolume = i1183[18]
  i1182.damage = i1183[19]
  request.r(i1183[20], i1183[21], 0, i1182, 'handHeldAnchor')
  i1182.aimRange = i1183[22]
  i1182.analyticsId = i1183[23]
  var i1187 = i1183[24]
  var i1186 = []
  for(var i = 0; i < i1187.length; i += 2) {
  request.r(i1187[i + 0], i1187[i + 1], 2, i1186, '')
  }
  i1182.equipClips = i1186
  i1182.equipVolume = i1183[25]
  return i1182
}

Deserializers["_Project.Scripts.Weapon.MuzzleEffect"] = function (request, data, root) {
  var i1190 = root || request.c( '_Project.Scripts.Weapon.MuzzleEffect' )
  var i1191 = data
  request.r(i1191[0], i1191[1], 0, i1190, 'particles')
  return i1190
}

Deserializers["_Project.Scripts.Weapon.BulletBody"] = function (request, data, root) {
  var i1192 = root || request.c( '_Project.Scripts.Weapon.BulletBody' )
  var i1193 = data
  i1192.speed = i1193[0]
  i1192.lifetimeSeconds = i1193[1]
  i1192.tipOffset = i1193[2]
  request.r(i1193[3], i1193[4], 0, i1192, 'body')
  request.r(i1193[5], i1193[6], 0, i1192, 'bulletCollider')
  request.r(i1193[7], i1193[8], 0, i1192, 'bulletRenderer')
  request.r(i1193[9], i1193[10], 0, i1192, 'hitBehaviour')
  return i1192
}

Deserializers["_Project.Scripts.Weapon.MeleeWeapon"] = function (request, data, root) {
  var i1194 = root || request.c( '_Project.Scripts.Weapon.MeleeWeapon' )
  var i1195 = data
  i1194.attackRange = i1195[0]
  i1194.looseHitSpeed = i1195[1]
  i1194.heldHitAngularSpeed = i1195[2]
  i1194.looseHitImpulse = i1195[3]
  i1194.heldHitImpulse = i1195[4]
  var i1197 = i1195[5]
  var i1196 = []
  for(var i = 0; i < i1197.length; i += 2) {
  request.r(i1197[i + 0], i1197[i + 1], 2, i1196, '')
  }
  i1194.hitClips = i1196
  i1194.hitVolume = i1195[6]
  i1194.damage = i1195[7]
  request.r(i1195[8], i1195[9], 0, i1194, 'handHeldAnchor')
  i1194.aimRange = i1195[10]
  i1194.analyticsId = i1195[11]
  var i1199 = i1195[12]
  var i1198 = []
  for(var i = 0; i < i1199.length; i += 2) {
  request.r(i1199[i + 0], i1199[i + 1], 2, i1198, '')
  }
  i1194.equipClips = i1198
  i1194.equipVolume = i1195[13]
  return i1194
}

Deserializers["_Project.Scripts.Ice.IceBulletHit"] = function (request, data, root) {
  var i1200 = root || request.c( '_Project.Scripts.Ice.IceBulletHit' )
  var i1201 = data
  i1200.freezeSeconds = i1201[0]
  return i1200
}

Deserializers["_Project.Scripts.Ricochet.RicochetPayload"] = function (request, data, root) {
  var i1202 = root || request.c( '_Project.Scripts.Ricochet.RicochetPayload' )
  var i1203 = data
  request.r(i1203[0], i1203[1], 0, i1202, 'roundPrefab')
  i1202.speed = i1203[2]
  i1202.lifetimeSeconds = i1203[3]
  i1202.bounceOffsetMinDegrees = i1203[4]
  i1202.bounceOffsetMaxDegrees = i1203[5]
  return i1202
}

Deserializers["_Project.Scripts.Ricochet.RicochetRound"] = function (request, data, root) {
  var i1204 = root || request.c( '_Project.Scripts.Ricochet.RicochetRound' )
  var i1205 = data
  i1204.radius = i1205[0]
  var i1207 = i1205[1]
  var i1206 = []
  for(var i = 0; i < i1207.length; i += 2) {
  request.r(i1207[i + 0], i1207[i + 1], 2, i1206, '')
  }
  i1204.trails = i1206
  return i1204
}

Deserializers["_Project.Scripts.Bomb.BombBody"] = function (request, data, root) {
  var i1208 = root || request.c( '_Project.Scripts.Bomb.BombBody' )
  var i1209 = data
  i1208.motionKind = i1209[0]
  i1208.launchDelaySeconds = i1209[1]
  i1208.launchSpeed = i1209[2]
  i1208.launchDirection = new pc.Vec2( i1209[3], i1209[4] )
  i1208.arcMinAngleDegrees = i1209[5]
  i1208.arcMaxAngleDegrees = i1209[6]
  i1208.arcSpeedJitter = i1209[7]
  i1208.arcCurveAcceleration = i1209[8]
  i1208.spawnSpinDegrees = i1209[9]
  i1208.graphicForwardOffsetDegrees = i1209[10]
  i1208.detonationMode = i1209[11]
  i1208.triggers = i1209[12]
  i1208.canExplode = !!i1209[13]
  i1208.impactSurfaces = UnityEngine.LayerMask.FromIntegerValue( i1209[14] )
  i1208.armingSurfaces = UnityEngine.LayerMask.FromIntegerValue( i1209[15] )
  i1208.impactImpulse = i1209[16]
  i1208.detonateWhileHeld = !!i1209[17]
  i1208.selfDetonateSeconds = i1209[18]
  i1208.maximumFuseSeconds = i1209[19]
  i1208.maxHp = i1209[20]
  i1208.acceptsProjectileDamage = !!i1209[21]
  i1208.acceptsExplosionDamage = !!i1209[22]
  i1208.vanishesWhenChained = !!i1209[23]
  i1208.acceptsMeleeDamage = !!i1209[24]
  i1208.acceptsAtomicDamage = !!i1209[25]
  i1208.collidesWithRicochet = !!i1209[26]
  i1208.isAtomic = !!i1209[27]
  i1208.fuseSeconds = i1209[28]
  i1208.blastRadius = i1209[29]
  i1208.actorBlastRadius = i1209[30]
  i1208.damage = i1209[31]
  i1208.damageArea = new pc.Vec2( i1209[32], i1209[33] )
  i1208.damagesTiles = !!i1209[34]
  i1208.damagesActors = !!i1209[35]
  i1208.affectsBreakables = !!i1209[36]
  i1208.damageLayers = UnityEngine.LayerMask.FromIntegerValue( i1209[37] )
  i1208.knockbackImpulse = i1209[38]
  request.r(i1209[39], i1209[40], 0, i1208, 'explosionVfx')
  i1208.vfxLifetime = i1209[41]
  var i1211 = i1209[42]
  var i1210 = []
  for(var i = 0; i < i1211.length; i += 2) {
  request.r(i1211[i + 0], i1211[i + 1], 2, i1210, '')
  }
  i1208.explodeClips = i1210
  i1208.explodeVolume = i1209[43]
  request.r(i1209[44], i1209[45], 0, i1208, 'startClip')
  i1208.startVolume = i1209[46]
  request.r(i1209[47], i1209[48], 0, i1208, 'fuseStartClip')
  i1208.fuseStartVolume = i1209[49]
  request.r(i1209[50], i1209[51], 0, i1208, 'graphic')
  i1208.cameraShakeMagnitude = i1209[52]
  i1208.analyticsId = i1209[53]
  return i1208
}

Deserializers["_Project.Scripts.Bomb.BombFrameBlink"] = function (request, data, root) {
  var i1212 = root || request.c( '_Project.Scripts.Bomb.BombFrameBlink' )
  var i1213 = data
  request.r(i1213[0], i1213[1], 0, i1212, 'target')
  request.r(i1213[2], i1213[3], 0, i1212, 'restFrame')
  request.r(i1213[4], i1213[5], 0, i1212, 'blinkFrame')
  i1212.intervalSeconds = i1213[6]
  return i1212
}

Deserializers["_Project.Scripts.Bomb.BombTriggeredFrame"] = function (request, data, root) {
  var i1214 = root || request.c( '_Project.Scripts.Bomb.BombTriggeredFrame' )
  var i1215 = data
  request.r(i1215[0], i1215[1], 0, i1214, 'target')
  request.r(i1215[2], i1215[3], 0, i1214, 'triggeredFrame')
  return i1214
}

Deserializers["_Project.Scripts.Breakable.BreakableBody"] = function (request, data, root) {
  var i1216 = root || request.c( '_Project.Scripts.Breakable.BreakableBody' )
  var i1217 = data
  i1216.immunity = i1217[0]
  request.r(i1217[1], i1217[2], 0, i1216, 'breakSound')
  i1216.breakVolume = i1217[3]
  return i1216
}

Deserializers["_Project.Scripts.Breakable.BreakablePiece"] = function (request, data, root) {
  var i1218 = root || request.c( '_Project.Scripts.Breakable.BreakablePiece' )
  var i1219 = data
  i1218.copyIndex = i1219[0]
  return i1218
}

Deserializers["Sandbox.Equipment.EquipmentBody"] = function (request, data, root) {
  var i1220 = root || request.c( 'Sandbox.Equipment.EquipmentBody' )
  var i1221 = data
  i1220.slot = i1221[0]
  i1220.protection = i1221[1]
  i1220.sortingOffset = i1221[2]
  var i1223 = i1221[3]
  var i1222 = []
  for(var i = 0; i < i1223.length; i += 2) {
  request.r(i1223[i + 0], i1223[i + 1], 2, i1222, '')
  }
  i1220.equipClips = i1222
  i1220.equipVolume = i1221[4]
  i1220.analyticsId = i1221[5]
  return i1220
}

Deserializers["_Project.Scripts.World.PlacedTile"] = function (request, data, root) {
  var i1224 = root || request.c( '_Project.Scripts.World.PlacedTile' )
  var i1225 = data
  return i1224
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i1226 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i1227 = data
  i1226.pivot = new pc.Vec2( i1227[0], i1227[1] )
  i1226.anchorMin = new pc.Vec2( i1227[2], i1227[3] )
  i1226.anchorMax = new pc.Vec2( i1227[4], i1227[5] )
  i1226.sizeDelta = new pc.Vec2( i1227[6], i1227[7] )
  i1226.anchoredPosition3D = new pc.Vec3( i1227[8], i1227[9], i1227[10] )
  i1226.rotation = new pc.Quat(i1227[11], i1227[12], i1227[13], i1227[14])
  i1226.scale = new pc.Vec3( i1227[15], i1227[16], i1227[17] )
  return i1226
}

Deserializers["_Project.Scripts.Tutorial.TutorialPanelView"] = function (request, data, root) {
  var i1228 = root || request.c( '_Project.Scripts.Tutorial.TutorialPanelView' )
  var i1229 = data
  request.r(i1229[0], i1229[1], 0, i1228, 'target')
  request.r(i1229[2], i1229[3], 0, i1228, 'content')
  request.r(i1229[4], i1229[5], 0, i1228, 'handPointer')
  i1228.handTipOffset = new pc.Vec2( i1229[6], i1229[7] )
  i1228.tapPulseSeconds = i1229[8]
  i1228.tapPulseScale = i1229[9]
  i1228.holdDragFadeSeconds = i1229[10]
  i1228.holdDragPressSeconds = i1229[11]
  i1228.holdDragHoldSeconds = i1229[12]
  i1228.holdDragMoveSeconds = i1229[13]
  i1228.holdDragPauseSeconds = i1229[14]
  i1228.holdDragPressScale = i1229[15]
  i1228.easeCurve = new pc.AnimationCurve( { keys_flow: i1229[16] } )
  i1228.portraitNotchOffset = i1229[17]
  return i1228
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i1230 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i1231 = data
  i1230.cullTransparentMesh = !!i1231[0]
  return i1230
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i1232 = root || request.c( 'UnityEngine.UI.Image' )
  var i1233 = data
  request.r(i1233[0], i1233[1], 0, i1232, 'm_Sprite')
  i1232.m_Type = i1233[2]
  i1232.m_PreserveAspect = !!i1233[3]
  i1232.m_FillCenter = !!i1233[4]
  i1232.m_FillMethod = i1233[5]
  i1232.m_FillAmount = i1233[6]
  i1232.m_FillClockwise = !!i1233[7]
  i1232.m_FillOrigin = i1233[8]
  i1232.m_UseSpriteMesh = !!i1233[9]
  i1232.m_PixelsPerUnitMultiplier = i1233[10]
  request.r(i1233[11], i1233[12], 0, i1232, 'm_Material')
  i1232.m_Maskable = !!i1233[13]
  i1232.m_Color = new pc.Color(i1233[14], i1233[15], i1233[16], i1233[17])
  i1232.m_RaycastTarget = !!i1233[18]
  i1232.m_RaycastPadding = new pc.Vec4( i1233[19], i1233[20], i1233[21], i1233[22] )
  return i1232
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i1234 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i1235 = data
  i1234.m_hasFontAssetChanged = !!i1235[0]
  request.r(i1235[1], i1235[2], 0, i1234, 'm_baseMaterial')
  i1234.m_maskOffset = new pc.Vec4( i1235[3], i1235[4], i1235[5], i1235[6] )
  i1234.m_text = i1235[7]
  i1234.m_isRightToLeft = !!i1235[8]
  request.r(i1235[9], i1235[10], 0, i1234, 'm_fontAsset')
  request.r(i1235[11], i1235[12], 0, i1234, 'm_sharedMaterial')
  var i1237 = i1235[13]
  var i1236 = []
  for(var i = 0; i < i1237.length; i += 2) {
  request.r(i1237[i + 0], i1237[i + 1], 2, i1236, '')
  }
  i1234.m_fontSharedMaterials = i1236
  request.r(i1235[14], i1235[15], 0, i1234, 'm_fontMaterial')
  var i1239 = i1235[16]
  var i1238 = []
  for(var i = 0; i < i1239.length; i += 2) {
  request.r(i1239[i + 0], i1239[i + 1], 2, i1238, '')
  }
  i1234.m_fontMaterials = i1238
  i1234.m_fontColor32 = UnityEngine.Color32.ConstructColor(i1235[17], i1235[18], i1235[19], i1235[20])
  i1234.m_fontColor = new pc.Color(i1235[21], i1235[22], i1235[23], i1235[24])
  i1234.m_enableVertexGradient = !!i1235[25]
  i1234.m_colorMode = i1235[26]
  i1234.m_fontColorGradient = request.d('TMPro.VertexGradient', i1235[27], i1234.m_fontColorGradient)
  request.r(i1235[28], i1235[29], 0, i1234, 'm_fontColorGradientPreset')
  request.r(i1235[30], i1235[31], 0, i1234, 'm_spriteAsset')
  i1234.m_tintAllSprites = !!i1235[32]
  request.r(i1235[33], i1235[34], 0, i1234, 'm_StyleSheet')
  i1234.m_TextStyleHashCode = i1235[35]
  i1234.m_overrideHtmlColors = !!i1235[36]
  i1234.m_faceColor = UnityEngine.Color32.ConstructColor(i1235[37], i1235[38], i1235[39], i1235[40])
  i1234.m_fontSize = i1235[41]
  i1234.m_fontSizeBase = i1235[42]
  i1234.m_fontWeight = i1235[43]
  i1234.m_enableAutoSizing = !!i1235[44]
  i1234.m_fontSizeMin = i1235[45]
  i1234.m_fontSizeMax = i1235[46]
  i1234.m_fontStyle = i1235[47]
  i1234.m_HorizontalAlignment = i1235[48]
  i1234.m_VerticalAlignment = i1235[49]
  i1234.m_textAlignment = i1235[50]
  i1234.m_characterSpacing = i1235[51]
  i1234.m_wordSpacing = i1235[52]
  i1234.m_lineSpacing = i1235[53]
  i1234.m_lineSpacingMax = i1235[54]
  i1234.m_paragraphSpacing = i1235[55]
  i1234.m_charWidthMaxAdj = i1235[56]
  i1234.m_TextWrappingMode = i1235[57]
  i1234.m_wordWrappingRatios = i1235[58]
  i1234.m_overflowMode = i1235[59]
  request.r(i1235[60], i1235[61], 0, i1234, 'm_linkedTextComponent')
  request.r(i1235[62], i1235[63], 0, i1234, 'parentLinkedComponent')
  i1234.m_enableKerning = !!i1235[64]
  var i1241 = i1235[65]
  var i1240 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i1241.length; i += 1) {
    i1240.add(i1241[i + 0]);
  }
  i1234.m_ActiveFontFeatures = i1240
  i1234.m_enableExtraPadding = !!i1235[66]
  i1234.checkPaddingRequired = !!i1235[67]
  i1234.m_isRichText = !!i1235[68]
  i1234.m_parseCtrlCharacters = !!i1235[69]
  i1234.m_isOrthographic = !!i1235[70]
  i1234.m_isCullingEnabled = !!i1235[71]
  i1234.m_horizontalMapping = i1235[72]
  i1234.m_verticalMapping = i1235[73]
  i1234.m_uvLineOffset = i1235[74]
  i1234.m_geometrySortingOrder = i1235[75]
  i1234.m_IsTextObjectScaleStatic = !!i1235[76]
  i1234.m_VertexBufferAutoSizeReduction = !!i1235[77]
  i1234.m_useMaxVisibleDescender = !!i1235[78]
  i1234.m_pageToDisplay = i1235[79]
  i1234.m_margin = new pc.Vec4( i1235[80], i1235[81], i1235[82], i1235[83] )
  i1234.m_isUsingLegacyAnimationComponent = !!i1235[84]
  i1234.m_isVolumetricText = !!i1235[85]
  request.r(i1235[86], i1235[87], 0, i1234, 'm_Material')
  i1234.m_EmojiFallbackSupport = !!i1235[88]
  i1234.m_Maskable = !!i1235[89]
  i1234.m_Color = new pc.Color(i1235[90], i1235[91], i1235[92], i1235[93])
  i1234.m_RaycastTarget = !!i1235[94]
  i1234.m_RaycastPadding = new pc.Vec4( i1235[95], i1235[96], i1235[97], i1235[98] )
  return i1234
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i1242 = root || request.c( 'TMPro.VertexGradient' )
  var i1243 = data
  i1242.topLeft = new pc.Color(i1243[0], i1243[1], i1243[2], i1243[3])
  i1242.topRight = new pc.Color(i1243[4], i1243[5], i1243[6], i1243[7])
  i1242.bottomLeft = new pc.Color(i1243[8], i1243[9], i1243[10], i1243[11])
  i1242.bottomRight = new pc.Color(i1243[12], i1243[13], i1243[14], i1243[15])
  return i1242
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i1246 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i1247 = data
  i1246.name = i1247[0]
  i1246.index = i1247[1]
  i1246.startup = !!i1247[2]
  return i1246
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i1248 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i1249 = data
  i1248.aspect = i1249[0]
  i1248.orthographic = !!i1249[1]
  i1248.orthographicSize = i1249[2]
  i1248.backgroundColor = new pc.Color(i1249[3], i1249[4], i1249[5], i1249[6])
  i1248.nearClipPlane = i1249[7]
  i1248.farClipPlane = i1249[8]
  i1248.fieldOfView = i1249[9]
  i1248.depth = i1249[10]
  i1248.clearFlags = i1249[11]
  i1248.cullingMask = i1249[12]
  i1248.rect = i1249[13]
  request.r(i1249[14], i1249[15], 0, i1248, 'targetTexture')
  i1248.usePhysicalProperties = !!i1249[16]
  i1248.focalLength = i1249[17]
  i1248.sensorSize = new pc.Vec2( i1249[18], i1249[19] )
  i1248.lensShift = new pc.Vec2( i1249[20], i1249[21] )
  i1248.gateFit = i1249[22]
  i1248.commandBufferCount = i1249[23]
  i1248.cameraType = i1249[24]
  i1248.enabled = !!i1249[25]
  return i1248
}

Deserializers["_Project.Scripts.Bomb.CameraShake"] = function (request, data, root) {
  var i1250 = root || request.c( '_Project.Scripts.Bomb.CameraShake' )
  var i1251 = data
  return i1250
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i1252 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i1253 = data
  request.r(i1253[0], i1253[1], 0, i1252, 'm_FirstSelected')
  i1252.m_sendNavigationEvents = !!i1253[2]
  i1252.m_DragThreshold = i1253[3]
  return i1252
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i1254 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i1255 = data
  i1254.m_HorizontalAxis = i1255[0]
  i1254.m_VerticalAxis = i1255[1]
  i1254.m_SubmitButton = i1255[2]
  i1254.m_CancelButton = i1255[3]
  i1254.m_InputActionsPerSecond = i1255[4]
  i1254.m_RepeatDelay = i1255[5]
  i1254.m_ForceModuleActive = !!i1255[6]
  i1254.m_SendPointerHoverToParent = !!i1255[7]
  return i1254
}

Deserializers["Sandbox.Core.CharacterTickSystem"] = function (request, data, root) {
  var i1256 = root || request.c( 'Sandbox.Core.CharacterTickSystem' )
  var i1257 = data
  return i1256
}

Deserializers["_Project.Scripts.Bomb.BlastQueueRunner"] = function (request, data, root) {
  var i1258 = root || request.c( '_Project.Scripts.Bomb.BlastQueueRunner' )
  var i1259 = data
  return i1258
}

Deserializers["Sandbox.Combat.BloodFx"] = function (request, data, root) {
  var i1260 = root || request.c( 'Sandbox.Combat.BloodFx' )
  var i1261 = data
  request.r(i1261[0], i1261[1], 0, i1260, 'prefab')
  i1260.capacity = i1261[2]
  i1260.lifetime = i1261[3]
  return i1260
}

Deserializers["_Project.Scripts.World.PlacedTileGrid"] = function (request, data, root) {
  var i1262 = root || request.c( '_Project.Scripts.World.PlacedTileGrid' )
  var i1263 = data
  request.r(i1263[0], i1263[1], 0, i1262, 'placement')
  request.r(i1263[2], i1263[3], 0, i1262, 'eraseTool')
  request.r(i1263[4], i1263[5], 0, i1262, 'tileRoot')
  return i1262
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i1264 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i1265 = data
  request.r(i1265[0], i1265[1], 0, i1264, 'clip')
  request.r(i1265[2], i1265[3], 0, i1264, 'outputAudioMixerGroup')
  i1264.playOnAwake = !!i1265[4]
  i1264.loop = !!i1265[5]
  i1264.time = i1265[6]
  i1264.volume = i1265[7]
  i1264.pitch = i1265[8]
  i1264.enabled = !!i1265[9]
  return i1264
}

Deserializers["Sandbox.Interaction.PointerGestureInput"] = function (request, data, root) {
  var i1266 = root || request.c( 'Sandbox.Interaction.PointerGestureInput' )
  var i1267 = data
  i1266.holdSeconds = i1267[0]
  i1266.dragThreshold = i1267[1]
  return i1266
}

Deserializers["Sandbox.Interaction.DragController"] = function (request, data, root) {
  var i1268 = root || request.c( 'Sandbox.Interaction.DragController' )
  var i1269 = data
  request.r(i1269[0], i1269[1], 0, i1268, 'cam')
  i1268.proxyMass = i1269[2]
  i1268.throwSpeedDivisor = i1269[3]
  i1268.referenceOrthographicSize = i1269[4]
  return i1268
}

Deserializers["_Project.Scripts.Interaction.CameraPanController"] = function (request, data, root) {
  var i1270 = root || request.c( '_Project.Scripts.Interaction.CameraPanController' )
  var i1271 = data
  request.r(i1271[0], i1271[1], 0, i1270, 'cam')
  request.r(i1271[2], i1271[3], 0, i1270, 'panTransform')
  i1270.panMin = new pc.Vec2( i1271[4], i1271[5] )
  i1270.panMax = new pc.Vec2( i1271[6], i1271[7] )
  i1270.smoothTime = i1271[8]
  return i1270
}

Deserializers["Sandbox.Character.CharacterPlacementController"] = function (request, data, root) {
  var i1272 = root || request.c( 'Sandbox.Character.CharacterPlacementController' )
  var i1273 = data
  request.r(i1273[0], i1273[1], 0, i1272, 'cam')
  request.r(i1273[2], i1273[3], 0, i1272, 'armedPrefab')
  i1272.armedKind = i1273[4]
  request.r(i1273[5], i1273[6], 0, i1272, 'placeSound')
  i1272.placeVolume = i1273[7]
  request.r(i1273[8], i1273[9], 0, i1272, 'audioSource')
  request.r(i1273[10], i1273[11], 0, i1272, 'spawnEffectPrefab')
  i1272.spawnEffectLifetime = i1273[12]
  request.r(i1273[13], i1273[14], 0, i1272, 'characterRoot')
  request.r(i1273[15], i1273[16], 0, i1272, 'itemRoot')
  request.r(i1273[17], i1273[18], 0, i1272, 'eraseTool')
  request.r(i1273[19], i1273[20], 0, i1272, 'ropeTool')
  return i1272
}

Deserializers["_Project.Scripts.World.EraseTool"] = function (request, data, root) {
  var i1274 = root || request.c( '_Project.Scripts.World.EraseTool' )
  var i1275 = data
  request.r(i1275[0], i1275[1], 0, i1274, 'drag')
  return i1274
}

Deserializers["_Project.Scripts.Rope.RopeTool"] = function (request, data, root) {
  var i1276 = root || request.c( '_Project.Scripts.Rope.RopeTool' )
  var i1277 = data
  request.r(i1277[0], i1277[1], 0, i1276, 'ropeSprite')
  request.r(i1277[2], i1277[3], 0, i1276, 'anchorSprite')
  request.r(i1277[4], i1277[5], 0, i1276, 'spriteMaterial')
  request.r(i1277[6], i1277[7], 0, i1276, 'root')
  return i1276
}

Deserializers["_Project.Scripts.CameraRig.CameraZoomController"] = function (request, data, root) {
  var i1278 = root || request.c( '_Project.Scripts.CameraRig.CameraZoomController' )
  var i1279 = data
  i1278.minOrthographicSize = i1279[0]
  i1278.maxOrthographicSize = i1279[1]
  request.r(i1279[2], i1279[3], 0, i1278, 'targetCamera')
  request.r(i1279[4], i1279[5], 0, i1278, 'zoomInput')
  return i1278
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i1280 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i1281 = data
  i1280.planeDistance = i1281[0]
  i1280.referencePixelsPerUnit = i1281[1]
  i1280.isFallbackOverlay = !!i1281[2]
  i1280.renderMode = i1281[3]
  i1280.renderOrder = i1281[4]
  i1280.sortingLayerName = i1281[5]
  i1280.sortingOrder = i1281[6]
  i1280.scaleFactor = i1281[7]
  request.r(i1281[8], i1281[9], 0, i1280, 'worldCamera')
  i1280.overrideSorting = !!i1281[10]
  i1280.pixelPerfect = !!i1281[11]
  i1280.targetDisplay = i1281[12]
  i1280.overridePixelPerfect = !!i1281[13]
  i1280.enabled = !!i1281[14]
  return i1280
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i1282 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i1283 = data
  i1282.m_UiScaleMode = i1283[0]
  i1282.m_ReferencePixelsPerUnit = i1283[1]
  i1282.m_ScaleFactor = i1283[2]
  i1282.m_ReferenceResolution = new pc.Vec2( i1283[3], i1283[4] )
  i1282.m_ScreenMatchMode = i1283[5]
  i1282.m_MatchWidthOrHeight = i1283[6]
  i1282.m_PhysicalUnit = i1283[7]
  i1282.m_FallbackScreenDPI = i1283[8]
  i1282.m_DefaultSpriteDPI = i1283[9]
  i1282.m_DynamicPixelsPerUnit = i1283[10]
  i1282.m_PresetInfoIsWorld = !!i1283[11]
  return i1282
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i1284 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i1285 = data
  i1284.m_IgnoreReversedGraphics = !!i1285[0]
  i1284.m_BlockingObjects = i1285[1]
  i1284.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i1285[2] )
  return i1284
}

Deserializers["N99.Playable.N99Layout"] = function (request, data, root) {
  var i1286 = root || request.c( 'N99.Playable.N99Layout' )
  var i1287 = data
  request.r(i1287[0], i1287[1], 0, i1286, 'scaler')
  request.r(i1287[2], i1287[3], 0, i1286, 'worldCamera')
  request.r(i1287[4], i1287[5], 0, i1286, 'paletteRoot')
  request.r(i1287[6], i1287[7], 0, i1286, 'categoryPane')
  request.r(i1287[8], i1287[9], 0, i1286, 'categoryContent')
  request.r(i1287[10], i1287[11], 0, i1286, 'itemPane')
  request.r(i1287[12], i1287[13], 0, i1286, 'itemViewport')
  request.r(i1287[14], i1287[15], 0, i1286, 'itemScroll')
  request.r(i1287[16], i1287[17], 0, i1286, 'itemContent')
  request.r(i1287[18], i1287[19], 0, i1286, 'scrollbar')
  request.r(i1287[20], i1287[21], 0, i1286, 'buttonColumn')
  request.r(i1287[22], i1287[23], 0, i1286, 'grid')
  request.r(i1287[24], i1287[25], 0, i1286, 'palette')
  request.r(i1287[26], i1287[27], 0, i1286, 'zoomSlider')
  request.r(i1287[28], i1287[29], 0, i1286, 'safeArea')
  i1286.portraitPanelHeight = i1287[30]
  i1286.portraitToolRow = i1287[31]
  i1286.portraitTabRow = i1287[32]
  i1286.portraitTopInset = i1287[33]
  i1286.portraitTopButtonsDrop = i1287[34]
  i1286.cell = i1287[35]
  i1286.spacing = i1287[36]
  i1286.padding = new pc.Vec4( i1287[37], i1287[38], i1287[39], i1287[40] )
  return i1286
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i1288 = root || request.c( 'UnityEngine.UI.Slider' )
  var i1289 = data
  request.r(i1289[0], i1289[1], 0, i1288, 'm_FillRect')
  request.r(i1289[2], i1289[3], 0, i1288, 'm_HandleRect')
  i1288.m_Direction = i1289[4]
  i1288.m_MinValue = i1289[5]
  i1288.m_MaxValue = i1289[6]
  i1288.m_WholeNumbers = !!i1289[7]
  i1288.m_Value = i1289[8]
  i1288.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i1289[9], i1288.m_OnValueChanged)
  i1288.m_Navigation = request.d('UnityEngine.UI.Navigation', i1289[10], i1288.m_Navigation)
  i1288.m_Transition = i1289[11]
  i1288.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1289[12], i1288.m_Colors)
  i1288.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1289[13], i1288.m_SpriteState)
  i1288.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1289[14], i1288.m_AnimationTriggers)
  i1288.m_Interactable = !!i1289[15]
  request.r(i1289[16], i1289[17], 0, i1288, 'm_TargetGraphic')
  return i1288
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i1290 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i1291 = data
  i1290.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1291[0], i1290.m_PersistentCalls)
  return i1290
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i1292 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i1293 = data
  var i1295 = i1293[0]
  var i1294 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i1295.length; i += 1) {
    i1294.add(request.d('UnityEngine.Events.PersistentCall', i1295[i + 0]));
  }
  i1292.m_Calls = i1294
  return i1292
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i1298 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i1299 = data
  request.r(i1299[0], i1299[1], 0, i1298, 'm_Target')
  i1298.m_TargetAssemblyTypeName = i1299[2]
  i1298.m_MethodName = i1299[3]
  i1298.m_Mode = i1299[4]
  i1298.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i1299[5], i1298.m_Arguments)
  i1298.m_CallState = i1299[6]
  return i1298
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i1300 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i1301 = data
  i1300.m_Mode = i1301[0]
  i1300.m_WrapAround = !!i1301[1]
  request.r(i1301[2], i1301[3], 0, i1300, 'm_SelectOnUp')
  request.r(i1301[4], i1301[5], 0, i1300, 'm_SelectOnDown')
  request.r(i1301[6], i1301[7], 0, i1300, 'm_SelectOnLeft')
  request.r(i1301[8], i1301[9], 0, i1300, 'm_SelectOnRight')
  return i1300
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i1302 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i1303 = data
  i1302.m_NormalColor = new pc.Color(i1303[0], i1303[1], i1303[2], i1303[3])
  i1302.m_HighlightedColor = new pc.Color(i1303[4], i1303[5], i1303[6], i1303[7])
  i1302.m_PressedColor = new pc.Color(i1303[8], i1303[9], i1303[10], i1303[11])
  i1302.m_SelectedColor = new pc.Color(i1303[12], i1303[13], i1303[14], i1303[15])
  i1302.m_DisabledColor = new pc.Color(i1303[16], i1303[17], i1303[18], i1303[19])
  i1302.m_ColorMultiplier = i1303[20]
  i1302.m_FadeDuration = i1303[21]
  return i1302
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i1304 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i1305 = data
  request.r(i1305[0], i1305[1], 0, i1304, 'm_HighlightedSprite')
  request.r(i1305[2], i1305[3], 0, i1304, 'm_PressedSprite')
  request.r(i1305[4], i1305[5], 0, i1304, 'm_SelectedSprite')
  request.r(i1305[6], i1305[7], 0, i1304, 'm_DisabledSprite')
  return i1304
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i1306 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i1307 = data
  i1306.m_NormalTrigger = i1307[0]
  i1306.m_HighlightedTrigger = i1307[1]
  i1306.m_PressedTrigger = i1307[2]
  i1306.m_SelectedTrigger = i1307[3]
  i1306.m_DisabledTrigger = i1307[4]
  return i1306
}

Deserializers["_Project.Scripts.CameraRig.UI.ZoomSliderInput"] = function (request, data, root) {
  var i1308 = root || request.c( '_Project.Scripts.CameraRig.UI.ZoomSliderInput' )
  var i1309 = data
  request.r(i1309[0], i1309[1], 0, i1308, 'slider')
  i1308.zoomSmoothFactor = i1309[2]
  return i1308
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i1310 = root || request.c( 'UnityEngine.UI.Button' )
  var i1311 = data
  i1310.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i1311[0], i1310.m_OnClick)
  i1310.m_Navigation = request.d('UnityEngine.UI.Navigation', i1311[1], i1310.m_Navigation)
  i1310.m_Transition = i1311[2]
  i1310.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1311[3], i1310.m_Colors)
  i1310.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1311[4], i1310.m_SpriteState)
  i1310.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1311[5], i1310.m_AnimationTriggers)
  i1310.m_Interactable = !!i1311[6]
  request.r(i1311[7], i1311[8], 0, i1310, 'm_TargetGraphic')
  return i1310
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i1312 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i1313 = data
  i1312.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1313[0], i1312.m_PersistentCalls)
  return i1312
}

Deserializers["N99.Playable.ButtonPressEffect"] = function (request, data, root) {
  var i1314 = root || request.c( 'N99.Playable.ButtonPressEffect' )
  var i1315 = data
  request.r(i1315[0], i1315[1], 0, i1314, 'target')
  i1314.pressedScale = i1315[2]
  i1314.pressDuration = i1315[3]
  i1314.releaseDuration = i1315[4]
  return i1314
}

Deserializers["_Project.Scripts.Palette.UI.PalettePanelController"] = function (request, data, root) {
  var i1316 = root || request.c( '_Project.Scripts.Palette.UI.PalettePanelController' )
  var i1317 = data
  request.r(i1317[0], i1317[1], 0, i1316, 'placement')
  var i1319 = i1317[2]
  var i1318 = new (System.Collections.Generic.List$1(Bridge.ns('_Project.Scripts.Palette.UI.PaletteTab')))
  for(var i = 0; i < i1319.length; i += 1) {
    i1318.add(request.d('_Project.Scripts.Palette.UI.PaletteTab', i1319[i + 0]));
  }
  i1316.tabs = i1318
  request.r(i1317[3], i1317[4], 0, i1316, 'grid')
  i1316.activeTab = i1317[5]
  return i1316
}

Deserializers["_Project.Scripts.Palette.UI.PaletteTab"] = function (request, data, root) {
  var i1322 = root || request.c( '_Project.Scripts.Palette.UI.PaletteTab' )
  var i1323 = data
  i1322.categoryId = i1323[0]
  request.r(i1323[1], i1323[2], 0, i1322, 'tabButton')
  request.r(i1323[3], i1323[4], 0, i1322, 'selectionOutline')
  var i1325 = i1323[5]
  var i1324 = new (System.Collections.Generic.List$1(Bridge.ns('_Project.Scripts.Palette.UI.PaletteCell')))
  for(var i = 0; i < i1325.length; i += 1) {
    i1324.add(request.d('_Project.Scripts.Palette.UI.PaletteCell', i1325[i + 0]));
  }
  i1322.cells = i1324
  return i1322
}

Deserializers["_Project.Scripts.Palette.UI.PaletteCell"] = function (request, data, root) {
  var i1328 = root || request.c( '_Project.Scripts.Palette.UI.PaletteCell' )
  var i1329 = data
  i1328.displayName = i1329[0]
  i1328.kind = i1329[1]
  request.r(i1329[2], i1329[3], 0, i1328, 'prefab')
  request.r(i1329[4], i1329[5], 0, i1328, 'icon')
  request.r(i1329[6], i1329[7], 0, i1328, 'button')
  request.r(i1329[8], i1329[9], 0, i1328, 'selectedOutline')
  request.r(i1329[10], i1329[11], 0, i1328, 'rect')
  return i1328
}

Deserializers["N99.Playable.N99PaletteTools"] = function (request, data, root) {
  var i1330 = root || request.c( 'N99.Playable.N99PaletteTools' )
  var i1331 = data
  request.r(i1331[0], i1331[1], 0, i1330, 'palette')
  request.r(i1331[2], i1331[3], 0, i1330, 'placement')
  request.r(i1331[4], i1331[5], 0, i1330, 'layout')
  request.r(i1331[6], i1331[7], 0, i1330, 'slidingRoot')
  request.r(i1331[8], i1331[9], 0, i1330, 'paletteRoot')
  request.r(i1331[10], i1331[11], 0, i1330, 'toggleButton')
  request.r(i1331[12], i1331[13], 0, i1330, 'modeButton')
  request.r(i1331[14], i1331[15], 0, i1330, 'modeFill')
  var i1333 = i1331[16]
  var i1332 = []
  for(var i = 0; i < i1333.length; i += 2) {
  request.r(i1333[i + 0], i1333[i + 1], 2, i1332, '')
  }
  i1330.inertButtons = i1332
  i1330.slideSeconds = i1331[17]
  i1330.activeFill = new pc.Color(i1331[18], i1331[19], i1331[20], i1331[21])
  request.r(i1331[22], i1331[23], 0, i1330, 'eraseTool')
  request.r(i1331[24], i1331[25], 0, i1330, 'eraseButton')
  request.r(i1331[26], i1331[27], 0, i1330, 'eraseFill')
  request.r(i1331[28], i1331[29], 0, i1330, 'resetButton')
  request.r(i1331[30], i1331[31], 0, i1330, 'ropeTool')
  request.r(i1331[32], i1331[33], 0, i1330, 'ropeButton')
  request.r(i1331[34], i1331[35], 0, i1330, 'ropeFill')
  return i1330
}

Deserializers["UnityEngine.UI.ScrollRect"] = function (request, data, root) {
  var i1336 = root || request.c( 'UnityEngine.UI.ScrollRect' )
  var i1337 = data
  request.r(i1337[0], i1337[1], 0, i1336, 'm_Content')
  i1336.m_Horizontal = !!i1337[2]
  i1336.m_Vertical = !!i1337[3]
  i1336.m_MovementType = i1337[4]
  i1336.m_Elasticity = i1337[5]
  i1336.m_Inertia = !!i1337[6]
  i1336.m_DecelerationRate = i1337[7]
  i1336.m_ScrollSensitivity = i1337[8]
  request.r(i1337[9], i1337[10], 0, i1336, 'm_Viewport')
  request.r(i1337[11], i1337[12], 0, i1336, 'm_HorizontalScrollbar')
  request.r(i1337[13], i1337[14], 0, i1336, 'm_VerticalScrollbar')
  i1336.m_HorizontalScrollbarVisibility = i1337[15]
  i1336.m_VerticalScrollbarVisibility = i1337[16]
  i1336.m_HorizontalScrollbarSpacing = i1337[17]
  i1336.m_VerticalScrollbarSpacing = i1337[18]
  i1336.m_OnValueChanged = request.d('UnityEngine.UI.ScrollRect+ScrollRectEvent', i1337[19], i1336.m_OnValueChanged)
  return i1336
}

Deserializers["UnityEngine.UI.ScrollRect+ScrollRectEvent"] = function (request, data, root) {
  var i1338 = root || request.c( 'UnityEngine.UI.ScrollRect+ScrollRectEvent' )
  var i1339 = data
  i1338.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1339[0], i1338.m_PersistentCalls)
  return i1338
}

Deserializers["UnityEngine.UI.RectMask2D"] = function (request, data, root) {
  var i1340 = root || request.c( 'UnityEngine.UI.RectMask2D' )
  var i1341 = data
  i1340.m_Padding = new pc.Vec4( i1341[0], i1341[1], i1341[2], i1341[3] )
  i1340.m_Softness = new pc.Vec2( i1341[4], i1341[5] )
  return i1340
}

Deserializers["UnityEngine.UI.VerticalLayoutGroup"] = function (request, data, root) {
  var i1342 = root || request.c( 'UnityEngine.UI.VerticalLayoutGroup' )
  var i1343 = data
  i1342.m_Spacing = i1343[0]
  i1342.m_ChildForceExpandWidth = !!i1343[1]
  i1342.m_ChildForceExpandHeight = !!i1343[2]
  i1342.m_ChildControlWidth = !!i1343[3]
  i1342.m_ChildControlHeight = !!i1343[4]
  i1342.m_ChildScaleWidth = !!i1343[5]
  i1342.m_ChildScaleHeight = !!i1343[6]
  i1342.m_ReverseArrangement = !!i1343[7]
  i1342.m_Padding = UnityEngine.RectOffset.FromPaddings(i1343[8], i1343[9], i1343[10], i1343[11])
  i1342.m_ChildAlignment = i1343[12]
  return i1342
}

Deserializers["UnityEngine.UI.ContentSizeFitter"] = function (request, data, root) {
  var i1344 = root || request.c( 'UnityEngine.UI.ContentSizeFitter' )
  var i1345 = data
  i1344.m_HorizontalFit = i1345[0]
  i1344.m_VerticalFit = i1345[1]
  return i1344
}

Deserializers["UnityEngine.UI.LayoutElement"] = function (request, data, root) {
  var i1346 = root || request.c( 'UnityEngine.UI.LayoutElement' )
  var i1347 = data
  i1346.m_IgnoreLayout = !!i1347[0]
  i1346.m_MinWidth = i1347[1]
  i1346.m_MinHeight = i1347[2]
  i1346.m_PreferredWidth = i1347[3]
  i1346.m_PreferredHeight = i1347[4]
  i1346.m_FlexibleWidth = i1347[5]
  i1346.m_FlexibleHeight = i1347[6]
  i1346.m_LayoutPriority = i1347[7]
  return i1346
}

Deserializers["_Project.Scripts.Interaction.CameraViewObstruction"] = function (request, data, root) {
  var i1348 = root || request.c( '_Project.Scripts.Interaction.CameraViewObstruction' )
  var i1349 = data
  i1348.edge = i1349[0]
  return i1348
}

Deserializers["UnityEngine.UI.Scrollbar"] = function (request, data, root) {
  var i1350 = root || request.c( 'UnityEngine.UI.Scrollbar' )
  var i1351 = data
  request.r(i1351[0], i1351[1], 0, i1350, 'm_HandleRect')
  i1350.m_Direction = i1351[2]
  i1350.m_Value = i1351[3]
  i1350.m_Size = i1351[4]
  i1350.m_NumberOfSteps = i1351[5]
  i1350.m_OnValueChanged = request.d('UnityEngine.UI.Scrollbar+ScrollEvent', i1351[6], i1350.m_OnValueChanged)
  i1350.m_Navigation = request.d('UnityEngine.UI.Navigation', i1351[7], i1350.m_Navigation)
  i1350.m_Transition = i1351[8]
  i1350.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1351[9], i1350.m_Colors)
  i1350.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1351[10], i1350.m_SpriteState)
  i1350.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1351[11], i1350.m_AnimationTriggers)
  i1350.m_Interactable = !!i1351[12]
  request.r(i1351[13], i1351[14], 0, i1350, 'm_TargetGraphic')
  return i1350
}

Deserializers["UnityEngine.UI.Scrollbar+ScrollEvent"] = function (request, data, root) {
  var i1352 = root || request.c( 'UnityEngine.UI.Scrollbar+ScrollEvent' )
  var i1353 = data
  i1352.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1353[0], i1352.m_PersistentCalls)
  return i1352
}

Deserializers["_Project.Scripts.Palette.UI.PaletteItemGridAdapter"] = function (request, data, root) {
  var i1354 = root || request.c( '_Project.Scripts.Palette.UI.PaletteItemGridAdapter' )
  var i1355 = data
  request.r(i1355[0], i1355[1], 0, i1354, 'scroll')
  var i1357 = i1355[2]
  var i1356 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.RectTransform')))
  for(var i = 0; i < i1357.length; i += 2) {
  request.r(i1357[i + 0], i1357[i + 1], 1, i1356, '')
  }
  i1354.cells = i1356
  return i1354
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i1360 = root || request.c( 'UnityEngine.UI.Mask' )
  var i1361 = data
  i1360.m_ShowMaskGraphic = !!i1361[0]
  return i1360
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i1362 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i1363 = data
  i1362.m_Alpha = i1363[0]
  i1362.m_Interactable = !!i1363[1]
  i1362.m_BlocksRaycasts = !!i1363[2]
  i1362.m_IgnoreParentGroups = !!i1363[3]
  i1362.enabled = !!i1363[4]
  return i1362
}

Deserializers["N99.Playable.N99TutorialRunner"] = function (request, data, root) {
  var i1364 = root || request.c( 'N99.Playable.N99TutorialRunner' )
  var i1365 = data
  request.r(i1365[0], i1365[1], 0, i1364, 'onboardingConfig')
  request.r(i1365[2], i1365[3], 0, i1364, 'referenceCanvas')
  request.r(i1365[4], i1365[5], 0, i1364, 'worldCamera')
  request.r(i1365[6], i1365[7], 0, i1364, 'palettePanel')
  request.r(i1365[8], i1365[9], 0, i1364, 'paletteGrid')
  request.r(i1365[10], i1365[11], 0, i1364, 'characterPlacement')
  request.r(i1365[12], i1365[13], 0, i1364, 'pointerGesture')
  request.r(i1365[14], i1365[15], 0, i1364, 'cameraPan')
  return i1364
}

Deserializers["N99.Playable.N99EndgameView"] = function (request, data, root) {
  var i1366 = root || request.c( 'N99.Playable.N99EndgameView' )
  var i1367 = data
  request.r(i1367[0], i1367[1], 0, i1366, 'root')
  request.r(i1367[2], i1367[3], 0, i1366, 'playNowButton')
  request.r(i1367[4], i1367[5], 0, i1366, 'pulseTarget')
  request.r(i1367[6], i1367[7], 0, i1366, 'group')
  request.r(i1367[8], i1367[9], 0, i1366, 'scaler')
  return i1366
}

Deserializers["N99.Playable.N99Playable"] = function (request, data, root) {
  var i1368 = root || request.c( 'N99.Playable.N99Playable' )
  var i1369 = data
  i1368.EndMode = i1369[0]
  i1368.ClickCount = i1369[1]
  i1368.TimeLimit = i1369[2]
  i1368.ShowEndgame = !!i1369[3]
  i1368.EndgameAutoStore = i1369[4]
  request.r(i1369[5], i1369[6], 0, i1368, 'BGM')
  request.r(i1369[7], i1369[8], 0, i1368, 'Background')
  request.r(i1369[9], i1369[10], 0, i1368, 'tutorial')
  request.r(i1369[11], i1369[12], 0, i1368, 'palette')
  request.r(i1369[13], i1369[14], 0, i1368, 'placement')
  request.r(i1369[15], i1369[16], 0, i1368, 'drag')
  request.r(i1369[17], i1369[18], 0, i1368, 'gesture')
  request.r(i1369[19], i1369[20], 0, i1368, 'endgame')
  request.r(i1369[21], i1369[22], 0, i1368, 'backgroundRenderer')
  request.r(i1369[23], i1369[24], 0, i1368, 'sfxSource')
  request.r(i1369[25], i1369[26], 0, i1368, 'musicSource')
  request.r(i1369[27], i1369[28], 0, i1368, 'clickSound')
  i1368.clickVolume = i1369[29]
  request.r(i1369[30], i1369[31], 0, i1368, 'impactSound')
  i1368.impactVolume = i1369[32]
  return i1368
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i1370 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i1371 = data
  i1370.ambientIntensity = i1371[0]
  i1370.reflectionIntensity = i1371[1]
  i1370.ambientMode = i1371[2]
  i1370.ambientLight = new pc.Color(i1371[3], i1371[4], i1371[5], i1371[6])
  i1370.ambientSkyColor = new pc.Color(i1371[7], i1371[8], i1371[9], i1371[10])
  i1370.ambientGroundColor = new pc.Color(i1371[11], i1371[12], i1371[13], i1371[14])
  i1370.ambientEquatorColor = new pc.Color(i1371[15], i1371[16], i1371[17], i1371[18])
  i1370.fogColor = new pc.Color(i1371[19], i1371[20], i1371[21], i1371[22])
  i1370.fogEndDistance = i1371[23]
  i1370.fogStartDistance = i1371[24]
  i1370.fogDensity = i1371[25]
  i1370.fog = !!i1371[26]
  request.r(i1371[27], i1371[28], 0, i1370, 'skybox')
  i1370.fogMode = i1371[29]
  var i1373 = i1371[30]
  var i1372 = []
  for(var i = 0; i < i1373.length; i += 1) {
    i1372.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i1373[i + 0]) );
  }
  i1370.lightmaps = i1372
  i1370.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i1371[31], i1370.lightProbes)
  i1370.lightmapsMode = i1371[32]
  i1370.mixedBakeMode = i1371[33]
  i1370.environmentLightingMode = i1371[34]
  i1370.ambientProbe = new pc.SphericalHarmonicsL2(i1371[35])
  request.r(i1371[36], i1371[37], 0, i1370, 'customReflection')
  request.r(i1371[38], i1371[39], 0, i1370, 'defaultReflection')
  i1370.defaultReflectionMode = i1371[40]
  i1370.defaultReflectionResolution = i1371[41]
  i1370.sunLightObjectId = i1371[42]
  i1370.pixelLightCount = i1371[43]
  i1370.defaultReflectionHDR = !!i1371[44]
  i1370.hasLightDataAsset = !!i1371[45]
  i1370.hasManualGenerate = !!i1371[46]
  return i1370
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i1376 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i1377 = data
  request.r(i1377[0], i1377[1], 0, i1376, 'lightmapColor')
  request.r(i1377[2], i1377[3], 0, i1376, 'lightmapDirection')
  request.r(i1377[4], i1377[5], 0, i1376, 'shadowMask')
  return i1376
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i1378 = root || new UnityEngine.LightProbes()
  var i1379 = data
  return i1378
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.PhysicsMaterial2D"] = function (request, data, root) {
  var i1384 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.PhysicsMaterial2D' )
  var i1385 = data
  i1384.name = i1385[0]
  i1384.bounciness = i1385[1]
  i1384.friction = i1385[2]
  return i1384
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i1386 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i1387 = data
  var i1389 = i1387[0]
  var i1388 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i1389.length; i += 1) {
    i1388.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i1389[i + 0]));
  }
  i1386.ShaderCompilationErrors = i1388
  i1386.name = i1387[1]
  i1386.guid = i1387[2]
  var i1391 = i1387[3]
  var i1390 = []
  for(var i = 0; i < i1391.length; i += 1) {
    i1390.push( i1391[i + 0] );
  }
  i1386.shaderDefinedKeywords = i1390
  var i1393 = i1387[4]
  var i1392 = []
  for(var i = 0; i < i1393.length; i += 1) {
    i1392.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i1393[i + 0]) );
  }
  i1386.passes = i1392
  var i1395 = i1387[5]
  var i1394 = []
  for(var i = 0; i < i1395.length; i += 1) {
    i1394.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i1395[i + 0]) );
  }
  i1386.usePasses = i1394
  var i1397 = i1387[6]
  var i1396 = []
  for(var i = 0; i < i1397.length; i += 1) {
    i1396.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i1397[i + 0]) );
  }
  i1386.defaultParameterValues = i1396
  request.r(i1387[7], i1387[8], 0, i1386, 'unityFallbackShader')
  i1386.readDepth = !!i1387[9]
  i1386.hasDepthOnlyPass = !!i1387[10]
  i1386.isCreatedByShaderGraph = !!i1387[11]
  i1386.disableBatching = !!i1387[12]
  i1386.compiled = !!i1387[13]
  return i1386
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i1400 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i1401 = data
  i1400.shaderName = i1401[0]
  i1400.errorMessage = i1401[1]
  return i1400
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i1406 = root || new pc.UnityShaderPass()
  var i1407 = data
  i1406.id = i1407[0]
  i1406.subShaderIndex = i1407[1]
  i1406.name = i1407[2]
  i1406.passType = i1407[3]
  i1406.grabPassTextureName = i1407[4]
  i1406.usePass = !!i1407[5]
  i1406.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1407[6], i1406.zTest)
  i1406.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1407[7], i1406.zWrite)
  i1406.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1407[8], i1406.culling)
  i1406.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1407[9], i1406.blending)
  i1406.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1407[10], i1406.alphaBlending)
  i1406.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1407[11], i1406.colorWriteMask)
  i1406.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1407[12], i1406.offsetUnits)
  i1406.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1407[13], i1406.offsetFactor)
  i1406.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1407[14], i1406.stencilRef)
  i1406.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1407[15], i1406.stencilReadMask)
  i1406.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1407[16], i1406.stencilWriteMask)
  i1406.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1407[17], i1406.stencilOp)
  i1406.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1407[18], i1406.stencilOpFront)
  i1406.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1407[19], i1406.stencilOpBack)
  var i1409 = i1407[20]
  var i1408 = []
  for(var i = 0; i < i1409.length; i += 1) {
    i1408.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i1409[i + 0]) );
  }
  i1406.tags = i1408
  var i1411 = i1407[21]
  var i1410 = []
  for(var i = 0; i < i1411.length; i += 1) {
    i1410.push( i1411[i + 0] );
  }
  i1406.passDefinedKeywords = i1410
  var i1413 = i1407[22]
  var i1412 = []
  for(var i = 0; i < i1413.length; i += 1) {
    i1412.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i1413[i + 0]) );
  }
  i1406.passDefinedKeywordGroups = i1412
  var i1415 = i1407[23]
  var i1414 = []
  for(var i = 0; i < i1415.length; i += 1) {
    i1414.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1415[i + 0]) );
  }
  i1406.variants = i1414
  var i1417 = i1407[24]
  var i1416 = []
  for(var i = 0; i < i1417.length; i += 1) {
    i1416.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1417[i + 0]) );
  }
  i1406.excludedVariants = i1416
  i1406.hasDepthReader = !!i1407[25]
  return i1406
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i1418 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i1419 = data
  i1418.val = i1419[0]
  i1418.name = i1419[1]
  return i1418
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i1420 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i1421 = data
  i1420.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1421[0], i1420.src)
  i1420.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1421[1], i1420.dst)
  i1420.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1421[2], i1420.op)
  return i1420
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i1422 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i1423 = data
  i1422.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1423[0], i1422.pass)
  i1422.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1423[1], i1422.fail)
  i1422.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1423[2], i1422.zFail)
  i1422.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1423[3], i1422.comp)
  return i1422
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i1426 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i1427 = data
  i1426.name = i1427[0]
  i1426.value = i1427[1]
  return i1426
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i1430 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i1431 = data
  var i1433 = i1431[0]
  var i1432 = []
  for(var i = 0; i < i1433.length; i += 1) {
    i1432.push( i1433[i + 0] );
  }
  i1430.keywords = i1432
  i1430.hasDiscard = !!i1431[1]
  return i1430
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i1436 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i1437 = data
  i1436.passId = i1437[0]
  i1436.subShaderIndex = i1437[1]
  var i1439 = i1437[2]
  var i1438 = []
  for(var i = 0; i < i1439.length; i += 1) {
    i1438.push( i1439[i + 0] );
  }
  i1436.keywords = i1438
  i1436.vertexProgram = i1437[3]
  i1436.fragmentProgram = i1437[4]
  i1436.exportedForWebGl2 = !!i1437[5]
  i1436.readDepth = !!i1437[6]
  return i1436
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i1442 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i1443 = data
  request.r(i1443[0], i1443[1], 0, i1442, 'shader')
  i1442.pass = i1443[2]
  return i1442
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i1446 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i1447 = data
  i1446.name = i1447[0]
  i1446.type = i1447[1]
  i1446.value = new pc.Vec4( i1447[2], i1447[3], i1447[4], i1447[5] )
  i1446.textureValue = i1447[6]
  i1446.shaderPropertyFlag = i1447[7]
  return i1446
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i1448 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i1449 = data
  i1448.name = i1449[0]
  request.r(i1449[1], i1449[2], 0, i1448, 'texture')
  i1448.aabb = i1449[3]
  i1448.vertices = i1449[4]
  i1448.triangles = i1449[5]
  i1448.textureRect = UnityEngine.Rect.MinMaxRect(i1449[6], i1449[7], i1449[8], i1449[9])
  i1448.packedRect = UnityEngine.Rect.MinMaxRect(i1449[10], i1449[11], i1449[12], i1449[13])
  i1448.border = new pc.Vec4( i1449[14], i1449[15], i1449[16], i1449[17] )
  i1448.transparency = i1449[18]
  i1448.bounds = i1449[19]
  i1448.pixelsPerUnit = i1449[20]
  i1448.textureWidth = i1449[21]
  i1448.textureHeight = i1449[22]
  i1448.nativeSize = new pc.Vec2( i1449[23], i1449[24] )
  i1448.pivot = new pc.Vec2( i1449[25], i1449[26] )
  i1448.textureRectOffset = new pc.Vec2( i1449[27], i1449[28] )
  return i1448
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i1450 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i1451 = data
  i1450.name = i1451[0]
  return i1450
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i1452 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i1453 = data
  i1452.name = i1453[0]
  i1452.wrapMode = i1453[1]
  i1452.isLooping = !!i1453[2]
  i1452.length = i1453[3]
  var i1455 = i1453[4]
  var i1454 = []
  for(var i = 0; i < i1455.length; i += 1) {
    i1454.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i1455[i + 0]) );
  }
  i1452.curves = i1454
  var i1457 = i1453[5]
  var i1456 = []
  for(var i = 0; i < i1457.length; i += 1) {
    i1456.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i1457[i + 0]) );
  }
  i1452.events = i1456
  i1452.halfPrecision = !!i1453[6]
  i1452._frameRate = i1453[7]
  i1452.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i1453[8], i1452.localBounds)
  i1452.hasMuscleCurves = !!i1453[9]
  var i1459 = i1453[10]
  var i1458 = []
  for(var i = 0; i < i1459.length; i += 1) {
    i1458.push( i1459[i + 0] );
  }
  i1452.clipMuscleConstant = i1458
  i1452.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i1453[11], i1452.clipBindingConstant)
  return i1452
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i1462 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i1463 = data
  i1462.path = i1463[0]
  i1462.hash = i1463[1]
  i1462.componentType = i1463[2]
  i1462.property = i1463[3]
  i1462.keys = i1463[4]
  var i1465 = i1463[5]
  var i1464 = []
  for(var i = 0; i < i1465.length; i += 1) {
    i1464.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i1465[i + 0]) );
  }
  i1462.objectReferenceKeys = i1464
  return i1462
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i1468 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i1469 = data
  i1468.time = i1469[0]
  request.r(i1469[1], i1469[2], 0, i1468, 'value')
  return i1468
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i1472 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i1473 = data
  i1472.functionName = i1473[0]
  i1472.floatParameter = i1473[1]
  i1472.intParameter = i1473[2]
  i1472.stringParameter = i1473[3]
  request.r(i1473[4], i1473[5], 0, i1472, 'objectReferenceParameter')
  i1472.time = i1473[6]
  return i1472
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i1474 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i1475 = data
  i1474.center = new pc.Vec3( i1475[0], i1475[1], i1475[2] )
  i1474.extends = new pc.Vec3( i1475[3], i1475[4], i1475[5] )
  return i1474
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i1478 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i1479 = data
  var i1481 = i1479[0]
  var i1480 = []
  for(var i = 0; i < i1481.length; i += 1) {
    i1480.push( i1481[i + 0] );
  }
  i1478.genericBindings = i1480
  var i1483 = i1479[1]
  var i1482 = []
  for(var i = 0; i < i1483.length; i += 1) {
    i1482.push( i1483[i + 0] );
  }
  i1478.pptrCurveMapping = i1482
  return i1478
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i1484 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i1485 = data
  i1484.name = i1485[0]
  i1484.ascent = i1485[1]
  i1484.originalLineHeight = i1485[2]
  i1484.fontSize = i1485[3]
  var i1487 = i1485[4]
  var i1486 = []
  for(var i = 0; i < i1487.length; i += 1) {
    i1486.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i1487[i + 0]) );
  }
  i1484.characterInfo = i1486
  request.r(i1485[5], i1485[6], 0, i1484, 'texture')
  i1484.originalFontSize = i1485[7]
  return i1484
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i1490 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i1491 = data
  i1490.index = i1491[0]
  i1490.advance = i1491[1]
  i1490.bearing = i1491[2]
  i1490.glyphWidth = i1491[3]
  i1490.glyphHeight = i1491[4]
  i1490.minX = i1491[5]
  i1490.maxX = i1491[6]
  i1490.minY = i1491[7]
  i1490.maxY = i1491[8]
  i1490.uvBottomLeftX = i1491[9]
  i1490.uvBottomLeftY = i1491[10]
  i1490.uvBottomRightX = i1491[11]
  i1490.uvBottomRightY = i1491[12]
  i1490.uvTopLeftX = i1491[13]
  i1490.uvTopLeftY = i1491[14]
  i1490.uvTopRightX = i1491[15]
  i1490.uvTopRightY = i1491[16]
  return i1490
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i1492 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i1493 = data
  i1492.name = i1493[0]
  var i1495 = i1493[1]
  var i1494 = []
  for(var i = 0; i < i1495.length; i += 1) {
    i1494.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i1495[i + 0]) );
  }
  i1492.layers = i1494
  var i1497 = i1493[2]
  var i1496 = []
  for(var i = 0; i < i1497.length; i += 1) {
    i1496.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i1497[i + 0]) );
  }
  i1492.parameters = i1496
  i1492.animationClips = i1493[3]
  i1492.avatarUnsupported = i1493[4]
  return i1492
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i1500 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i1501 = data
  i1500.name = i1501[0]
  i1500.defaultWeight = i1501[1]
  i1500.blendingMode = i1501[2]
  i1500.avatarMask = i1501[3]
  i1500.syncedLayerIndex = i1501[4]
  i1500.syncedLayerAffectsTiming = !!i1501[5]
  i1500.syncedLayers = i1501[6]
  i1500.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1501[7], i1500.stateMachine)
  return i1500
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i1502 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i1503 = data
  i1502.id = i1503[0]
  i1502.name = i1503[1]
  i1502.path = i1503[2]
  var i1505 = i1503[3]
  var i1504 = []
  for(var i = 0; i < i1505.length; i += 1) {
    i1504.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i1505[i + 0]) );
  }
  i1502.states = i1504
  var i1507 = i1503[4]
  var i1506 = []
  for(var i = 0; i < i1507.length; i += 1) {
    i1506.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1507[i + 0]) );
  }
  i1502.machines = i1506
  var i1509 = i1503[5]
  var i1508 = []
  for(var i = 0; i < i1509.length; i += 1) {
    i1508.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1509[i + 0]) );
  }
  i1502.entryStateTransitions = i1508
  var i1511 = i1503[6]
  var i1510 = []
  for(var i = 0; i < i1511.length; i += 1) {
    i1510.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1511[i + 0]) );
  }
  i1502.exitStateTransitions = i1510
  var i1513 = i1503[7]
  var i1512 = []
  for(var i = 0; i < i1513.length; i += 1) {
    i1512.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1513[i + 0]) );
  }
  i1502.anyStateTransitions = i1512
  i1502.defaultStateId = i1503[8]
  return i1502
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i1516 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i1517 = data
  i1516.id = i1517[0]
  i1516.name = i1517[1]
  i1516.cycleOffset = i1517[2]
  i1516.cycleOffsetParameter = i1517[3]
  i1516.cycleOffsetParameterActive = !!i1517[4]
  i1516.mirror = !!i1517[5]
  i1516.mirrorParameter = i1517[6]
  i1516.mirrorParameterActive = !!i1517[7]
  i1516.motionId = i1517[8]
  i1516.nameHash = i1517[9]
  i1516.fullPathHash = i1517[10]
  i1516.speed = i1517[11]
  i1516.speedParameter = i1517[12]
  i1516.speedParameterActive = !!i1517[13]
  i1516.tag = i1517[14]
  i1516.tagHash = i1517[15]
  i1516.writeDefaultValues = !!i1517[16]
  var i1519 = i1517[17]
  var i1518 = []
  for(var i = 0; i < i1519.length; i += 2) {
  request.r(i1519[i + 0], i1519[i + 1], 2, i1518, '')
  }
  i1516.behaviours = i1518
  var i1521 = i1517[18]
  var i1520 = []
  for(var i = 0; i < i1521.length; i += 1) {
    i1520.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1521[i + 0]) );
  }
  i1516.transitions = i1520
  return i1516
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i1526 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i1527 = data
  i1526.fullPath = i1527[0]
  i1526.canTransitionToSelf = !!i1527[1]
  i1526.duration = i1527[2]
  i1526.exitTime = i1527[3]
  i1526.hasExitTime = !!i1527[4]
  i1526.hasFixedDuration = !!i1527[5]
  i1526.interruptionSource = i1527[6]
  i1526.offset = i1527[7]
  i1526.orderedInterruption = !!i1527[8]
  i1526.destinationStateId = i1527[9]
  i1526.isExit = !!i1527[10]
  i1526.mute = !!i1527[11]
  i1526.solo = !!i1527[12]
  var i1529 = i1527[13]
  var i1528 = []
  for(var i = 0; i < i1529.length; i += 1) {
    i1528.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1529[i + 0]) );
  }
  i1526.conditions = i1528
  return i1526
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i1532 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i1533 = data
  i1532.mode = i1533[0]
  i1532.parameter = i1533[1]
  i1532.threshold = i1533[2]
  return i1532
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i1538 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i1539 = data
  i1538.destinationStateId = i1539[0]
  i1538.isExit = !!i1539[1]
  i1538.mute = !!i1539[2]
  i1538.solo = !!i1539[3]
  var i1541 = i1539[4]
  var i1540 = []
  for(var i = 0; i < i1541.length; i += 1) {
    i1540.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1541[i + 0]) );
  }
  i1538.conditions = i1540
  return i1538
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i1544 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i1545 = data
  i1544.defaultBool = !!i1545[0]
  i1544.defaultFloat = i1545[1]
  i1544.defaultInt = i1545[2]
  i1544.name = i1545[3]
  i1544.nameHash = i1545[4]
  i1544.type = i1545[5]
  return i1544
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i1546 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i1547 = data
  i1546.name = i1547[0]
  i1546.bytes64 = i1547[1]
  i1546.data = i1547[2]
  return i1546
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i1548 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i1549 = data
  i1548.normalStyle = i1549[0]
  i1548.normalSpacingOffset = i1549[1]
  i1548.boldStyle = i1549[2]
  i1548.boldSpacing = i1549[3]
  i1548.italicStyle = i1549[4]
  i1548.tabSize = i1549[5]
  request.r(i1549[6], i1549[7], 0, i1548, 'atlas')
  i1548.m_SourceFontFileGUID = i1549[8]
  i1548.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i1549[9], i1548.m_CreationSettings)
  request.r(i1549[10], i1549[11], 0, i1548, 'm_SourceFontFile')
  i1548.m_SourceFontFilePath = i1549[12]
  i1548.m_AtlasPopulationMode = i1549[13]
  i1548.InternalDynamicOS = !!i1549[14]
  var i1551 = i1549[15]
  var i1550 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i1551.length; i += 1) {
    i1550.add(request.d('UnityEngine.TextCore.Glyph', i1551[i + 0]));
  }
  i1548.m_GlyphTable = i1550
  var i1553 = i1549[16]
  var i1552 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i1553.length; i += 1) {
    i1552.add(request.d('TMPro.TMP_Character', i1553[i + 0]));
  }
  i1548.m_CharacterTable = i1552
  var i1555 = i1549[17]
  var i1554 = []
  for(var i = 0; i < i1555.length; i += 2) {
  request.r(i1555[i + 0], i1555[i + 1], 2, i1554, '')
  }
  i1548.m_AtlasTextures = i1554
  i1548.m_AtlasTextureIndex = i1549[18]
  i1548.m_IsMultiAtlasTexturesEnabled = !!i1549[19]
  i1548.m_GetFontFeatures = !!i1549[20]
  i1548.m_ClearDynamicDataOnBuild = !!i1549[21]
  i1548.m_AtlasWidth = i1549[22]
  i1548.m_AtlasHeight = i1549[23]
  i1548.m_AtlasPadding = i1549[24]
  i1548.m_AtlasRenderMode = i1549[25]
  var i1557 = i1549[26]
  var i1556 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1557.length; i += 1) {
    i1556.add(request.d('UnityEngine.TextCore.GlyphRect', i1557[i + 0]));
  }
  i1548.m_UsedGlyphRects = i1556
  var i1559 = i1549[27]
  var i1558 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1559.length; i += 1) {
    i1558.add(request.d('UnityEngine.TextCore.GlyphRect', i1559[i + 0]));
  }
  i1548.m_FreeGlyphRects = i1558
  i1548.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i1549[28], i1548.m_FontFeatureTable)
  i1548.m_ShouldReimportFontFeatures = !!i1549[29]
  var i1561 = i1549[30]
  var i1560 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1561.length; i += 2) {
  request.r(i1561[i + 0], i1561[i + 1], 1, i1560, '')
  }
  i1548.m_FallbackFontAssetTable = i1560
  var i1563 = i1549[31]
  var i1562 = []
  for(var i = 0; i < i1563.length; i += 1) {
    i1562.push( request.d('TMPro.TMP_FontWeightPair', i1563[i + 0]) );
  }
  i1548.m_FontWeightTable = i1562
  var i1565 = i1549[32]
  var i1564 = []
  for(var i = 0; i < i1565.length; i += 1) {
    i1564.push( request.d('TMPro.TMP_FontWeightPair', i1565[i + 0]) );
  }
  i1548.fontWeights = i1564
  i1548.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i1549[33], i1548.m_fontInfo)
  var i1567 = i1549[34]
  var i1566 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i1567.length; i += 1) {
    i1566.add(request.d('TMPro.TMP_Glyph', i1567[i + 0]));
  }
  i1548.m_glyphInfoList = i1566
  i1548.m_KerningTable = request.d('TMPro.KerningTable', i1549[35], i1548.m_KerningTable)
  var i1569 = i1549[36]
  var i1568 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1569.length; i += 2) {
  request.r(i1569[i + 0], i1569[i + 1], 1, i1568, '')
  }
  i1548.fallbackFontAssets = i1568
  i1548.m_Version = i1549[37]
  i1548.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1549[38], i1548.m_FaceInfo)
  request.r(i1549[39], i1549[40], 0, i1548, 'm_Material')
  return i1548
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i1570 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i1571 = data
  i1570.sourceFontFileName = i1571[0]
  i1570.sourceFontFileGUID = i1571[1]
  i1570.faceIndex = i1571[2]
  i1570.pointSizeSamplingMode = i1571[3]
  i1570.pointSize = i1571[4]
  i1570.padding = i1571[5]
  i1570.paddingMode = i1571[6]
  i1570.packingMode = i1571[7]
  i1570.atlasWidth = i1571[8]
  i1570.atlasHeight = i1571[9]
  i1570.characterSetSelectionMode = i1571[10]
  i1570.characterSequence = i1571[11]
  i1570.referencedFontAssetGUID = i1571[12]
  i1570.referencedTextAssetGUID = i1571[13]
  i1570.fontStyle = i1571[14]
  i1570.fontStyleModifier = i1571[15]
  i1570.renderMode = i1571[16]
  i1570.includeFontFeatures = !!i1571[17]
  return i1570
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i1574 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i1575 = data
  i1574.m_Index = i1575[0]
  i1574.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1575[1], i1574.m_Metrics)
  i1574.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1575[2], i1574.m_GlyphRect)
  i1574.m_Scale = i1575[3]
  i1574.m_AtlasIndex = i1575[4]
  i1574.m_ClassDefinitionType = i1575[5]
  return i1574
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i1576 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i1577 = data
  i1576.m_Width = i1577[0]
  i1576.m_Height = i1577[1]
  i1576.m_HorizontalBearingX = i1577[2]
  i1576.m_HorizontalBearingY = i1577[3]
  i1576.m_HorizontalAdvance = i1577[4]
  return i1576
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i1578 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i1579 = data
  i1578.m_X = i1579[0]
  i1578.m_Y = i1579[1]
  i1578.m_Width = i1579[2]
  i1578.m_Height = i1579[3]
  return i1578
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i1582 = root || request.c( 'TMPro.TMP_Character' )
  var i1583 = data
  i1582.m_ElementType = i1583[0]
  i1582.m_Unicode = i1583[1]
  i1582.m_GlyphIndex = i1583[2]
  i1582.m_Scale = i1583[3]
  return i1582
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i1588 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i1589 = data
  var i1591 = i1589[0]
  var i1590 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i1591.length; i += 1) {
    i1590.add(request.d('TMPro.MultipleSubstitutionRecord', i1591[i + 0]));
  }
  i1588.m_MultipleSubstitutionRecords = i1590
  var i1593 = i1589[1]
  var i1592 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i1593.length; i += 1) {
    i1592.add(request.d('TMPro.LigatureSubstitutionRecord', i1593[i + 0]));
  }
  i1588.m_LigatureSubstitutionRecords = i1592
  var i1595 = i1589[2]
  var i1594 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i1595.length; i += 1) {
    i1594.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i1595[i + 0]));
  }
  i1588.m_GlyphPairAdjustmentRecords = i1594
  var i1597 = i1589[3]
  var i1596 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i1597.length; i += 1) {
    i1596.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i1597[i + 0]));
  }
  i1588.m_MarkToBaseAdjustmentRecords = i1596
  var i1599 = i1589[4]
  var i1598 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i1599.length; i += 1) {
    i1598.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i1599[i + 0]));
  }
  i1588.m_MarkToMarkAdjustmentRecords = i1598
  return i1588
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i1602 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i1603 = data
  i1602.m_TargetGlyphID = i1603[0]
  i1602.m_SubstituteGlyphIDs = i1603[1]
  return i1602
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i1606 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i1607 = data
  i1606.m_ComponentGlyphIDs = i1607[0]
  i1606.m_LigatureGlyphID = i1607[1]
  return i1606
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i1610 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i1611 = data
  i1610.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1611[0], i1610.m_FirstAdjustmentRecord)
  i1610.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1611[1], i1610.m_SecondAdjustmentRecord)
  i1610.m_FeatureLookupFlags = i1611[2]
  return i1610
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i1614 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i1615 = data
  i1614.m_BaseGlyphID = i1615[0]
  i1614.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1615[1], i1614.m_BaseGlyphAnchorPoint)
  i1614.m_MarkGlyphID = i1615[2]
  i1614.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1615[3], i1614.m_MarkPositionAdjustment)
  return i1614
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i1618 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i1619 = data
  i1618.m_BaseMarkGlyphID = i1619[0]
  i1618.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1619[1], i1618.m_BaseMarkGlyphAnchorPoint)
  i1618.m_CombiningMarkGlyphID = i1619[2]
  i1618.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1619[3], i1618.m_CombiningMarkPositionAdjustment)
  return i1618
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i1624 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i1625 = data
  request.r(i1625[0], i1625[1], 0, i1624, 'regularTypeface')
  request.r(i1625[2], i1625[3], 0, i1624, 'italicTypeface')
  return i1624
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i1626 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i1627 = data
  i1626.Name = i1627[0]
  i1626.PointSize = i1627[1]
  i1626.Scale = i1627[2]
  i1626.CharacterCount = i1627[3]
  i1626.LineHeight = i1627[4]
  i1626.Baseline = i1627[5]
  i1626.Ascender = i1627[6]
  i1626.CapHeight = i1627[7]
  i1626.Descender = i1627[8]
  i1626.CenterLine = i1627[9]
  i1626.SuperscriptOffset = i1627[10]
  i1626.SubscriptOffset = i1627[11]
  i1626.SubSize = i1627[12]
  i1626.Underline = i1627[13]
  i1626.UnderlineThickness = i1627[14]
  i1626.strikethrough = i1627[15]
  i1626.strikethroughThickness = i1627[16]
  i1626.TabWidth = i1627[17]
  i1626.Padding = i1627[18]
  i1626.AtlasWidth = i1627[19]
  i1626.AtlasHeight = i1627[20]
  return i1626
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i1630 = root || request.c( 'TMPro.TMP_Glyph' )
  var i1631 = data
  i1630.id = i1631[0]
  i1630.x = i1631[1]
  i1630.y = i1631[2]
  i1630.width = i1631[3]
  i1630.height = i1631[4]
  i1630.xOffset = i1631[5]
  i1630.yOffset = i1631[6]
  i1630.xAdvance = i1631[7]
  i1630.scale = i1631[8]
  return i1630
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i1632 = root || request.c( 'TMPro.KerningTable' )
  var i1633 = data
  var i1635 = i1633[0]
  var i1634 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i1635.length; i += 1) {
    i1634.add(request.d('TMPro.KerningPair', i1635[i + 0]));
  }
  i1632.kerningPairs = i1634
  return i1632
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i1638 = root || request.c( 'TMPro.KerningPair' )
  var i1639 = data
  i1638.xOffset = i1639[0]
  i1638.m_FirstGlyph = i1639[1]
  i1638.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1639[2], i1638.m_FirstGlyphAdjustments)
  i1638.m_SecondGlyph = i1639[3]
  i1638.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1639[4], i1638.m_SecondGlyphAdjustments)
  i1638.m_IgnoreSpacingAdjustments = !!i1639[5]
  return i1638
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i1640 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i1641 = data
  i1640.m_FaceIndex = i1641[0]
  i1640.m_FamilyName = i1641[1]
  i1640.m_StyleName = i1641[2]
  i1640.m_PointSize = i1641[3]
  i1640.m_Scale = i1641[4]
  i1640.m_UnitsPerEM = i1641[5]
  i1640.m_LineHeight = i1641[6]
  i1640.m_AscentLine = i1641[7]
  i1640.m_CapLine = i1641[8]
  i1640.m_MeanLine = i1641[9]
  i1640.m_Baseline = i1641[10]
  i1640.m_DescentLine = i1641[11]
  i1640.m_SuperscriptOffset = i1641[12]
  i1640.m_SuperscriptSize = i1641[13]
  i1640.m_SubscriptOffset = i1641[14]
  i1640.m_SubscriptSize = i1641[15]
  i1640.m_UnderlineOffset = i1641[16]
  i1640.m_UnderlineThickness = i1641[17]
  i1640.m_StrikethroughOffset = i1641[18]
  i1640.m_StrikethroughThickness = i1641[19]
  i1640.m_TabWidth = i1641[20]
  return i1640
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i1642 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i1643 = data
  i1642.m_GlyphIndex = i1643[0]
  i1642.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i1643[1], i1642.m_GlyphValueRecord)
  return i1642
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i1644 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i1645 = data
  i1644.m_XPlacement = i1645[0]
  i1644.m_YPlacement = i1645[1]
  i1644.m_XAdvance = i1645[2]
  i1644.m_YAdvance = i1645[3]
  return i1644
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i1646 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i1647 = data
  i1646.m_XCoordinate = i1647[0]
  i1646.m_YCoordinate = i1647[1]
  return i1646
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i1648 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i1649 = data
  i1648.m_XPositionAdjustment = i1649[0]
  i1648.m_YPositionAdjustment = i1649[1]
  return i1648
}

Deserializers["Sandbox.Ragdoll.RagdollConfig"] = function (request, data, root) {
  var i1650 = root || request.c( 'Sandbox.Ragdoll.RagdollConfig' )
  var i1651 = data
  i1650.MaxBalanceGain = i1651[0]
  i1650.BalanceGainRamp = i1651[1]
  i1650.SleepTiltTolerance = i1651[2]
  i1650.SpawnLimbTorque = i1651[3]
  i1650.GravityScale = i1651[4]
  i1650.NeckAngleMin = i1651[5]
  i1650.NeckAngleMax = i1651[6]
  i1650.LegAngleLimit = i1651[7]
  return i1650
}

Deserializers["Sandbox.Character.CharacterImpactConfig"] = function (request, data, root) {
  var i1652 = root || request.c( 'Sandbox.Character.CharacterImpactConfig' )
  var i1653 = data
  i1652.MinTorsoImpulse = i1653[0]
  i1652.CooldownSeconds = i1653[1]
  return i1652
}

Deserializers["Sandbox.Character.CharacterRoster"] = function (request, data, root) {
  var i1654 = root || request.c( 'Sandbox.Character.CharacterRoster' )
  var i1655 = data
  var i1657 = i1655[0]
  var i1656 = new (System.Collections.Generic.List$1(Bridge.ns('Sandbox.Character.CharacterRoster+Entry')))
  for(var i = 0; i < i1657.length; i += 1) {
    i1656.add(request.d('Sandbox.Character.CharacterRoster+Entry', i1657[i + 0]));
  }
  i1654.Entries = i1656
  return i1654
}

Deserializers["Sandbox.Character.CharacterRoster+Entry"] = function (request, data, root) {
  var i1660 = root || request.c( 'Sandbox.Character.CharacterRoster+Entry' )
  var i1661 = data
  i1660.VariantId = i1661[0]
  request.r(i1661[1], i1661[2], 0, i1660, 'HumanPrefab')
  request.r(i1661[3], i1661[4], 0, i1660, 'ZombiePrefab')
  return i1660
}

Deserializers["_Project.Scripts.Tutorial.Config.TutorialConfig"] = function (request, data, root) {
  var i1662 = root || request.c( '_Project.Scripts.Tutorial.Config.TutorialConfig' )
  var i1663 = data
  i1662.tutorialId = i1663[0]
  i1662.savePolicy = i1663[1]
  request.r(i1663[2], i1663[3], 0, i1662, 'panelPrefab')
  i1662.canvasSortingOrder = i1663[4]
  i1662.shouldBlockInput = !!i1663[5]
  i1662.blockerColor = new pc.Color(i1663[6], i1663[7], i1663[8], i1663[9])
  request.r(i1663[10], i1663[11], 0, i1662, 'holeCircleSprite')
  i1662.dimColor = new pc.Color(i1663[12], i1663[13], i1663[14], i1663[15])
  var i1665 = i1663[16]
  var i1664 = new (System.Collections.Generic.List$1(Bridge.ns('_Project.Scripts.Tutorial.Config.TutorialStepConfig')))
  for(var i = 0; i < i1665.length; i += 1) {
    i1664.add(request.d('_Project.Scripts.Tutorial.Config.TutorialStepConfig', i1665[i + 0]));
  }
  i1662.steps = i1664
  return i1662
}

Deserializers["_Project.Scripts.Tutorial.Config.TutorialStepConfig"] = function (request, data, root) {
  var i1668 = root || request.c( '_Project.Scripts.Tutorial.Config.TutorialStepConfig' )
  var i1669 = data
  i1668.instructionText = i1669[0]
  i1668.handGesture = i1669[1]
  i1668.handDragOffset = new pc.Vec2( i1669[2], i1669[3] )
  i1668.holePadding = new pc.Vec2( i1669[4], i1669[5] )
  i1668.holeWorldSize = new pc.Vec2( i1669[6], i1669[7] )
  i1668.worldPoint = new pc.Vec2( i1669[8], i1669[9] )
  i1668.shouldDimBackground = !!i1669[10]
  i1668.isHoleCircular = !!i1669[11]
  i1668.analyticsId = i1669[12]
  return i1668
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i1670 = root || request.c( 'TMPro.TMP_Settings' )
  var i1671 = data
  i1670.assetVersion = i1671[0]
  i1670.m_TextWrappingMode = i1671[1]
  i1670.m_enableKerning = !!i1671[2]
  var i1673 = i1671[3]
  var i1672 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i1673.length; i += 1) {
    i1672.add(i1673[i + 0]);
  }
  i1670.m_ActiveFontFeatures = i1672
  i1670.m_enableExtraPadding = !!i1671[4]
  i1670.m_enableTintAllSprites = !!i1671[5]
  i1670.m_enableParseEscapeCharacters = !!i1671[6]
  i1670.m_EnableRaycastTarget = !!i1671[7]
  i1670.m_GetFontFeaturesAtRuntime = !!i1671[8]
  i1670.m_missingGlyphCharacter = i1671[9]
  i1670.m_ClearDynamicDataOnBuild = !!i1671[10]
  i1670.m_warningsDisabled = !!i1671[11]
  request.r(i1671[12], i1671[13], 0, i1670, 'm_defaultFontAsset')
  i1670.m_defaultFontAssetPath = i1671[14]
  i1670.m_defaultFontSize = i1671[15]
  i1670.m_defaultAutoSizeMinRatio = i1671[16]
  i1670.m_defaultAutoSizeMaxRatio = i1671[17]
  i1670.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i1671[18], i1671[19] )
  i1670.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i1671[20], i1671[21] )
  i1670.m_autoSizeTextContainer = !!i1671[22]
  i1670.m_IsTextObjectScaleStatic = !!i1671[23]
  var i1675 = i1671[24]
  var i1674 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1675.length; i += 2) {
  request.r(i1675[i + 0], i1675[i + 1], 1, i1674, '')
  }
  i1670.m_fallbackFontAssets = i1674
  i1670.m_matchMaterialPreset = !!i1671[25]
  i1670.m_HideSubTextObjects = !!i1671[26]
  request.r(i1671[27], i1671[28], 0, i1670, 'm_defaultSpriteAsset')
  i1670.m_defaultSpriteAssetPath = i1671[29]
  i1670.m_enableEmojiSupport = !!i1671[30]
  i1670.m_MissingCharacterSpriteUnicode = i1671[31]
  var i1677 = i1671[32]
  var i1676 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i1677.length; i += 2) {
  request.r(i1677[i + 0], i1677[i + 1], 1, i1676, '')
  }
  i1670.m_EmojiFallbackTextAssets = i1676
  i1670.m_defaultColorGradientPresetsPath = i1671[33]
  request.r(i1671[34], i1671[35], 0, i1670, 'm_defaultStyleSheet')
  i1670.m_StyleSheetsResourcePath = i1671[36]
  request.r(i1671[37], i1671[38], 0, i1670, 'm_leadingCharacters')
  request.r(i1671[39], i1671[40], 0, i1670, 'm_followingCharacters')
  i1670.m_UseModernHangulLineBreakingRules = !!i1671[41]
  return i1670
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i1680 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i1681 = data
  request.r(i1681[0], i1681[1], 0, i1680, 'spriteSheet')
  var i1683 = i1681[2]
  var i1682 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i1683.length; i += 1) {
    i1682.add(request.d('TMPro.TMP_Sprite', i1683[i + 0]));
  }
  i1680.spriteInfoList = i1682
  var i1685 = i1681[3]
  var i1684 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i1685.length; i += 2) {
  request.r(i1685[i + 0], i1685[i + 1], 1, i1684, '')
  }
  i1680.fallbackSpriteAssets = i1684
  var i1687 = i1681[4]
  var i1686 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i1687.length; i += 1) {
    i1686.add(request.d('TMPro.TMP_SpriteCharacter', i1687[i + 0]));
  }
  i1680.m_SpriteCharacterTable = i1686
  var i1689 = i1681[5]
  var i1688 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i1689.length; i += 1) {
    i1688.add(request.d('TMPro.TMP_SpriteGlyph', i1689[i + 0]));
  }
  i1680.m_GlyphTable = i1688
  i1680.m_Version = i1681[6]
  i1680.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1681[7], i1680.m_FaceInfo)
  request.r(i1681[8], i1681[9], 0, i1680, 'm_Material')
  return i1680
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i1692 = root || request.c( 'TMPro.TMP_Sprite' )
  var i1693 = data
  i1692.name = i1693[0]
  i1692.hashCode = i1693[1]
  i1692.unicode = i1693[2]
  i1692.pivot = new pc.Vec2( i1693[3], i1693[4] )
  request.r(i1693[5], i1693[6], 0, i1692, 'sprite')
  i1692.id = i1693[7]
  i1692.x = i1693[8]
  i1692.y = i1693[9]
  i1692.width = i1693[10]
  i1692.height = i1693[11]
  i1692.xOffset = i1693[12]
  i1692.yOffset = i1693[13]
  i1692.xAdvance = i1693[14]
  i1692.scale = i1693[15]
  return i1692
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i1698 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i1699 = data
  i1698.m_Name = i1699[0]
  i1698.m_ElementType = i1699[1]
  i1698.m_Unicode = i1699[2]
  i1698.m_GlyphIndex = i1699[3]
  i1698.m_Scale = i1699[4]
  return i1698
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i1702 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i1703 = data
  request.r(i1703[0], i1703[1], 0, i1702, 'sprite')
  i1702.m_Index = i1703[2]
  i1702.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1703[3], i1702.m_Metrics)
  i1702.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1703[4], i1702.m_GlyphRect)
  i1702.m_Scale = i1703[5]
  i1702.m_AtlasIndex = i1703[6]
  i1702.m_ClassDefinitionType = i1703[7]
  return i1702
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i1704 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i1705 = data
  var i1707 = i1705[0]
  var i1706 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i1707.length; i += 1) {
    i1706.add(request.d('TMPro.TMP_Style', i1707[i + 0]));
  }
  i1704.m_StyleList = i1706
  return i1704
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i1710 = root || request.c( 'TMPro.TMP_Style' )
  var i1711 = data
  i1710.m_Name = i1711[0]
  i1710.m_HashCode = i1711[1]
  i1710.m_OpeningDefinition = i1711[2]
  i1710.m_ClosingDefinition = i1711[3]
  i1710.m_OpeningTagArray = i1711[4]
  i1710.m_ClosingTagArray = i1711[5]
  return i1710
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1712 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1713 = data
  var i1715 = i1713[0]
  var i1714 = []
  for(var i = 0; i < i1715.length; i += 1) {
    i1714.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1715[i + 0]) );
  }
  i1712.files = i1714
  i1712.componentToPrefabIds = i1713[1]
  return i1712
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1718 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1719 = data
  i1718.path = i1719[0]
  request.r(i1719[1], i1719[2], 0, i1718, 'unityObject')
  return i1718
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1720 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1721 = data
  var i1723 = i1721[0]
  var i1722 = []
  for(var i = 0; i < i1723.length; i += 1) {
    i1722.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1723[i + 0]) );
  }
  i1720.scriptsExecutionOrder = i1722
  var i1725 = i1721[1]
  var i1724 = []
  for(var i = 0; i < i1725.length; i += 1) {
    i1724.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1725[i + 0]) );
  }
  i1720.sortingLayers = i1724
  var i1727 = i1721[2]
  var i1726 = []
  for(var i = 0; i < i1727.length; i += 1) {
    i1726.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1727[i + 0]) );
  }
  i1720.cullingLayers = i1726
  i1720.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1721[3], i1720.timeSettings)
  i1720.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1721[4], i1720.physicsSettings)
  i1720.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1721[5], i1720.physics2DSettings)
  i1720.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1721[6], i1720.qualitySettings)
  i1720.enableRealtimeShadows = !!i1721[7]
  i1720.enableAutoInstancing = !!i1721[8]
  i1720.enableStaticBatching = !!i1721[9]
  i1720.enableDynamicBatching = !!i1721[10]
  i1720.usePreservativeDynamicBatching = !!i1721[11]
  i1720.lightmapEncodingQuality = i1721[12]
  i1720.desiredColorSpace = i1721[13]
  var i1729 = i1721[14]
  var i1728 = []
  for(var i = 0; i < i1729.length; i += 1) {
    i1728.push( i1729[i + 0] );
  }
  i1720.allTags = i1728
  return i1720
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1732 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1733 = data
  i1732.name = i1733[0]
  i1732.value = i1733[1]
  return i1732
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1736 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1737 = data
  i1736.id = i1737[0]
  i1736.name = i1737[1]
  i1736.value = i1737[2]
  return i1736
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1740 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1741 = data
  i1740.id = i1741[0]
  i1740.name = i1741[1]
  return i1740
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1742 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1743 = data
  i1742.fixedDeltaTime = i1743[0]
  i1742.maximumDeltaTime = i1743[1]
  i1742.timeScale = i1743[2]
  i1742.maximumParticleTimestep = i1743[3]
  return i1742
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1744 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1745 = data
  i1744.gravity = new pc.Vec3( i1745[0], i1745[1], i1745[2] )
  i1744.defaultSolverIterations = i1745[3]
  i1744.bounceThreshold = i1745[4]
  i1744.autoSyncTransforms = !!i1745[5]
  i1744.autoSimulation = !!i1745[6]
  var i1747 = i1745[7]
  var i1746 = []
  for(var i = 0; i < i1747.length; i += 1) {
    i1746.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1747[i + 0]) );
  }
  i1744.collisionMatrix = i1746
  return i1744
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1750 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1751 = data
  i1750.enabled = !!i1751[0]
  i1750.layerId = i1751[1]
  i1750.otherLayerId = i1751[2]
  return i1750
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1752 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1753 = data
  request.r(i1753[0], i1753[1], 0, i1752, 'material')
  i1752.gravity = new pc.Vec2( i1753[2], i1753[3] )
  i1752.positionIterations = i1753[4]
  i1752.velocityIterations = i1753[5]
  i1752.velocityThreshold = i1753[6]
  i1752.maxLinearCorrection = i1753[7]
  i1752.maxAngularCorrection = i1753[8]
  i1752.maxTranslationSpeed = i1753[9]
  i1752.maxRotationSpeed = i1753[10]
  i1752.baumgarteScale = i1753[11]
  i1752.baumgarteTOIScale = i1753[12]
  i1752.timeToSleep = i1753[13]
  i1752.linearSleepTolerance = i1753[14]
  i1752.angularSleepTolerance = i1753[15]
  i1752.defaultContactOffset = i1753[16]
  i1752.autoSimulation = !!i1753[17]
  i1752.queriesHitTriggers = !!i1753[18]
  i1752.queriesStartInColliders = !!i1753[19]
  i1752.callbacksOnDisable = !!i1753[20]
  i1752.reuseCollisionCallbacks = !!i1753[21]
  i1752.autoSyncTransforms = !!i1753[22]
  var i1755 = i1753[23]
  var i1754 = []
  for(var i = 0; i < i1755.length; i += 1) {
    i1754.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1755[i + 0]) );
  }
  i1752.collisionMatrix = i1754
  return i1752
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1758 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1759 = data
  i1758.enabled = !!i1759[0]
  i1758.layerId = i1759[1]
  i1758.otherLayerId = i1759[2]
  return i1758
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1760 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1761 = data
  var i1763 = i1761[0]
  var i1762 = []
  for(var i = 0; i < i1763.length; i += 1) {
    i1762.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1763[i + 0]) );
  }
  i1760.qualityLevels = i1762
  var i1765 = i1761[1]
  var i1764 = []
  for(var i = 0; i < i1765.length; i += 1) {
    i1764.push( i1765[i + 0] );
  }
  i1760.names = i1764
  i1760.shadows = i1761[2]
  i1760.anisotropicFiltering = i1761[3]
  i1760.antiAliasing = i1761[4]
  i1760.lodBias = i1761[5]
  i1760.shadowCascades = i1761[6]
  i1760.shadowDistance = i1761[7]
  i1760.shadowmaskMode = i1761[8]
  i1760.shadowProjection = i1761[9]
  i1760.shadowResolution = i1761[10]
  i1760.softParticles = !!i1761[11]
  i1760.softVegetation = !!i1761[12]
  i1760.activeColorSpace = i1761[13]
  i1760.desiredColorSpace = i1761[14]
  i1760.masterTextureLimit = i1761[15]
  i1760.maxQueuedFrames = i1761[16]
  i1760.particleRaycastBudget = i1761[17]
  i1760.pixelLightCount = i1761[18]
  i1760.realtimeReflectionProbes = !!i1761[19]
  i1760.shadowCascade2Split = i1761[20]
  i1760.shadowCascade4Split = new pc.Vec3( i1761[21], i1761[22], i1761[23] )
  i1760.streamingMipmapsActive = !!i1761[24]
  i1760.vSyncCount = i1761[25]
  i1760.asyncUploadBufferSize = i1761[26]
  i1760.asyncUploadTimeSlice = i1761[27]
  i1760.billboardsFaceCameraPosition = !!i1761[28]
  i1760.shadowNearPlaneOffset = i1761[29]
  i1760.streamingMipmapsMemoryBudget = i1761[30]
  i1760.maximumLODLevel = i1761[31]
  i1760.streamingMipmapsAddAllCameras = !!i1761[32]
  i1760.streamingMipmapsMaxLevelReduction = i1761[33]
  i1760.streamingMipmapsRenderersPerFrame = i1761[34]
  i1760.resolutionScalingFixedDPIFactor = i1761[35]
  i1760.streamingMipmapsMaxFileIORequests = i1761[36]
  i1760.currentQualityLevel = i1761[37]
  return i1760
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i1768 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i1769 = data
  request.r(i1769[0], i1769[1], 0, i1768, 'm_ObjectArgument')
  i1768.m_ObjectArgumentAssemblyTypeName = i1769[2]
  i1768.m_IntArgument = i1769[3]
  i1768.m_FloatArgument = i1769[4]
  i1768.m_StringArgument = i1769[5]
  i1768.m_BoolArgument = !!i1769[6]
  return i1768
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i1770 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i1771 = data
  i1770.xPlacement = i1771[0]
  i1770.yPlacement = i1771[1]
  i1770.xAdvance = i1771[2]
  i1770.yAdvance = i1771[3]
  return i1770
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystem":{"main":0,"colorBySpeed":1,"colorOverLifetime":2,"emission":3,"rotationBySpeed":4,"rotationOverLifetime":5,"shape":6,"sizeBySpeed":7,"sizeOverLifetime":8,"textureSheetAnimation":9,"velocityOverLifetime":10,"noise":11,"inheritVelocity":12,"forceOverLifetime":13,"limitVelocityOverLifetime":14,"useAutoRandomSeed":15,"randomSeed":16},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule":{"duration":0,"loop":1,"prewarm":2,"startDelay":3,"startLifetime":4,"startSpeed":5,"startSize3D":6,"startSizeX":7,"startSizeY":8,"startSizeZ":9,"startRotation3D":10,"startRotationX":11,"startRotationY":12,"startRotationZ":13,"startColor":14,"gravityModifier":15,"simulationSpace":16,"customSimulationSpace":17,"simulationSpeed":19,"useUnscaledTime":20,"scalingMode":21,"playOnAwake":22,"maxParticles":23,"emitterVelocityMode":24,"stopAction":25},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve":{"mode":0,"curveMin":1,"curveMax":2,"curveMultiplier":3,"constantMin":4,"constantMax":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient":{"mode":0,"gradientMin":1,"gradientMax":2,"colorMin":3,"colorMax":7},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient":{"mode":0,"colorKeys":1,"alphaKeys":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule":{"enabled":0,"color":1,"range":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey":{"color":0,"time":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey":{"alpha":0,"time":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule":{"enabled":0,"color":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule":{"enabled":0,"rateOverTime":1,"rateOverDistance":2,"bursts":3},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst":{"count":0,"cycleCount":1,"minCount":2,"maxCount":3,"repeatInterval":4,"time":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule":{"enabled":0,"shapeType":1,"randomDirectionAmount":2,"sphericalDirectionAmount":3,"randomPositionAmount":4,"alignToDirection":5,"radius":6,"radiusMode":7,"radiusSpread":8,"radiusSpeed":9,"radiusThickness":10,"angle":11,"length":12,"boxThickness":13,"meshShapeType":16,"mesh":17,"meshRenderer":19,"skinnedMeshRenderer":21,"useMeshMaterialIndex":23,"meshMaterialIndex":24,"useMeshColors":25,"normalOffset":26,"arc":27,"arcMode":28,"arcSpread":29,"arcSpeed":30,"donutRadius":31,"position":32,"rotation":35,"scale":38},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule":{"enabled":0,"mode":1,"animation":2,"numTilesX":3,"numTilesY":4,"useRandomRow":5,"frameOverTime":6,"startFrame":7,"cycleCount":8,"rowIndex":9,"flipU":10,"flipV":11,"spriteCount":12,"sprites":13},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"radial":4,"speedModifier":5,"space":6,"orbitalX":7,"orbitalY":8,"orbitalZ":9,"orbitalOffsetX":10,"orbitalOffsetY":11,"orbitalOffsetZ":12},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule":{"enabled":0,"separateAxes":1,"strengthX":2,"strengthY":3,"strengthZ":4,"frequency":5,"damping":6,"octaveCount":7,"octaveMultiplier":8,"octaveScale":9,"quality":10,"scrollSpeed":11,"scrollSpeedMultiplier":12,"remapEnabled":13,"remapX":14,"remapY":15,"remapZ":16,"positionAmount":17,"rotationAmount":18,"sizeAmount":19},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule":{"enabled":0,"mode":1,"curve":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"space":4,"randomized":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule":{"enabled":0,"limit":1,"limitX":2,"limitY":3,"limitZ":4,"dampen":5,"separateAxes":6,"space":7,"drag":8,"multiplyDragByParticleSize":9,"multiplyDragByParticleVelocity":10},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer":{"mesh":0,"meshCount":2,"activeVertexStreamsCount":3,"alignment":4,"renderMode":5,"sortMode":6,"lengthScale":7,"velocityScale":8,"cameraVelocityScale":9,"normalDirection":10,"sortingFudge":11,"minParticleSize":12,"maxParticleSize":13,"pivot":14,"trailMaterial":17,"applyActiveColorSpace":19,"enabled":20,"sharedMaterial":21,"sharedMaterials":23,"receiveShadows":24,"shadowCastingMode":25,"sortingLayerID":26,"sortingOrder":27,"lightmapIndex":28,"lightmapSceneIndex":29,"lightmapScaleOffset":30,"lightProbeUsage":34,"reflectionProbeUsage":35},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Components.SortingGroup":{"sortingLayerIndex":0,"sortingOrder":1,"sortingLayerName":2,"enabled":3},"Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer":{"color":0,"sprite":4,"flipX":6,"flipY":7,"drawMode":8,"size":9,"tileMode":11,"adaptiveModeThreshold":12,"maskInteraction":13,"spriteSortPoint":14,"enabled":15,"sharedMaterial":16,"sharedMaterials":18,"receiveShadows":19,"shadowCastingMode":20,"sortingLayerID":21,"sortingOrder":22,"lightmapIndex":23,"lightmapSceneIndex":24,"lightmapScaleOffset":25,"lightProbeUsage":29,"reflectionProbeUsage":30},"Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D":{"bodyType":0,"material":1,"simulated":3,"useAutoMass":4,"mass":5,"drag":6,"angularDrag":7,"gravityScale":8,"collisionDetectionMode":9,"sleepMode":10,"constraints":11},"Luna.Unity.DTO.UnityEngine.Components.PolygonCollider2D":{"usedByComposite":0,"autoTiling":1,"points":2,"enabled":3,"isTrigger":4,"usedByEffector":5,"density":6,"offset":7,"material":9},"Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D":{"useLimits":0,"limits":1,"useMotor":2,"motor":3,"anchor":4,"connectedAnchor":6,"autoConfigureConnectedAnchor":8,"connectedBody":9,"breakForce":11,"breakTorque":12,"enableCollision":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D":{"usedByComposite":0,"autoTiling":1,"size":2,"edgeRadius":4,"enabled":5,"isTrigger":6,"usedByEffector":7,"density":8,"offset":9,"material":11},"Luna.Unity.DTO.UnityEngine.Components.Animator":{"animatorController":0,"avatar":2,"updateMode":4,"hasTransformHierarchy":5,"applyRootMotion":6,"humanBones":7,"enabled":8},"Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider2D":{"size":0,"direction":2,"enabled":3,"isTrigger":4,"usedByEffector":5,"density":6,"offset":7,"material":9},"Luna.Unity.DTO.UnityEngine.Components.TrailRenderer":{"positions":0,"positionCount":1,"time":2,"startWidth":3,"endWidth":4,"widthMultiplier":5,"autodestruct":6,"emitting":7,"numCornerVertices":8,"numCapVertices":9,"minVertexDistance":10,"colorGradient":11,"startColor":12,"endColor":16,"generateLightingData":20,"textureMode":21,"alignment":22,"widthCurve":23,"enabled":24,"sharedMaterial":25,"sharedMaterials":27,"receiveShadows":28,"shadowCastingMode":29,"sortingLayerID":30,"sortingOrder":31,"lightmapIndex":32,"lightmapSceneIndex":33,"lightmapScaleOffset":34,"lightProbeUsage":38,"reflectionProbeUsage":39},"Luna.Unity.DTO.UnityEngine.Components.CircleCollider2D":{"radius":0,"enabled":1,"isTrigger":2,"usedByEffector":3,"density":4,"offset":5,"material":7},"Luna.Unity.DTO.UnityEngine.Components.MeshFilter":{"sharedMesh":0},"Luna.Unity.DTO.UnityEngine.Components.MeshRenderer":{"additionalVertexStreams":0,"enabled":2,"sharedMaterial":3,"sharedMaterials":5,"receiveShadows":6,"shadowCastingMode":7,"sortingLayerID":8,"sortingOrder":9,"lightmapIndex":10,"lightmapSceneIndex":11,"lightmapScaleOffset":12,"lightProbeUsage":16,"reflectionProbeUsage":17},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasGroup":{"m_Alpha":0,"m_Interactable":1,"m_BlocksRaycasts":2,"m_IgnoreParentGroups":3,"enabled":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.PhysicsMaterial2D":{"name":0,"bounciness":1,"friction":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip":{"name":0,"wrapMode":1,"isLooping":2,"length":3,"curves":4,"events":5,"halfPrecision":6,"_frameRate":7,"localBounds":8,"hasMuscleCurves":9,"clipMuscleConstant":10,"clipBindingConstant":11},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve":{"path":0,"hash":1,"componentType":2,"property":3,"keys":4,"objectReferenceKeys":5},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey":{"time":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent":{"functionName":0,"floatParameter":1,"intParameter":2,"stringParameter":3,"objectReferenceParameter":4,"time":6},"Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds":{"center":0,"extends":3},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant":{"genericBindings":0,"pptrCurveMapping":1},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController":{"name":0,"layers":1,"parameters":2,"animationClips":3,"avatarUnsupported":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer":{"name":0,"defaultWeight":1,"blendingMode":2,"avatarMask":3,"syncedLayerIndex":4,"syncedLayerAffectsTiming":5,"syncedLayers":6,"stateMachine":7},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine":{"id":0,"name":1,"path":2,"states":3,"machines":4,"entryStateTransitions":5,"exitStateTransitions":6,"anyStateTransitions":7,"defaultStateId":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState":{"id":0,"name":1,"cycleOffset":2,"cycleOffsetParameter":3,"cycleOffsetParameterActive":4,"mirror":5,"mirrorParameter":6,"mirrorParameterActive":7,"motionId":8,"nameHash":9,"fullPathHash":10,"speed":11,"speedParameter":12,"speedParameterActive":13,"tag":14,"tagHash":15,"writeDefaultValues":16,"behaviours":17,"transitions":18},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition":{"fullPath":0,"canTransitionToSelf":1,"duration":2,"exitTime":3,"hasExitTime":4,"hasFixedDuration":5,"interruptionSource":6,"offset":7,"orderedInterruption":8,"destinationStateId":9,"isExit":10,"mute":11,"solo":12,"conditions":13},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition":{"mode":0,"parameter":1,"threshold":2},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition":{"destinationStateId":0,"isExit":1,"mute":2,"solo":3,"conditions":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter":{"defaultBool":0,"defaultFloat":1,"defaultInt":2,"name":3,"nameHash":4,"type":5},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"121":[122],"123":[122],"124":[122],"125":[122],"126":[122],"127":[122],"128":[129],"130":[75],"131":[132],"133":[132],"134":[132],"135":[132],"136":[132],"137":[132],"138":[20],"139":[20],"140":[20],"141":[20],"142":[20],"143":[20],"26":[20],"144":[20],"145":[20],"146":[20],"147":[20],"148":[20],"149":[20],"150":[75],"151":[52],"152":[153],"154":[153],"93":[68],"28":[8],"29":[8],"36":[33],"40":[20],"41":[40],"66":[20,18],"12":[8],"84":[87],"56":[20],"53":[20],"155":[20],"156":[68],"157":[73],"98":[97],"89":[87],"108":[68],"158":[20],"92":[100],"64":[20],"65":[20],"60":[20],"159":[75],"160":[73],"161":[18],"162":[75],"163":[164],"165":[78],"166":[93],"167":[68],"168":[52,68],"70":[68,71],"169":[68],"170":[71,68],"171":[52],"172":[71,68],"173":[68],"174":[175],"176":[175],"177":[175],"178":[68],"179":[68],"95":[93],"73":[71,68],"180":[68],"94":[93],"106":[68],"181":[68],"182":[68],"183":[68],"107":[68],"184":[68],"105":[68],"110":[68],"185":[68],"186":[71,68],"104":[68],"109":[68],"97":[68],"100":[68],"187":[71,68],"188":[68],"189":[78],"190":[78],"79":[78],"191":[78],"192":[75],"193":[75]}

Deserializers.types = ["UnityEngine.Transform","UnityEngine.ParticleSystem","UnityEngine.ParticleSystemRenderer","UnityEngine.Material","UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Rendering.SortingGroup","UnityEngine.MonoBehaviour","Sandbox.Ragdoll.Ragdoll","Sandbox.Ragdoll.RagdollConfig","Sandbox.Character.CharacterIdentity","Sandbox.Character.CharacterHandle","Sandbox.Character.CharacterImpactSensor","Sandbox.Character.CharacterImpactConfig","Sandbox.Combat.CharacterLife","Sandbox.Zombie.HumanInfection","Sandbox.Character.CharacterRoster","_Project.Scripts.Ice.CharacterIce","UnityEngine.SpriteRenderer","UnityEngine.Sprite","UnityEngine.Rigidbody2D","Sandbox.Ragdoll.RagdollPart","UnityEngine.PolygonCollider2D","UnityEngine.PhysicsMaterial2D","Sandbox.Combat.PartHealth","Sandbox.Zombie.InfectionCounter","UnityEngine.HingeJoint2D","UnityEngine.BoxCollider2D","Sandbox.Zombie.ZombieChaseAgent","Sandbox.Zombie.ZombieInfector","Sandbox.Zombie.ZombiePartContact","UnityEngine.Animator","UnityEditor.Animations.AnimatorController","Sandbox.Monster.MonsterStance","Sandbox.Monster.MonsterBrain","Sandbox.Monster.MonsterHealth","Sandbox.Monster.MonsterFistSprites","Sandbox.Monster.MonsterSounds","UnityEngine.AudioClip","UnityEngine.CapsuleCollider2D","Sandbox.Monster.MonsterPart","Sandbox.Monster.MonsterPartHealth","Sandbox.Monster.MonsterSweepEffects","UnityEngine.TrailRenderer","Sandbox.Monster.MonsterArmStretch","Sandbox.Monster.MonsterPoundEffects","Sandbox.Monster.CatnapStance","Sandbox.Monster.CatnapTail","Sandbox.Monster.CatnapTailStrip","UnityEngine.MeshFilter","Sandbox.Monster.CatnapAttackEffects","UnityEngine.CircleCollider2D","UnityEngine.MeshRenderer","_Project.Scripts.Weapon.RangedWeapon","_Project.Scripts.Weapon.BulletBody","_Project.Scripts.Weapon.MuzzleEffect","_Project.Scripts.Weapon.MeleeWeapon","_Project.Scripts.Ice.IceBulletHit","_Project.Scripts.Ricochet.RicochetPayload","_Project.Scripts.Ricochet.RicochetRound","_Project.Scripts.Bomb.BombBody","UnityEngine.GameObject","_Project.Scripts.Bomb.BombFrameBlink","_Project.Scripts.Bomb.BombTriggeredFrame","_Project.Scripts.Breakable.BreakableBody","_Project.Scripts.Breakable.BreakablePiece","Sandbox.Equipment.EquipmentBody","_Project.Scripts.World.PlacedTile","UnityEngine.RectTransform","_Project.Scripts.Tutorial.TutorialPanelView","TMPro.TextMeshProUGUI","UnityEngine.CanvasRenderer","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.Image","TMPro.TMP_FontAsset","UnityEngine.Camera","UnityEngine.AudioListener","_Project.Scripts.Bomb.CameraShake","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","Sandbox.Core.CharacterTickSystem","_Project.Scripts.Bomb.BlastQueueRunner","Sandbox.Combat.BloodFx","_Project.Scripts.World.PlacedTileGrid","Sandbox.Character.CharacterPlacementController","_Project.Scripts.World.EraseTool","UnityEngine.AudioSource","Sandbox.Interaction.PointerGestureInput","Sandbox.Interaction.DragController","_Project.Scripts.Interaction.CameraPanController","_Project.Scripts.Rope.RopeTool","_Project.Scripts.CameraRig.CameraZoomController","_Project.Scripts.CameraRig.UI.ZoomSliderInput","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","N99.Playable.N99Layout","UnityEngine.UI.ScrollRect","_Project.Scripts.Palette.UI.PaletteItemGridAdapter","_Project.Scripts.Palette.UI.PalettePanelController","UnityEngine.UI.Slider","UnityEngine.UI.Button","N99.Playable.ButtonPressEffect","N99.Playable.N99PaletteTools","UnityEngine.UI.RectMask2D","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.LayoutElement","_Project.Scripts.Interaction.CameraViewObstruction","UnityEngine.UI.Scrollbar","UnityEngine.UI.Mask","UnityEngine.CanvasGroup","N99.Playable.N99TutorialRunner","_Project.Scripts.Tutorial.Config.TutorialConfig","N99.Playable.N99EndgameView","N99.Playable.N99Playable","UnityEngine.Font","TMPro.TMP_Settings","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","_Project.Scripts.Weapon.WeaponBody","_Project.Scripts.Tutorial.TutorialDimmer","_Project.Scripts.Tutorial.TutorialInputBlocker","_Project.Scripts.Interaction.PointerAnchor","MelonAd.CameraFit","MelonAd.CtaOverlay","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","UnityEngine.InputSystem.UI.InputSystemUIInputModule","UnityEngine.InputSystem.UI.TrackedDeviceRaycaster","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.60f1";

Deserializers.productName = "SRP_V05";

Deserializers.lunaInitializationTime = "10/12/2026 09:00:17";

Deserializers.lunaDaysRunning = "57.0";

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

Deserializers.runtimeAnalysisExcludedClassesCount = "1607";

Deserializers.runtimeAnalysisExcludedMethodsCount = "5224";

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

Deserializers.buildID = "bcf805df-1d49-413a-b36e-e1f39429fd49";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["Sandbox","Core","CharacterTickSystem","CreateDriver"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","InputSystem","InputSystem","RunInitialUpdate"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","InputSystem","Plugins","InputForUI","InputSystemProvider","Bootstrap"],["UnityEngine","InputSystem","UI","InputSystemUIInputModule","ResetDefaultActions"],["UnityEngine","InputSystem","InputSystem","RunInitializeInPlayer"],["_Project","Scripts","Ricochet","RicochetSystem","ResetStatics"],["_Project","Scripts","Bomb","CameraShake","ResetStatics"],["Sandbox","Equipment","EquipmentBody","ResetStatics"],["Sandbox","Monster","MonsterBrain","ResetStatics"],["Sandbox","Monster","MonsterSounds","ResetStatics"],["_Project","Scripts","Weapon","WeaponBody","ResetStatics"],["Sandbox","Interaction","DragController","ResetLiveControllers"],["Sandbox","Character","CharacterConverter","ResetStatics"],["_Project","Scripts","Breakable","BreakableBody","ResetStatics"],["Sandbox","Character","CharacterSorting","ResetStatics"],["_Project","Scripts","World","PlacedObjects","ResetStatics"],["_Project","Scripts","Interaction","CameraViewObstruction","ResetStatics"],["_Project","Scripts","Breakable","BreakablePiece","ResetStatics"],["_Project","Scripts","Bomb","BombBody","ResetStatics"],["Sandbox","Monster","MonsterAttackEvents","ResetStatics"],["Sandbox","Interaction","TwoFingerPinch","ResetStatics"],["_Project","Scripts","Weapon","WeaponSystem","ResetStatics"],["_Project","Scripts","Bomb","BlastQueue","ResetStatics"],["_Project","Scripts","Rope","RopeLink","ResetStatics"],["Sandbox","Combat","Damage","ResetStatics"],["Sandbox","Ragdoll","Ragdoll","ResetStatics"],["_Project","Scripts","Rope","RopeTool","ResetStatics"],["_Project","Scripts","Weapon","BulletBody","ResetStatics"],["Sandbox","Character","CharacterSystem","ResetStatics"],["Sandbox","Zombie","ZombieTargeting","ResetStatics"],["Sandbox","Combat","BloodFx","ResetStatics"],["_Project","Scripts","Weapon","MuzzleEffect","ResetStatics"],["_Project","Scripts","Bomb","BombBlast","ResetStatics"],["Sandbox","Core","CharacterTickSystem","ResetStatics"],["Sandbox","Zombie","ZombieInfector","ResetStatics"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

