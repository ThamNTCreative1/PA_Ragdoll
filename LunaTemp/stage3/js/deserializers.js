var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i2760 = root || request.c( 'UnityEngine.JointSpring' )
  var i2761 = data
  i2760.spring = i2761[0]
  i2760.damper = i2761[1]
  i2760.targetPosition = i2761[2]
  return i2760
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i2762 = root || request.c( 'UnityEngine.JointMotor' )
  var i2763 = data
  i2762.m_TargetVelocity = i2763[0]
  i2762.m_Force = i2763[1]
  i2762.m_FreeSpin = i2763[2]
  return i2762
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i2764 = root || request.c( 'UnityEngine.JointLimits' )
  var i2765 = data
  i2764.m_Min = i2765[0]
  i2764.m_Max = i2765[1]
  i2764.m_Bounciness = i2765[2]
  i2764.m_BounceMinVelocity = i2765[3]
  i2764.m_ContactDistance = i2765[4]
  i2764.minBounce = i2765[5]
  i2764.maxBounce = i2765[6]
  return i2764
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i2766 = root || request.c( 'UnityEngine.JointDrive' )
  var i2767 = data
  i2766.m_PositionSpring = i2767[0]
  i2766.m_PositionDamper = i2767[1]
  i2766.m_MaximumForce = i2767[2]
  i2766.m_UseAcceleration = i2767[3]
  return i2766
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i2768 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i2769 = data
  i2768.m_Spring = i2769[0]
  i2768.m_Damper = i2769[1]
  return i2768
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i2770 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i2771 = data
  i2770.m_Limit = i2771[0]
  i2770.m_Bounciness = i2771[1]
  i2770.m_ContactDistance = i2771[2]
  return i2770
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i2772 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i2773 = data
  i2772.m_ExtremumSlip = i2773[0]
  i2772.m_ExtremumValue = i2773[1]
  i2772.m_AsymptoteSlip = i2773[2]
  i2772.m_AsymptoteValue = i2773[3]
  i2772.m_Stiffness = i2773[4]
  return i2772
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i2774 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i2775 = data
  i2774.m_LowerAngle = i2775[0]
  i2774.m_UpperAngle = i2775[1]
  return i2774
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i2776 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i2777 = data
  i2776.m_MotorSpeed = i2777[0]
  i2776.m_MaximumMotorTorque = i2777[1]
  return i2776
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i2778 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i2779 = data
  i2778.m_DampingRatio = i2779[0]
  i2778.m_Frequency = i2779[1]
  i2778.m_Angle = i2779[2]
  return i2778
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i2780 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i2781 = data
  i2780.m_LowerTranslation = i2781[0]
  i2780.m_UpperTranslation = i2781[1]
  return i2780
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i2782 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i2783 = data
  i2782.position = new pc.Vec3( i2783[0], i2783[1], i2783[2] )
  i2782.scale = new pc.Vec3( i2783[3], i2783[4], i2783[5] )
  i2782.rotation = new pc.Quat(i2783[6], i2783[7], i2783[8], i2783[9])
  return i2782
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i2784 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i2785 = data
  i2784.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i2785[0], i2784.main)
  i2784.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i2785[1], i2784.colorBySpeed)
  i2784.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i2785[2], i2784.colorOverLifetime)
  i2784.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i2785[3], i2784.emission)
  i2784.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i2785[4], i2784.rotationBySpeed)
  i2784.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i2785[5], i2784.rotationOverLifetime)
  i2784.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i2785[6], i2784.shape)
  i2784.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i2785[7], i2784.sizeBySpeed)
  i2784.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i2785[8], i2784.sizeOverLifetime)
  i2784.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i2785[9], i2784.textureSheetAnimation)
  i2784.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i2785[10], i2784.velocityOverLifetime)
  i2784.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i2785[11], i2784.noise)
  i2784.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i2785[12], i2784.inheritVelocity)
  i2784.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i2785[13], i2784.forceOverLifetime)
  i2784.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i2785[14], i2784.limitVelocityOverLifetime)
  i2784.useAutoRandomSeed = !!i2785[15]
  i2784.randomSeed = i2785[16]
  return i2784
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i2786 = root || new pc.ParticleSystemMain()
  var i2787 = data
  i2786.duration = i2787[0]
  i2786.loop = !!i2787[1]
  i2786.prewarm = !!i2787[2]
  i2786.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2787[3], i2786.startDelay)
  i2786.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2787[4], i2786.startLifetime)
  i2786.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2787[5], i2786.startSpeed)
  i2786.startSize3D = !!i2787[6]
  i2786.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2787[7], i2786.startSizeX)
  i2786.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2787[8], i2786.startSizeY)
  i2786.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2787[9], i2786.startSizeZ)
  i2786.startRotation3D = !!i2787[10]
  i2786.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2787[11], i2786.startRotationX)
  i2786.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2787[12], i2786.startRotationY)
  i2786.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2787[13], i2786.startRotationZ)
  i2786.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i2787[14], i2786.startColor)
  i2786.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2787[15], i2786.gravityModifier)
  i2786.simulationSpace = i2787[16]
  request.r(i2787[17], i2787[18], 0, i2786, 'customSimulationSpace')
  i2786.simulationSpeed = i2787[19]
  i2786.useUnscaledTime = !!i2787[20]
  i2786.scalingMode = i2787[21]
  i2786.playOnAwake = !!i2787[22]
  i2786.maxParticles = i2787[23]
  i2786.emitterVelocityMode = i2787[24]
  i2786.stopAction = i2787[25]
  return i2786
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i2788 = root || new pc.MinMaxCurve()
  var i2789 = data
  i2788.mode = i2789[0]
  i2788.curveMin = new pc.AnimationCurve( { keys_flow: i2789[1] } )
  i2788.curveMax = new pc.AnimationCurve( { keys_flow: i2789[2] } )
  i2788.curveMultiplier = i2789[3]
  i2788.constantMin = i2789[4]
  i2788.constantMax = i2789[5]
  return i2788
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i2790 = root || new pc.MinMaxGradient()
  var i2791 = data
  i2790.mode = i2791[0]
  i2790.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i2791[1], i2790.gradientMin)
  i2790.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i2791[2], i2790.gradientMax)
  i2790.colorMin = new pc.Color(i2791[3], i2791[4], i2791[5], i2791[6])
  i2790.colorMax = new pc.Color(i2791[7], i2791[8], i2791[9], i2791[10])
  return i2790
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i2792 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i2793 = data
  i2792.mode = i2793[0]
  var i2795 = i2793[1]
  var i2794 = []
  for(var i = 0; i < i2795.length; i += 1) {
    i2794.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i2795[i + 0]) );
  }
  i2792.colorKeys = i2794
  var i2797 = i2793[2]
  var i2796 = []
  for(var i = 0; i < i2797.length; i += 1) {
    i2796.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i2797[i + 0]) );
  }
  i2792.alphaKeys = i2796
  return i2792
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i2798 = root || new pc.ParticleSystemColorBySpeed()
  var i2799 = data
  i2798.enabled = !!i2799[0]
  i2798.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i2799[1], i2798.color)
  i2798.range = new pc.Vec2( i2799[2], i2799[3] )
  return i2798
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i2802 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i2803 = data
  i2802.color = new pc.Color(i2803[0], i2803[1], i2803[2], i2803[3])
  i2802.time = i2803[4]
  return i2802
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i2806 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i2807 = data
  i2806.alpha = i2807[0]
  i2806.time = i2807[1]
  return i2806
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i2808 = root || new pc.ParticleSystemColorOverLifetime()
  var i2809 = data
  i2808.enabled = !!i2809[0]
  i2808.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i2809[1], i2808.color)
  return i2808
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i2810 = root || new pc.ParticleSystemEmitter()
  var i2811 = data
  i2810.enabled = !!i2811[0]
  i2810.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2811[1], i2810.rateOverTime)
  i2810.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2811[2], i2810.rateOverDistance)
  var i2813 = i2811[3]
  var i2812 = []
  for(var i = 0; i < i2813.length; i += 1) {
    i2812.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i2813[i + 0]) );
  }
  i2810.bursts = i2812
  return i2810
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i2816 = root || new pc.ParticleSystemBurst()
  var i2817 = data
  i2816.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2817[0], i2816.count)
  i2816.cycleCount = i2817[1]
  i2816.minCount = i2817[2]
  i2816.maxCount = i2817[3]
  i2816.repeatInterval = i2817[4]
  i2816.time = i2817[5]
  return i2816
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i2818 = root || new pc.ParticleSystemRotationBySpeed()
  var i2819 = data
  i2818.enabled = !!i2819[0]
  i2818.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2819[1], i2818.x)
  i2818.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2819[2], i2818.y)
  i2818.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2819[3], i2818.z)
  i2818.separateAxes = !!i2819[4]
  i2818.range = new pc.Vec2( i2819[5], i2819[6] )
  return i2818
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i2820 = root || new pc.ParticleSystemRotationOverLifetime()
  var i2821 = data
  i2820.enabled = !!i2821[0]
  i2820.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2821[1], i2820.x)
  i2820.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2821[2], i2820.y)
  i2820.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2821[3], i2820.z)
  i2820.separateAxes = !!i2821[4]
  return i2820
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i2822 = root || new pc.ParticleSystemShape()
  var i2823 = data
  i2822.enabled = !!i2823[0]
  i2822.shapeType = i2823[1]
  i2822.randomDirectionAmount = i2823[2]
  i2822.sphericalDirectionAmount = i2823[3]
  i2822.randomPositionAmount = i2823[4]
  i2822.alignToDirection = !!i2823[5]
  i2822.radius = i2823[6]
  i2822.radiusMode = i2823[7]
  i2822.radiusSpread = i2823[8]
  i2822.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2823[9], i2822.radiusSpeed)
  i2822.radiusThickness = i2823[10]
  i2822.angle = i2823[11]
  i2822.length = i2823[12]
  i2822.boxThickness = new pc.Vec3( i2823[13], i2823[14], i2823[15] )
  i2822.meshShapeType = i2823[16]
  request.r(i2823[17], i2823[18], 0, i2822, 'mesh')
  request.r(i2823[19], i2823[20], 0, i2822, 'meshRenderer')
  request.r(i2823[21], i2823[22], 0, i2822, 'skinnedMeshRenderer')
  i2822.useMeshMaterialIndex = !!i2823[23]
  i2822.meshMaterialIndex = i2823[24]
  i2822.useMeshColors = !!i2823[25]
  i2822.normalOffset = i2823[26]
  i2822.arc = i2823[27]
  i2822.arcMode = i2823[28]
  i2822.arcSpread = i2823[29]
  i2822.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2823[30], i2822.arcSpeed)
  i2822.donutRadius = i2823[31]
  i2822.position = new pc.Vec3( i2823[32], i2823[33], i2823[34] )
  i2822.rotation = new pc.Vec3( i2823[35], i2823[36], i2823[37] )
  i2822.scale = new pc.Vec3( i2823[38], i2823[39], i2823[40] )
  return i2822
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i2824 = root || new pc.ParticleSystemSizeBySpeed()
  var i2825 = data
  i2824.enabled = !!i2825[0]
  i2824.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2825[1], i2824.x)
  i2824.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2825[2], i2824.y)
  i2824.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2825[3], i2824.z)
  i2824.separateAxes = !!i2825[4]
  i2824.range = new pc.Vec2( i2825[5], i2825[6] )
  return i2824
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i2826 = root || new pc.ParticleSystemSizeOverLifetime()
  var i2827 = data
  i2826.enabled = !!i2827[0]
  i2826.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2827[1], i2826.x)
  i2826.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2827[2], i2826.y)
  i2826.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2827[3], i2826.z)
  i2826.separateAxes = !!i2827[4]
  return i2826
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i2828 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i2829 = data
  i2828.enabled = !!i2829[0]
  i2828.mode = i2829[1]
  i2828.animation = i2829[2]
  i2828.numTilesX = i2829[3]
  i2828.numTilesY = i2829[4]
  i2828.useRandomRow = !!i2829[5]
  i2828.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2829[6], i2828.frameOverTime)
  i2828.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2829[7], i2828.startFrame)
  i2828.cycleCount = i2829[8]
  i2828.rowIndex = i2829[9]
  i2828.flipU = i2829[10]
  i2828.flipV = i2829[11]
  i2828.spriteCount = i2829[12]
  var i2831 = i2829[13]
  var i2830 = []
  for(var i = 0; i < i2831.length; i += 2) {
  request.r(i2831[i + 0], i2831[i + 1], 2, i2830, '')
  }
  i2828.sprites = i2830
  return i2828
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i2834 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i2835 = data
  i2834.enabled = !!i2835[0]
  i2834.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2835[1], i2834.x)
  i2834.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2835[2], i2834.y)
  i2834.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2835[3], i2834.z)
  i2834.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2835[4], i2834.radial)
  i2834.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2835[5], i2834.speedModifier)
  i2834.space = i2835[6]
  i2834.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2835[7], i2834.orbitalX)
  i2834.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2835[8], i2834.orbitalY)
  i2834.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2835[9], i2834.orbitalZ)
  i2834.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2835[10], i2834.orbitalOffsetX)
  i2834.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2835[11], i2834.orbitalOffsetY)
  i2834.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2835[12], i2834.orbitalOffsetZ)
  return i2834
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i2836 = root || new pc.ParticleSystemNoise()
  var i2837 = data
  i2836.enabled = !!i2837[0]
  i2836.separateAxes = !!i2837[1]
  i2836.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2837[2], i2836.strengthX)
  i2836.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2837[3], i2836.strengthY)
  i2836.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2837[4], i2836.strengthZ)
  i2836.frequency = i2837[5]
  i2836.damping = !!i2837[6]
  i2836.octaveCount = i2837[7]
  i2836.octaveMultiplier = i2837[8]
  i2836.octaveScale = i2837[9]
  i2836.quality = i2837[10]
  i2836.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2837[11], i2836.scrollSpeed)
  i2836.scrollSpeedMultiplier = i2837[12]
  i2836.remapEnabled = !!i2837[13]
  i2836.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2837[14], i2836.remapX)
  i2836.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2837[15], i2836.remapY)
  i2836.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2837[16], i2836.remapZ)
  i2836.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2837[17], i2836.positionAmount)
  i2836.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2837[18], i2836.rotationAmount)
  i2836.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2837[19], i2836.sizeAmount)
  return i2836
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i2838 = root || new pc.ParticleSystemInheritVelocity()
  var i2839 = data
  i2838.enabled = !!i2839[0]
  i2838.mode = i2839[1]
  i2838.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2839[2], i2838.curve)
  return i2838
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i2840 = root || new pc.ParticleSystemForceOverLifetime()
  var i2841 = data
  i2840.enabled = !!i2841[0]
  i2840.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2841[1], i2840.x)
  i2840.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2841[2], i2840.y)
  i2840.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2841[3], i2840.z)
  i2840.space = i2841[4]
  i2840.randomized = !!i2841[5]
  return i2840
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i2842 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i2843 = data
  i2842.enabled = !!i2843[0]
  i2842.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2843[1], i2842.limit)
  i2842.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2843[2], i2842.limitX)
  i2842.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2843[3], i2842.limitY)
  i2842.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2843[4], i2842.limitZ)
  i2842.dampen = i2843[5]
  i2842.separateAxes = !!i2843[6]
  i2842.space = i2843[7]
  i2842.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2843[8], i2842.drag)
  i2842.multiplyDragByParticleSize = !!i2843[9]
  i2842.multiplyDragByParticleVelocity = !!i2843[10]
  return i2842
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i2844 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i2845 = data
  request.r(i2845[0], i2845[1], 0, i2844, 'mesh')
  i2844.meshCount = i2845[2]
  i2844.activeVertexStreamsCount = i2845[3]
  i2844.alignment = i2845[4]
  i2844.renderMode = i2845[5]
  i2844.sortMode = i2845[6]
  i2844.lengthScale = i2845[7]
  i2844.velocityScale = i2845[8]
  i2844.cameraVelocityScale = i2845[9]
  i2844.normalDirection = i2845[10]
  i2844.sortingFudge = i2845[11]
  i2844.minParticleSize = i2845[12]
  i2844.maxParticleSize = i2845[13]
  i2844.pivot = new pc.Vec3( i2845[14], i2845[15], i2845[16] )
  request.r(i2845[17], i2845[18], 0, i2844, 'trailMaterial')
  i2844.applyActiveColorSpace = !!i2845[19]
  i2844.enabled = !!i2845[20]
  request.r(i2845[21], i2845[22], 0, i2844, 'sharedMaterial')
  var i2847 = i2845[23]
  var i2846 = []
  for(var i = 0; i < i2847.length; i += 2) {
  request.r(i2847[i + 0], i2847[i + 1], 2, i2846, '')
  }
  i2844.sharedMaterials = i2846
  i2844.receiveShadows = !!i2845[24]
  i2844.shadowCastingMode = i2845[25]
  i2844.sortingLayerID = i2845[26]
  i2844.sortingOrder = i2845[27]
  i2844.lightmapIndex = i2845[28]
  i2844.lightmapSceneIndex = i2845[29]
  i2844.lightmapScaleOffset = new pc.Vec4( i2845[30], i2845[31], i2845[32], i2845[33] )
  i2844.lightProbeUsage = i2845[34]
  i2844.reflectionProbeUsage = i2845[35]
  return i2844
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i2850 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i2851 = data
  i2850.name = i2851[0]
  i2850.tagId = i2851[1]
  i2850.enabled = !!i2851[2]
  i2850.isStatic = !!i2851[3]
  i2850.layer = i2851[4]
  return i2850
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i2852 = root || new pc.UnityMaterial()
  var i2853 = data
  i2852.name = i2853[0]
  request.r(i2853[1], i2853[2], 0, i2852, 'shader')
  i2852.renderQueue = i2853[3]
  i2852.enableInstancing = !!i2853[4]
  var i2855 = i2853[5]
  var i2854 = []
  for(var i = 0; i < i2855.length; i += 1) {
    i2854.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i2855[i + 0]) );
  }
  i2852.floatParameters = i2854
  var i2857 = i2853[6]
  var i2856 = []
  for(var i = 0; i < i2857.length; i += 1) {
    i2856.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i2857[i + 0]) );
  }
  i2852.colorParameters = i2856
  var i2859 = i2853[7]
  var i2858 = []
  for(var i = 0; i < i2859.length; i += 1) {
    i2858.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i2859[i + 0]) );
  }
  i2852.vectorParameters = i2858
  var i2861 = i2853[8]
  var i2860 = []
  for(var i = 0; i < i2861.length; i += 1) {
    i2860.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i2861[i + 0]) );
  }
  i2852.textureParameters = i2860
  var i2863 = i2853[9]
  var i2862 = []
  for(var i = 0; i < i2863.length; i += 1) {
    i2862.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i2863[i + 0]) );
  }
  i2852.materialFlags = i2862
  return i2852
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i2866 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i2867 = data
  i2866.name = i2867[0]
  i2866.value = i2867[1]
  return i2866
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i2870 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i2871 = data
  i2870.name = i2871[0]
  i2870.value = new pc.Color(i2871[1], i2871[2], i2871[3], i2871[4])
  return i2870
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i2874 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i2875 = data
  i2874.name = i2875[0]
  i2874.value = new pc.Vec4( i2875[1], i2875[2], i2875[3], i2875[4] )
  return i2874
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i2878 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i2879 = data
  i2878.name = i2879[0]
  request.r(i2879[1], i2879[2], 0, i2878, 'value')
  return i2878
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i2882 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i2883 = data
  i2882.name = i2883[0]
  i2882.enabled = !!i2883[1]
  return i2882
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i2884 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i2885 = data
  i2884.name = i2885[0]
  i2884.width = i2885[1]
  i2884.height = i2885[2]
  i2884.mipmapCount = i2885[3]
  i2884.anisoLevel = i2885[4]
  i2884.filterMode = i2885[5]
  i2884.hdr = !!i2885[6]
  i2884.format = i2885[7]
  i2884.wrapMode = i2885[8]
  i2884.alphaIsTransparency = !!i2885[9]
  i2884.alphaSource = i2885[10]
  i2884.graphicsFormat = i2885[11]
  i2884.sRGBTexture = !!i2885[12]
  i2884.desiredColorSpace = i2885[13]
  i2884.wrapU = i2885[14]
  i2884.wrapV = i2885[15]
  return i2884
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SortingGroup"] = function (request, data, root) {
  var i2886 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SortingGroup' )
  var i2887 = data
  i2886.sortingLayerIndex = i2887[0]
  i2886.sortingOrder = i2887[1]
  i2886.sortingLayerName = i2887[2]
  i2886.enabled = !!i2887[3]
  return i2886
}

Deserializers["Sandbox.Ragdoll.Ragdoll"] = function (request, data, root) {
  var i2888 = root || request.c( 'Sandbox.Ragdoll.Ragdoll' )
  var i2889 = data
  request.r(i2889[0], i2889[1], 0, i2888, 'Config')
  return i2888
}

Deserializers["Sandbox.Character.CharacterIdentity"] = function (request, data, root) {
  var i2890 = root || request.c( 'Sandbox.Character.CharacterIdentity' )
  var i2891 = data
  i2890.Faction = i2891[0]
  i2890.VariantId = i2891[1]
  i2890.analyticsId = i2891[2]
  return i2890
}

Deserializers["Sandbox.Character.CharacterHandle"] = function (request, data, root) {
  var i2892 = root || request.c( 'Sandbox.Character.CharacterHandle' )
  var i2893 = data
  return i2892
}

Deserializers["Sandbox.Character.CharacterImpactSensor"] = function (request, data, root) {
  var i2894 = root || request.c( 'Sandbox.Character.CharacterImpactSensor' )
  var i2895 = data
  request.r(i2895[0], i2895[1], 0, i2894, 'config')
  return i2894
}

Deserializers["Sandbox.Combat.CharacterLife"] = function (request, data, root) {
  var i2896 = root || request.c( 'Sandbox.Combat.CharacterLife' )
  var i2897 = data
  return i2896
}

Deserializers["Sandbox.Zombie.HumanInfection"] = function (request, data, root) {
  var i2898 = root || request.c( 'Sandbox.Zombie.HumanInfection' )
  var i2899 = data
  request.r(i2899[0], i2899[1], 0, i2898, 'Roster')
  return i2898
}

Deserializers["_Project.Scripts.Ice.CharacterIce"] = function (request, data, root) {
  var i2900 = root || request.c( '_Project.Scripts.Ice.CharacterIce' )
  var i2901 = data
  return i2900
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i2902 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i2903 = data
  i2902.color = new pc.Color(i2903[0], i2903[1], i2903[2], i2903[3])
  request.r(i2903[4], i2903[5], 0, i2902, 'sprite')
  i2902.flipX = !!i2903[6]
  i2902.flipY = !!i2903[7]
  i2902.drawMode = i2903[8]
  i2902.size = new pc.Vec2( i2903[9], i2903[10] )
  i2902.tileMode = i2903[11]
  i2902.adaptiveModeThreshold = i2903[12]
  i2902.maskInteraction = i2903[13]
  i2902.spriteSortPoint = i2903[14]
  i2902.enabled = !!i2903[15]
  request.r(i2903[16], i2903[17], 0, i2902, 'sharedMaterial')
  var i2905 = i2903[18]
  var i2904 = []
  for(var i = 0; i < i2905.length; i += 2) {
  request.r(i2905[i + 0], i2905[i + 1], 2, i2904, '')
  }
  i2902.sharedMaterials = i2904
  i2902.receiveShadows = !!i2903[19]
  i2902.shadowCastingMode = i2903[20]
  i2902.sortingLayerID = i2903[21]
  i2902.sortingOrder = i2903[22]
  i2902.lightmapIndex = i2903[23]
  i2902.lightmapSceneIndex = i2903[24]
  i2902.lightmapScaleOffset = new pc.Vec4( i2903[25], i2903[26], i2903[27], i2903[28] )
  i2902.lightProbeUsage = i2903[29]
  i2902.reflectionProbeUsage = i2903[30]
  return i2902
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D"] = function (request, data, root) {
  var i2906 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D' )
  var i2907 = data
  i2906.bodyType = i2907[0]
  request.r(i2907[1], i2907[2], 0, i2906, 'material')
  i2906.simulated = !!i2907[3]
  i2906.useAutoMass = !!i2907[4]
  i2906.mass = i2907[5]
  i2906.drag = i2907[6]
  i2906.angularDrag = i2907[7]
  i2906.gravityScale = i2907[8]
  i2906.collisionDetectionMode = i2907[9]
  i2906.sleepMode = i2907[10]
  i2906.constraints = i2907[11]
  return i2906
}

Deserializers["Sandbox.Ragdoll.RagdollPart"] = function (request, data, root) {
  var i2908 = root || request.c( 'Sandbox.Ragdoll.RagdollPart' )
  var i2909 = data
  i2908.Kind = i2909[0]
  request.r(i2909[1], i2909[2], 0, i2908, 'Owner')
  request.r(i2909[3], i2909[4], 0, i2908, 'Rigidbody')
  request.r(i2909[5], i2909[6], 0, i2908, 'HingeJoint')
  i2908.equipmentAnchor = new pc.Vec2( i2909[7], i2909[8] )
  return i2908
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.PolygonCollider2D"] = function (request, data, root) {
  var i2910 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.PolygonCollider2D' )
  var i2911 = data
  i2910.usedByComposite = !!i2911[0]
  i2910.autoTiling = !!i2911[1]
  var i2913 = i2911[2]
  var i2912 = []
  for(var i = 0; i < i2913.length; i += 1) {
  var i2915 = i2913[i + 0]
  var i2914 = []
  for(var i = 0; i < i2915.length; i += 2) {
    i2914.push( new pc.Vec2( i2915[i + 0], i2915[i + 1] ) );
  }
    i2912.push( i2914 );
  }
  i2910.points = i2912
  i2910.enabled = !!i2911[3]
  i2910.isTrigger = !!i2911[4]
  i2910.usedByEffector = !!i2911[5]
  i2910.density = i2911[6]
  i2910.offset = new pc.Vec2( i2911[7], i2911[8] )
  request.r(i2911[9], i2911[10], 0, i2910, 'material')
  return i2910
}

Deserializers["Sandbox.Combat.PartHealth"] = function (request, data, root) {
  var i2922 = root || request.c( 'Sandbox.Combat.PartHealth' )
  var i2923 = data
  i2922.MaxHp = i2923[0]
  i2922.Protection = i2923[1]
  return i2922
}

Deserializers["Sandbox.Zombie.InfectionCounter"] = function (request, data, root) {
  var i2924 = root || request.c( 'Sandbox.Zombie.InfectionCounter' )
  var i2925 = data
  i2924.MaxLife = i2925[0]
  return i2924
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D"] = function (request, data, root) {
  var i2926 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D' )
  var i2927 = data
  i2926.useLimits = !!i2927[0]
  i2926.limits = request.d('UnityEngine.JointAngleLimits2D', i2927[1], i2926.limits)
  i2926.useMotor = !!i2927[2]
  i2926.motor = request.d('UnityEngine.JointMotor2D', i2927[3], i2926.motor)
  i2926.anchor = new pc.Vec2( i2927[4], i2927[5] )
  i2926.connectedAnchor = new pc.Vec2( i2927[6], i2927[7] )
  i2926.autoConfigureConnectedAnchor = !!i2927[8]
  request.r(i2927[9], i2927[10], 0, i2926, 'connectedBody')
  i2926.breakForce = i2927[11]
  i2926.breakTorque = i2927[12]
  i2926.enableCollision = !!i2927[13]
  i2926.enabled = !!i2927[14]
  return i2926
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D"] = function (request, data, root) {
  var i2928 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D' )
  var i2929 = data
  i2928.usedByComposite = !!i2929[0]
  i2928.autoTiling = !!i2929[1]
  i2928.size = new pc.Vec2( i2929[2], i2929[3] )
  i2928.edgeRadius = i2929[4]
  i2928.enabled = !!i2929[5]
  i2928.isTrigger = !!i2929[6]
  i2928.usedByEffector = !!i2929[7]
  i2928.density = i2929[8]
  i2928.offset = new pc.Vec2( i2929[9], i2929[10] )
  request.r(i2929[11], i2929[12], 0, i2928, 'material')
  return i2928
}

Deserializers["Sandbox.Zombie.ZombieChaseAgent"] = function (request, data, root) {
  var i2930 = root || request.c( 'Sandbox.Zombie.ZombieChaseAgent' )
  var i2931 = data
  i2930.TargetLayerMask = UnityEngine.LayerMask.FromIntegerValue( i2931[0] )
  i2930.DetectionRange = i2931[1]
  i2930.AttackHalfPeriod = i2931[2]
  i2930.AttackSwing = i2931[3]
  i2930.HandAimGain = i2931[4]
  i2930.HeadShoveForce = i2931[5]
  i2930.GlideForce = i2931[6]
  i2930.JumpImpulse = i2931[7]
  i2930.JumpCooldown = i2931[8]
  i2930.JumpSurfaceMask = UnityEngine.LayerMask.FromIntegerValue( i2931[9] )
  return i2930
}

Deserializers["Sandbox.Zombie.ZombieInfector"] = function (request, data, root) {
  var i2932 = root || request.c( 'Sandbox.Zombie.ZombieInfector' )
  var i2933 = data
  return i2932
}

Deserializers["Sandbox.Zombie.ZombiePartContact"] = function (request, data, root) {
  var i2934 = root || request.c( 'Sandbox.Zombie.ZombiePartContact' )
  var i2935 = data
  return i2934
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i2936 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i2937 = data
  request.r(i2937[0], i2937[1], 0, i2936, 'animatorController')
  request.r(i2937[2], i2937[3], 0, i2936, 'avatar')
  i2936.updateMode = i2937[4]
  i2936.hasTransformHierarchy = !!i2937[5]
  i2936.applyRootMotion = !!i2937[6]
  var i2939 = i2937[7]
  var i2938 = []
  for(var i = 0; i < i2939.length; i += 2) {
  request.r(i2939[i + 0], i2939[i + 1], 2, i2938, '')
  }
  i2936.humanBones = i2938
  i2936.enabled = !!i2937[8]
  return i2936
}

Deserializers["Sandbox.Monster.MonsterStance"] = function (request, data, root) {
  var i2942 = root || request.c( 'Sandbox.Monster.MonsterStance' )
  var i2943 = data
  request.r(i2943[0], i2943[1], 0, i2942, 'torso')
  request.r(i2943[2], i2943[3], 0, i2942, 'neck')
  var i2945 = i2943[4]
  var i2944 = []
  for(var i = 0; i < i2945.length; i += 2) {
  request.r(i2945[i + 0], i2945[i + 1], 2, i2944, '')
  }
  i2942.feet = i2944
  request.r(i2943[5], i2943[6], 0, i2942, 'animator')
  i2942.groundMask = UnityEngine.LayerMask.FromIntegerValue( i2943[7] )
  i2942.distance = i2943[8]
  i2942.height = i2943[9]
  i2942.nearFootGrounded = !!i2943[10]
  i2942.farFootGrounded = !!i2943[11]
  i2942.follow = request.d('Sandbox.Monster.MonsterFollowSettings', i2943[12], i2942.follow)
  i2942.muscleSettings = request.d('Sandbox.Monster.MonsterMuscleSettings', i2943[13], i2942.muscleSettings)
  i2942.footSettings = request.d('Sandbox.Monster.MonsterFootSettings', i2943[14], i2942.footSettings)
  i2942.pelvisSettings = request.d('Sandbox.Monster.MonsterPelvisSettings', i2943[15], i2942.pelvisSettings)
  i2942.ragdollSettings = request.d('Sandbox.Monster.MonsterRagdollSettings', i2943[16], i2942.ragdollSettings)
  i2942.getUpSettings = request.d('Sandbox.Monster.MonsterGetUpSettings', i2943[17], i2942.getUpSettings)
  i2942.attackSettings = request.d('Sandbox.Monster.MonsterAttackSettings', i2943[18], i2942.attackSettings)
  return i2942
}

Deserializers["Sandbox.Monster.MonsterFollowSettings"] = function (request, data, root) {
  var i2948 = root || request.c( 'Sandbox.Monster.MonsterFollowSettings' )
  var i2949 = data
  i2948.followStrength = i2949[0]
  i2948.pinStiffness = i2949[1]
  i2948.pinDamping = i2949[2]
  i2948.maxPinAccel = i2949[3]
  i2948.standPinScale = i2949[4]
  i2948.alignStiffness = i2949[5]
  i2948.alignDamping = i2949[6]
  i2948.maxAlignAccel = i2949[7]
  return i2948
}

Deserializers["Sandbox.Monster.MonsterMuscleSettings"] = function (request, data, root) {
  var i2950 = root || request.c( 'Sandbox.Monster.MonsterMuscleSettings' )
  var i2951 = data
  i2950.boneKp = i2951[0]
  i2950.boneMaxTorque = i2951[1]
  i2950.boneFeedforward = i2951[2]
  return i2950
}

Deserializers["Sandbox.Monster.MonsterFootSettings"] = function (request, data, root) {
  var i2952 = root || request.c( 'Sandbox.Monster.MonsterFootSettings' )
  var i2953 = data
  i2952.footGroundBlend = i2953[0]
  i2952.groundedFriction = i2953[1]
  i2952.groundReach = !!i2953[2]
  i2952.groundReachUp = i2953[3]
  i2952.groundReachDown = i2953[4]
  i2952.groundReachRampIn = i2953[5]
  i2952.groundReachRampOut = i2953[6]
  i2952.groundReachWeight = i2953[7]
  return i2952
}

Deserializers["Sandbox.Monster.MonsterPelvisSettings"] = function (request, data, root) {
  var i2954 = root || request.c( 'Sandbox.Monster.MonsterPelvisSettings' )
  var i2955 = data
  i2954.trackBlendSeconds = i2955[0]
  i2954.liftReleaseFactor = i2955[1]
  i2954.facing = i2955[2]
  return i2954
}

Deserializers["Sandbox.Monster.MonsterRagdollSettings"] = function (request, data, root) {
  var i2956 = root || request.c( 'Sandbox.Monster.MonsterRagdollSettings' )
  var i2957 = data
  i2956.maxPinDrift = i2957[0]
  i2956.maxPinTilt = i2957[1]
  i2956.pinDriftSeconds = i2957[2]
  i2956.settleSpeed = i2957[3]
  i2956.settleSeconds = i2957[4]
  return i2956
}

Deserializers["Sandbox.Monster.MonsterGetUpSettings"] = function (request, data, root) {
  var i2958 = root || request.c( 'Sandbox.Monster.MonsterGetUpSettings' )
  var i2959 = data
  i2958.getUpAfterFall = !!i2959[0]
  i2958.fallenTiltAngle = i2959[1]
  i2958.fallenSettleSeconds = i2959[2]
  i2958.getUpBlendSeconds = i2959[3]
  i2958.getUpTorqueScale = i2959[4]
  return i2958
}

Deserializers["Sandbox.Monster.MonsterAttackSettings"] = function (request, data, root) {
  var i2960 = root || request.c( 'Sandbox.Monster.MonsterAttackSettings' )
  var i2961 = data
  i2960.attackRange = i2961[0]
  i2960.damage = i2961[1]
  i2960.windupSeconds = i2961[2]
  i2960.strikeSeconds = i2961[3]
  i2960.holdSeconds = i2961[4]
  i2960.cooldownSeconds = i2961[5]
  i2960.raiseHeight = i2961[6]
  i2960.strikeDepth = i2961[7]
  i2960.unaimedPoint = new pc.Vec2( i2961[8], i2961[9] )
  i2960.torsoLean = new pc.Vec2( i2961[10], i2961[11] )
  i2960.headGaze = i2961[12]
  i2960.guardPose = new pc.Vec2( i2961[13], i2961[14] )
  i2960.recoverySeconds = i2961[15]
  i2960.recoveryElbowFold = i2961[16]
  i2960.windupTorqueScale = i2961[17]
  i2960.strikeTorqueScale = i2961[18]
  i2960.strikeShoulderTorqueScale = i2961[19]
  i2960.hitImpulse = i2961[20]
  i2960.victimMask = UnityEngine.LayerMask.FromIntegerValue( i2961[21] )
  i2960.fightsOneArmed = !!i2961[22]
  i2960.isTwoHanded = !!i2961[23]
  i2960.secondFistOffset = new pc.Vec2( i2961[24], i2961[25] )
  i2960.overheadPoint = new pc.Vec2( i2961[26], i2961[27] )
  i2960.isUppercut = !!i2961[28]
  i2960.squatDepth = i2961[29]
  i2960.uppercutLow = new pc.Vec2( i2961[30], i2961[31] )
  i2960.uppercutHigh = new pc.Vec2( i2961[32], i2961[33] )
  i2960.isSweep = !!i2961[34]
  i2960.sweepAngles = new pc.Vec2( i2961[35], i2961[36] )
  i2960.sweepClearance = i2961[37]
  i2960.sweepStretch = i2961[38]
  i2960.launchAngle = i2961[39]
  i2960.knockDownSeconds = i2961[40]
  i2960.wallProbeDistance = i2961[41]
  i2960.wallMask = UnityEngine.LayerMask.FromIntegerValue( i2961[42] )
  i2960.isGroundPound = !!i2961[43]
  i2960.poundAhead = new pc.Vec2( i2961[44], i2961[45] )
  i2960.poundArmDrive = i2961[46]
  i2960.poundWindupArmDrive = i2961[47]
  i2960.poundClearance = i2961[48]
  i2960.shockwaveRadius = i2961[49]
  i2960.shockwaveSpeed = i2961[50]
  i2960.shockwaveTipSpin = i2961[51]
  i2960.shockwaveDamage = i2961[52]
  return i2960
}

Deserializers["Sandbox.Monster.MonsterBrain"] = function (request, data, root) {
  var i2962 = root || request.c( 'Sandbox.Monster.MonsterBrain' )
  var i2963 = data
  i2962.targetLayers = UnityEngine.LayerMask.FromIntegerValue( i2963[0] )
  i2962.detectionRange = i2963[1]
  i2962.extraTargetLayers = UnityEngine.LayerMask.FromIntegerValue( i2963[2] )
  i2962.reach = i2963[3]
  i2962.minReach = i2963[4]
  i2962.turnSlack = i2963[5]
  i2962.turnCooldown = i2963[6]
  i2962.activeOnSpawn = !!i2963[7]
  return i2962
}

Deserializers["Sandbox.Monster.MonsterHealth"] = function (request, data, root) {
  var i2964 = root || request.c( 'Sandbox.Monster.MonsterHealth' )
  var i2965 = data
  return i2964
}

Deserializers["Sandbox.Monster.MonsterPoundEffects"] = function (request, data, root) {
  var i2966 = root || request.c( 'Sandbox.Monster.MonsterPoundEffects' )
  var i2967 = data
  request.r(i2967[0], i2967[1], 0, i2966, 'stance')
  var i2969 = i2967[2]
  var i2968 = []
  for(var i = 0; i < i2969.length; i += 2) {
  request.r(i2969[i + 0], i2969[i + 1], 2, i2968, '')
  }
  i2966.smears = i2968
  var i2971 = i2967[3]
  var i2970 = []
  for(var i = 0; i < i2971.length; i += 2) {
  request.r(i2971[i + 0], i2971[i + 1], 2, i2970, '')
  }
  i2966.smearBodies = i2970
  i2966.smearSpeed = i2967[4]
  request.r(i2967[5], i2967[6], 0, i2966, 'flash')
  request.r(i2967[7], i2967[8], 0, i2966, 'rings')
  request.r(i2967[9], i2967[10], 0, i2966, 'dust')
  request.r(i2967[11], i2967[12], 0, i2966, 'sparks')
  request.r(i2967[13], i2967[14], 0, i2966, 'debris')
  request.r(i2967[15], i2967[16], 0, i2966, 'cracks')
  i2966.shakes = new pc.Vec2( i2967[17], i2967[18] )
  return i2966
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider2D"] = function (request, data, root) {
  var i2974 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider2D' )
  var i2975 = data
  i2974.size = new pc.Vec2( i2975[0], i2975[1] )
  i2974.direction = i2975[2]
  i2974.enabled = !!i2975[3]
  i2974.isTrigger = !!i2975[4]
  i2974.usedByEffector = !!i2975[5]
  i2974.density = i2975[6]
  i2974.offset = new pc.Vec2( i2975[7], i2975[8] )
  request.r(i2975[9], i2975[10], 0, i2974, 'material')
  return i2974
}

Deserializers["Sandbox.Monster.MonsterPart"] = function (request, data, root) {
  var i2976 = root || request.c( 'Sandbox.Monster.MonsterPart' )
  var i2977 = data
  i2976.restRotation = i2977[0]
  i2976.isHead = !!i2977[1]
  i2976.isLoose = !!i2977[2]
  request.r(i2977[3], i2977[4], 0, i2976, 'lead')
  i2976.isVital = !!i2977[5]
  i2976.isOutOfReach = !!i2977[6]
  return i2976
}

Deserializers["Sandbox.Monster.MonsterPartHealth"] = function (request, data, root) {
  var i2978 = root || request.c( 'Sandbox.Monster.MonsterPartHealth' )
  var i2979 = data
  i2978.maxHealth = i2979[0]
  return i2978
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.TrailRenderer"] = function (request, data, root) {
  var i2980 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.TrailRenderer' )
  var i2981 = data
  var i2983 = i2981[0]
  var i2982 = []
  for(var i = 0; i < i2983.length; i += 3) {
    i2982.push( new pc.Vec3( i2983[i + 0], i2983[i + 1], i2983[i + 2] ) );
  }
  i2980.positions = i2982
  i2980.positionCount = i2981[1]
  i2980.time = i2981[2]
  i2980.startWidth = i2981[3]
  i2980.endWidth = i2981[4]
  i2980.widthMultiplier = i2981[5]
  i2980.autodestruct = !!i2981[6]
  i2980.emitting = !!i2981[7]
  i2980.numCornerVertices = i2981[8]
  i2980.numCapVertices = i2981[9]
  i2980.minVertexDistance = i2981[10]
  i2980.colorGradient = i2981[11] ? new pc.ColorGradient(i2981[11][0], i2981[11][1], i2981[11][2]) : null
  i2980.startColor = new pc.Color(i2981[12], i2981[13], i2981[14], i2981[15])
  i2980.endColor = new pc.Color(i2981[16], i2981[17], i2981[18], i2981[19])
  i2980.generateLightingData = !!i2981[20]
  i2980.textureMode = i2981[21]
  i2980.alignment = i2981[22]
  i2980.widthCurve = new pc.AnimationCurve( { keys_flow: i2981[23] } )
  i2980.enabled = !!i2981[24]
  request.r(i2981[25], i2981[26], 0, i2980, 'sharedMaterial')
  var i2985 = i2981[27]
  var i2984 = []
  for(var i = 0; i < i2985.length; i += 2) {
  request.r(i2985[i + 0], i2985[i + 1], 2, i2984, '')
  }
  i2980.sharedMaterials = i2984
  i2980.receiveShadows = !!i2981[28]
  i2980.shadowCastingMode = i2981[29]
  i2980.sortingLayerID = i2981[30]
  i2980.sortingOrder = i2981[31]
  i2980.lightmapIndex = i2981[32]
  i2980.lightmapSceneIndex = i2981[33]
  i2980.lightmapScaleOffset = new pc.Vec4( i2981[34], i2981[35], i2981[36], i2981[37] )
  i2980.lightProbeUsage = i2981[38]
  i2980.reflectionProbeUsage = i2981[39]
  return i2980
}

Deserializers["Sandbox.Monster.MonsterFistSprites"] = function (request, data, root) {
  var i2988 = root || request.c( 'Sandbox.Monster.MonsterFistSprites' )
  var i2989 = data
  var i2991 = i2989[0]
  var i2990 = []
  for(var i = 0; i < i2991.length; i += 2) {
  request.r(i2991[i + 0], i2991[i + 1], 2, i2990, '')
  }
  i2988.forearms = i2990
  var i2993 = i2989[1]
  var i2992 = []
  for(var i = 0; i < i2993.length; i += 2) {
  request.r(i2993[i + 0], i2993[i + 1], 2, i2992, '')
  }
  i2988.fists = i2992
  return i2988
}

Deserializers["Sandbox.Monster.MonsterSounds"] = function (request, data, root) {
  var i2996 = root || request.c( 'Sandbox.Monster.MonsterSounds' )
  var i2997 = data
  request.r(i2997[0], i2997[1], 0, i2996, 'attackStart')
  i2996.attackStartVolume = i2997[2]
  request.r(i2997[3], i2997[4], 0, i2996, 'swing')
  i2996.swingVolume = i2997[5]
  request.r(i2997[6], i2997[7], 0, i2996, 'attackHit')
  i2996.attackHitVolume = i2997[8]
  request.r(i2997[9], i2997[10], 0, i2996, 'stomp')
  request.r(i2997[11], i2997[12], 0, i2996, 'kick')
  request.r(i2997[13], i2997[14], 0, i2996, 'tailWhip')
  i2996.blowVolume = i2997[15]
  return i2996
}

Deserializers["Sandbox.Monster.VerityBody"] = function (request, data, root) {
  var i2998 = root || request.c( 'Sandbox.Monster.VerityBody' )
  var i2999 = data
  request.r(i2999[0], i2999[1], 0, i2998, 'sphere')
  return i2998
}

Deserializers["Sandbox.Monster.VerityFace"] = function (request, data, root) {
  var i3000 = root || request.c( 'Sandbox.Monster.VerityFace' )
  var i3001 = data
  request.r(i3001[0], i3001[1], 0, i3000, 'face')
  var i3003 = i3001[2]
  var i3002 = []
  for(var i = 0; i < i3003.length; i += 2) {
  request.r(i3003[i + 0], i3003[i + 1], 2, i3002, '')
  }
  i3000.faces = i3002
  i3000.thresholdPercents = i3001[3]
  return i3000
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CircleCollider2D"] = function (request, data, root) {
  var i3004 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CircleCollider2D' )
  var i3005 = data
  i3004.radius = i3005[0]
  i3004.enabled = !!i3005[1]
  i3004.isTrigger = !!i3005[2]
  i3004.usedByEffector = !!i3005[3]
  i3004.density = i3005[4]
  i3004.offset = new pc.Vec2( i3005[5], i3005[6] )
  request.r(i3005[7], i3005[8], 0, i3004, 'material')
  return i3004
}

Deserializers["Sandbox.Monster.PrototypeStance"] = function (request, data, root) {
  var i3006 = root || request.c( 'Sandbox.Monster.PrototypeStance' )
  var i3007 = data
  request.r(i3007[0], i3007[1], 0, i3006, 'core')
  request.r(i3007[2], i3007[3], 0, i3006, 'riderBody')
  request.r(i3007[4], i3007[5], 0, i3006, 'head')
  var i3009 = i3007[6]
  var i3008 = []
  for(var i = 0; i < i3009.length; i += 2) {
  request.r(i3009[i + 0], i3009[i + 1], 2, i3008, '')
  }
  i3006.riderArms = i3008
  var i3011 = i3007[7]
  var i3010 = []
  for(var i = 0; i < i3011.length; i += 2) {
  request.r(i3011[i + 0], i3011[i + 1], 2, i3010, '')
  }
  i3006.legs = i3010
  i3006.groundMask = UnityEngine.LayerMask.FromIntegerValue( i3007[8] )
  i3006.bodySettings = request.d('Sandbox.Monster.PrototypeBodySettings', i3007[9], i3006.bodySettings)
  i3006.gaitSettings = request.d('Sandbox.Monster.PrototypeGaitSettings', i3007[10], i3006.gaitSettings)
  i3006.strikeSettings = request.d('Sandbox.Monster.PrototypeStrikeSettings', i3007[11], i3006.strikeSettings)
  i3006.recoverySettings = request.d('Sandbox.Monster.PrototypeRecoverySettings', i3007[12], i3006.recoverySettings)
  return i3006
}

Deserializers["Sandbox.Monster.PrototypeBodySettings"] = function (request, data, root) {
  var i3016 = root || request.c( 'Sandbox.Monster.PrototypeBodySettings' )
  var i3017 = data
  i3016.moveSpeed = i3017[0]
  i3016.gaitTopSpeed = i3017[1]
  i3016.inputRate = i3017[2]
  i3016.rideHeight = i3017[3]
  i3016.probeRangeFactor = i3017[4]
  i3016.liftReleaseFactor = i3017[5]
  i3016.stations = i3017[6]
  i3016.suspensionStiffness = i3017[7]
  i3016.suspensionDamping = i3017[8]
  i3016.suspensionIntegral = i3017[9]
  i3016.maxSuspensionIntegral = i3017[10]
  i3016.maxSuspensionAccel = i3017[11]
  i3016.suspensionLead = i3017[12]
  i3016.alignStiffness = i3017[13]
  i3016.alignDamping = i3017[14]
  i3016.maxAlignAccel = i3017[15]
  i3016.tractionGain = i3017[16]
  i3016.maxTraction = i3017[17]
  i3016.standGain = i3017[18]
  i3016.standRecapture = i3017[19]
  i3016.yieldSpeed = i3017[20]
  i3016.yieldFadeEnd = i3017[21]
  i3016.normalFollow = i3017[22]
  i3016.normalTurnSpeed = i3017[23]
  i3016.forgetDelay = i3017[24]
  i3016.wallProbeLength = i3017[25]
  i3016.wallWeight = i3017[26]
  i3016.wallProbeDepth = i3017[27]
  i3016.cornerSeekAngle = i3017[28]
  i3016.dropLook = i3017[29]
  i3016.dropFaceDepth = i3017[30]
  i3016.dropWeight = i3017[31]
  i3016.stanceNormalWeight = i3017[32]
  i3016.steepCatchNormalY = i3017[33]
  i3016.wallCatchSpeed = i3017[34]
  i3016.invertedCatchDot = i3017[35]
  i3016.speedMemoryFade = i3017[36]
  i3016.crossoverSpeed = i3017[37]
  i3016.crossoverRecovery = i3017[38]
  i3016.slipLimit = i3017[39]
  i3016.heldSwingDamping = i3017[40]
  i3016.clearPushSpeed = i3017[41]
  i3016.clearPushAcceleration = i3017[42]
  return i3016
}

Deserializers["Sandbox.Monster.PrototypeGaitSettings"] = function (request, data, root) {
  var i3018 = root || request.c( 'Sandbox.Monster.PrototypeGaitSettings' )
  var i3019 = data
  i3018.stepHeight = i3019[0]
  i3018.press = i3019[1]
  i3018.maxLegSag = i3019[2]
  i3018.tiltCompensation = i3019[3]
  i3018.minStride = i3019[4]
  i3018.regroomDrift = i3019[5]
  i3018.outOfTurnStretch = i3019[6]
  i3018.speedFollow = i3019[7]
  i3018.scrambleSpread = i3019[8]
  i3018.roughFollow = i3019[9]
  i3018.roughStride = i3019[10]
  i3018.roughLift = i3019[11]
  i3018.plantReach = i3019[12]
  i3018.hipSpan = i3019[13]
  i3018.swingReachLimit = i3019[14]
  i3018.unreachEnter = i3019[15]
  i3018.unreachExit = i3019[16]
  i3018.speedHeadroom = i3019[17]
  i3018.cadenceFloor = i3019[18]
  i3018.maxCadence = i3019[19]
  i3018.pairStagger = i3019[20]
  i3018.surfaceDot = i3019[21]
  i3018.grabLook = i3019[22]
  i3018.grabReach = i3019[23]
  i3018.clawRise = i3019[24]
  i3018.transferStretch = i3019[25]
  i3018.crossingSwingScale = i3019[26]
  i3018.replantTrigger = i3019[27]
  i3018.legGain = i3019[28]
  i3018.legMaxSpeed = i3019[29]
  i3018.swingBoost = i3019[30]
  i3018.swingBoostAtRest = i3019[31]
  i3018.legAcceleration = i3019[32]
  i3018.postureGain = i3019[33]
  i3018.postureMaxSpeed = i3019[34]
  i3018.armMaxSpeed = i3019[35]
  i3018.armBrakeAcceleration = i3019[36]
  i3018.armDeadzone = i3019[37]
  i3018.seatTorquePerKilogram = i3019[38]
  i3018.neckTorquePerKilogram = i3019[39]
  i3018.armTorquePerKilogram = i3019[40]
  i3018.tailSlideGain = i3019[41]
  i3018.tailSlideMaxSpeed = i3019[42]
  i3018.tailSlideDeadzone = i3019[43]
  i3018.tailSlideAcceleration = i3019[44]
  return i3018
}

Deserializers["Sandbox.Monster.PrototypeStrikeSettings"] = function (request, data, root) {
  var i3020 = root || request.c( 'Sandbox.Monster.PrototypeStrikeSettings' )
  var i3021 = data
  i3020.attackRange = i3021[0]
  i3020.damage = i3021[1]
  i3020.windupSeconds = i3021[2]
  i3020.strikeSeconds = i3021[3]
  i3020.holdSeconds = i3021[4]
  i3020.cooldownSeconds = i3021[5]
  i3020.bothLegsChance = i3021[6]
  i3020.legStagger = i3021[7]
  i3020.windupReach = new pc.Vec2( i3021[8], i3021[9] )
  i3020.strikeReach = new pc.Vec2( i3021[10], i3021[11] )
  i3020.rearPitch = i3021[12]
  i3020.windupScale = i3021[13]
  i3020.strikeScale = i3021[14]
  i3020.hitImpulse = i3021[15]
  i3020.knockImpulse = i3021[16]
  i3020.victimMask = UnityEngine.LayerMask.FromIntegerValue( i3021[17] )
  return i3020
}

Deserializers["Sandbox.Monster.PrototypeRecoverySettings"] = function (request, data, root) {
  var i3022 = root || request.c( 'Sandbox.Monster.PrototypeRecoverySettings' )
  var i3023 = data
  i3022.knockdownSeconds = i3023[0]
  i3022.restSpeed = i3023[1]
  i3022.restSpin = i3023[2]
  i3022.rollOverDelay = i3023[3]
  i3022.rollSpin = i3023[4]
  i3022.rollHop = i3023[5]
  i3022.assistStiffness = i3023[6]
  i3022.assistDamping = i3023[7]
  i3022.maxAssistAccel = i3023[8]
  i3022.overturnedAngle = i3023[9]
  return i3022
}

Deserializers["Sandbox.Monster.PrototypeHingeLeg"] = function (request, data, root) {
  var i3024 = root || request.c( 'Sandbox.Monster.PrototypeHingeLeg' )
  var i3025 = data
  var i3027 = i3025[0]
  var i3026 = []
  for(var i = 0; i < i3027.length; i += 2) {
  request.r(i3027[i + 0], i3027[i + 1], 2, i3026, '')
  }
  i3024.segments = i3026
  i3024.footTip = new pc.Vec2( i3025[1], i3025[2] )
  i3024.pairIndex = i3025[3]
  i3024.phaseOffset = i3025[4]
  i3024.liftScale = i3025[5]
  return i3024
}

Deserializers["Sandbox.Monster.PrototypeTelescopeLeg"] = function (request, data, root) {
  var i3028 = root || request.c( 'Sandbox.Monster.PrototypeTelescopeLeg' )
  var i3029 = data
  i3028.tiltLimit = i3029[0]
  i3028.hipShiftRange = i3029[1]
  i3028.footShiftRange = i3029[2]
  i3028.tiltShare = i3029[3]
  i3028.footShiftShare = i3029[4]
  i3028.hipShiftSpeed = i3029[5]
  i3028.footShiftSpeed = i3029[6]
  i3028.hipShiftFollow = i3029[7]
  i3028.rockerCounterShare = i3029[8]
  i3028.pivotGain = i3029[9]
  i3028.maxPivotSpeed = i3029[10]
  i3028.rockerGain = i3029[11]
  i3028.maxRockerSpeed = i3029[12]
  i3028.slideGain = i3029[13]
  i3028.maxSlideSpeed = i3029[14]
  i3028.slideDeadzone = i3029[15]
  var i3031 = i3029[16]
  var i3030 = []
  for(var i = 0; i < i3031.length; i += 2) {
  request.r(i3031[i + 0], i3031[i + 1], 2, i3030, '')
  }
  i3028.segments = i3030
  i3028.footTip = new pc.Vec2( i3029[17], i3029[18] )
  i3028.pairIndex = i3029[19]
  i3028.phaseOffset = i3029[20]
  i3028.liftScale = i3029[21]
  return i3028
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SliderJoint2D"] = function (request, data, root) {
  var i3032 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SliderJoint2D' )
  var i3033 = data
  i3032.autoConfigureAngle = !!i3033[0]
  i3032.angle = i3033[1]
  i3032.useMotor = !!i3033[2]
  i3032.motor = request.d('UnityEngine.JointMotor2D', i3033[3], i3032.motor)
  i3032.useLimits = !!i3033[4]
  i3032.limits = request.d('UnityEngine.JointTranslationLimits2D', i3033[5], i3032.limits)
  i3032.anchor = new pc.Vec2( i3033[6], i3033[7] )
  i3032.connectedAnchor = new pc.Vec2( i3033[8], i3033[9] )
  i3032.autoConfigureConnectedAnchor = !!i3033[10]
  request.r(i3033[11], i3033[12], 0, i3032, 'connectedBody')
  i3032.breakForce = i3033[13]
  i3032.breakTorque = i3033[14]
  i3032.enableCollision = !!i3033[15]
  i3032.enabled = !!i3033[16]
  return i3032
}

Deserializers["Sandbox.Monster.MonsterSweepEffects"] = function (request, data, root) {
  var i3034 = root || request.c( 'Sandbox.Monster.MonsterSweepEffects' )
  var i3035 = data
  request.r(i3035[0], i3035[1], 0, i3034, 'stance')
  var i3037 = i3035[2]
  var i3036 = []
  for(var i = 0; i < i3037.length; i += 2) {
  request.r(i3037[i + 0], i3037[i + 1], 2, i3036, '')
  }
  i3034.smears = i3036
  var i3039 = i3035[3]
  var i3038 = []
  for(var i = 0; i < i3039.length; i += 2) {
  request.r(i3039[i + 0], i3039[i + 1], 2, i3038, '')
  }
  i3034.smearBodies = i3038
  i3034.smearSpeed = i3035[4]
  request.r(i3035[5], i3035[6], 0, i3034, 'dust')
  request.r(i3035[7], i3035[8], 0, i3034, 'flash')
  request.r(i3035[9], i3035[10], 0, i3034, 'sparks')
  request.r(i3035[11], i3035[12], 0, i3034, 'streaks')
  return i3034
}

Deserializers["Sandbox.Monster.MonsterArmStretch"] = function (request, data, root) {
  var i3040 = root || request.c( 'Sandbox.Monster.MonsterArmStretch' )
  var i3041 = data
  var i3043 = i3041[0]
  var i3042 = []
  for(var i = 0; i < i3043.length; i += 2) {
  request.r(i3043[i + 0], i3043[i + 1], 2, i3042, '')
  }
  i3040.sliding = i3042
  var i3045 = i3041[1]
  var i3044 = []
  for(var i = 0; i < i3045.length; i += 2) {
  request.r(i3045[i + 0], i3045[i + 1], 2, i3044, '')
  }
  i3040.fillers = i3044
  request.r(i3041[2], i3041[3], 0, i3040, 'reach')
  i3040.gapTop = i3041[4]
  return i3040
}

Deserializers["Sandbox.Monster.CatnapStance"] = function (request, data, root) {
  var i3046 = root || request.c( 'Sandbox.Monster.CatnapStance' )
  var i3047 = data
  request.r(i3047[0], i3047[1], 0, i3046, 'hindquarters')
  request.r(i3047[2], i3047[3], 0, i3046, 'chest')
  request.r(i3047[4], i3047[5], 0, i3046, 'head')
  var i3049 = i3047[6]
  var i3048 = []
  for(var i = 0; i < i3049.length; i += 1) {
    i3048.push( request.d('Sandbox.Monster.CatnapLeg', i3049[i + 0]) );
  }
  i3046.legs = i3048
  i3046.groundMask = UnityEngine.LayerMask.FromIntegerValue( i3047[7] )
  i3046.bodySettings = request.d('Sandbox.Monster.CatnapBodySettings', i3047[8], i3046.bodySettings)
  i3046.gaitSettings = request.d('Sandbox.Monster.CatnapGaitSettings', i3047[9], i3046.gaitSettings)
  i3046.attackSettings = request.d('Sandbox.Monster.CatnapAttackSettings', i3047[10], i3046.attackSettings)
  i3046.recoverySettings = request.d('Sandbox.Monster.PrototypeRecoverySettings', i3047[11], i3046.recoverySettings)
  return i3046
}

Deserializers["Sandbox.Monster.CatnapLeg"] = function (request, data, root) {
  var i3052 = root || request.c( 'Sandbox.Monster.CatnapLeg' )
  var i3053 = data
  request.r(i3053[0], i3053[1], 0, i3052, 'upper')
  request.r(i3053[2], i3053[3], 0, i3052, 'lower')
  request.r(i3053[4], i3053[5], 0, i3052, 'paw')
  i3052.isFront = !!i3053[6]
  i3052.phase = i3053[7]
  return i3052
}

Deserializers["Sandbox.Monster.CatnapBodySettings"] = function (request, data, root) {
  var i3054 = root || request.c( 'Sandbox.Monster.CatnapBodySettings' )
  var i3055 = data
  i3054.walkSpeed = i3055[0]
  i3054.chaseSpeed = i3055[1]
  i3054.chaseDistance = i3055[2]
  i3054.limpSpeedShare = i3055[3]
  i3054.inputRate = i3055[4]
  i3054.rideDrop = i3055[5]
  i3054.standRiseRate = i3055[6]
  i3054.chestDip = i3055[7]
  i3054.suspensionStiffness = i3055[8]
  i3054.suspensionDamping = i3055[9]
  i3054.suspensionIntegral = i3055[10]
  i3054.maxSuspensionIntegral = i3055[11]
  i3054.maxSuspensionAccel = i3055[12]
  i3054.tractionGain = i3055[13]
  i3054.maxTraction = i3055[14]
  i3054.standGain = i3055[15]
  i3054.standRecapture = i3055[16]
  i3054.yieldSpeed = i3055[17]
  i3054.yieldFadeEnd = i3055[18]
  i3054.probeRangeFactor = i3055[19]
  i3054.postureGain = i3055[20]
  i3054.postureMaxSpeed = i3055[21]
  i3054.waistTorquePerKilogram = i3055[22]
  i3054.neckTorquePerKilogram = i3055[23]
  i3054.spineSway = i3055[24]
  i3054.headStabilization = i3055[25]
  i3054.heldSwingDamping = i3055[26]
  i3054.supportSlack = i3055[27]
  i3054.supportLead = i3055[28]
  i3054.rightingStiffness = i3055[29]
  i3054.rightingDamping = i3055[30]
  i3054.maxRightingAccel = i3055[31]
  i3054.rollClearance = i3055[32]
  return i3054
}

Deserializers["Sandbox.Monster.CatnapGaitSettings"] = function (request, data, root) {
  var i3056 = root || request.c( 'Sandbox.Monster.CatnapGaitSettings' )
  var i3057 = data
  i3056.walkDuty = i3057[0]
  i3056.chaseDuty = i3057[1]
  i3056.stride = i3057[2]
  i3056.chaseStride = i3057[3]
  i3056.minCadence = i3057[4]
  i3056.maxCadence = i3057[5]
  i3056.liftHeight = i3057[6]
  i3056.swingFold = i3057[7]
  i3056.restSlack = i3057[8]
  i3056.overreach = i3057[9]
  i3056.maxStepHeight = i3057[10]
  i3056.legGain = i3057[11]
  i3056.legMaxSpeed = i3057[12]
  i3056.legAcceleration = i3057[13]
  return i3056
}

Deserializers["Sandbox.Monster.CatnapAttackSettings"] = function (request, data, root) {
  var i3058 = root || request.c( 'Sandbox.Monster.CatnapAttackSettings' )
  var i3059 = data
  i3058.stompRange = i3059[0]
  i3058.rearSeconds = i3059[1]
  i3058.rearTopSeconds = i3059[2]
  i3058.slamSeconds = i3059[3]
  i3058.stompRecoverSeconds = i3059[4]
  i3058.rearPitch = i3059[5]
  i3058.slamPitch = i3059[6]
  i3058.lunge = i3059[7]
  i3058.slamReach = new pc.Vec2( i3059[8], i3059[9] )
  i3058.foreTuck = new pc.Vec2( i3059[10], i3059[11] )
  i3058.tuckPawAngle = i3059[12]
  i3058.rearDrops = new pc.Vec2( i3059[13], i3059[14] )
  i3058.stompDamage = i3059[15]
  i3058.stompHitLinger = i3059[16]
  i3058.shockwaveRadius = i3059[17]
  i3058.shockwaveSpeed = i3059[18]
  i3058.knockTipSpin = i3059[19]
  i3058.maxRearSpin = i3059[20]
  i3058.kickRange = i3059[21]
  i3058.chamberSeconds = i3059[22]
  i3058.chamberHoldSeconds = i3059[23]
  i3058.kickSeconds = i3059[24]
  i3058.kickFollowSeconds = i3059[25]
  i3058.kickRecoverSeconds = i3059[26]
  i3058.chamberOffset = new pc.Vec2( i3059[27], i3059[28] )
  i3058.kickCrouch = i3059[29]
  i3058.kickAimRise = i3059[30]
  i3058.kickPawAngles = new pc.Vec2( i3059[31], i3059[32] )
  i3058.kickDamage = i3059[33]
  i3058.kickHitLinger = i3059[34]
  i3058.kickLaunchSpeed = i3059[35]
  i3058.kickLaunchAngle = i3059[36]
  i3058.whipRange = i3059[37]
  i3058.whipWindupSeconds = i3059[38]
  i3058.whipTopSeconds = i3059[39]
  i3058.whipStrikeSeconds = i3059[40]
  i3058.whipImpactSeconds = i3059[41]
  i3058.whipRecoverSeconds = i3059[42]
  i3058.whipDrops = new pc.Vec2( i3059[43], i3059[44] )
  i3058.whipWindupArc = new pc.Vec2( i3059[45], i3059[46] )
  i3058.whipMaxMiss = i3059[47]
  i3058.spadeRadius = i3059[48]
  i3058.whipDamage = i3059[49]
  i3058.whipLaunchSpeed = i3059[50]
  i3058.whipLaunchAngle = i3059[51]
  i3058.cooldownSeconds = i3059[52]
  i3058.knockDownSeconds = i3059[53]
  i3058.attackLegBoost = i3059[54]
  i3058.victimMask = UnityEngine.LayerMask.FromIntegerValue( i3059[55] )
  return i3058
}

Deserializers["Sandbox.Monster.CatnapTail"] = function (request, data, root) {
  var i3060 = root || request.c( 'Sandbox.Monster.CatnapTail' )
  var i3061 = data
  var i3063 = i3061[0]
  var i3062 = []
  for(var i = 0; i < i3063.length; i += 2) {
  request.r(i3063[i + 0], i3063[i + 1], 2, i3062, '')
  }
  i3060.segments = i3062
  request.r(i3061[1], i3061[2], 0, i3060, 'hindquarters')
  request.r(i3061[3], i3061[4], 0, i3060, 'stance')
  i3060.tipLocal = new pc.Vec2( i3061[5], i3061[6] )
  i3060.rootSway = i3061[7]
  i3060.jointSway = i3061[8]
  i3060.swayHertz = i3061[9]
  i3060.waveLag = i3061[10]
  i3060.trail = i3061[11]
  i3060.maxTrail = i3061[12]
  i3060.rootDelay = i3061[13]
  i3060.tipDelay = i3061[14]
  return i3060
}

Deserializers["Sandbox.Monster.CatnapTailStrip"] = function (request, data, root) {
  var i3064 = root || request.c( 'Sandbox.Monster.CatnapTailStrip' )
  var i3065 = data
  request.r(i3065[0], i3065[1], 0, i3064, 'body')
  var i3067 = i3065[2]
  var i3066 = []
  for(var i = 0; i < i3067.length; i += 2) {
  request.r(i3067[i + 0], i3067[i + 1], 2, i3066, '')
  }
  i3064.bones = i3066
  request.r(i3065[3], i3065[4], 0, i3064, 'strip')
  request.r(i3065[5], i3065[6], 0, i3064, 'cap')
  request.r(i3065[7], i3065[8], 0, i3064, 'spade')
  var i3069 = i3065[9]
  var i3068 = []
  for(var i = 0; i < i3069.length; i += 1) {
    i3068.push( request.d('Sandbox.Monster.CatnapTailStrip+Point', i3069[i + 0]) );
  }
  i3064.stripPoints = i3068
  var i3071 = i3065[10]
  var i3070 = []
  for(var i = 0; i < i3071.length; i += 1) {
    i3070.push( request.d('Sandbox.Monster.CatnapTailStrip+Point', i3071[i + 0]) );
  }
  i3064.capPoints = i3070
  return i3064
}

Deserializers["Sandbox.Monster.CatnapTailStrip+Point"] = function (request, data, root) {
  var i3074 = root || request.c( 'Sandbox.Monster.CatnapTailStrip+Point' )
  var i3075 = data
  i3074.parent = i3075[0]
  i3074.child = i3075[1]
  i3074.parentLocal = new pc.Vec2( i3075[2], i3075[3] )
  i3074.childLocal = new pc.Vec2( i3075[4], i3075[5] )
  i3074.blend = i3075[6]
  i3074.halfWidth = i3075[7]
  i3074.along = i3075[8]
  return i3074
}

Deserializers["Sandbox.Monster.CatnapAttackEffects"] = function (request, data, root) {
  var i3076 = root || request.c( 'Sandbox.Monster.CatnapAttackEffects' )
  var i3077 = data
  request.r(i3077[0], i3077[1], 0, i3076, 'stance')
  var i3079 = i3077[2]
  var i3078 = []
  for(var i = 0; i < i3079.length; i += 2) {
  request.r(i3079[i + 0], i3079[i + 1], 2, i3078, '')
  }
  i3076.streaks = i3078
  var i3081 = i3077[3]
  var i3080 = []
  for(var i = 0; i < i3081.length; i += 2) {
  request.r(i3081[i + 0], i3081[i + 1], 2, i3080, '')
  }
  i3076.streakBodies = i3080
  i3076.streakSpeed = i3077[4]
  request.r(i3077[5], i3077[6], 0, i3076, 'rings')
  request.r(i3077[7], i3077[8], 0, i3076, 'dust')
  request.r(i3077[9], i3077[10], 0, i3076, 'flash')
  request.r(i3077[11], i3077[12], 0, i3076, 'sparks')
  i3076.shakes = new pc.Vec3( i3077[13], i3077[14], i3077[15] )
  return i3076
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshFilter"] = function (request, data, root) {
  var i3082 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshFilter' )
  var i3083 = data
  request.r(i3083[0], i3083[1], 0, i3082, 'sharedMesh')
  return i3082
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshRenderer"] = function (request, data, root) {
  var i3084 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshRenderer' )
  var i3085 = data
  request.r(i3085[0], i3085[1], 0, i3084, 'additionalVertexStreams')
  i3084.enabled = !!i3085[2]
  request.r(i3085[3], i3085[4], 0, i3084, 'sharedMaterial')
  var i3087 = i3085[5]
  var i3086 = []
  for(var i = 0; i < i3087.length; i += 2) {
  request.r(i3087[i + 0], i3087[i + 1], 2, i3086, '')
  }
  i3084.sharedMaterials = i3086
  i3084.receiveShadows = !!i3085[6]
  i3084.shadowCastingMode = i3085[7]
  i3084.sortingLayerID = i3085[8]
  i3084.sortingOrder = i3085[9]
  i3084.lightmapIndex = i3085[10]
  i3084.lightmapSceneIndex = i3085[11]
  i3084.lightmapScaleOffset = new pc.Vec4( i3085[12], i3085[13], i3085[14], i3085[15] )
  i3084.lightProbeUsage = i3085[16]
  i3084.reflectionProbeUsage = i3085[17]
  return i3084
}

Deserializers["_Project.Scripts.Weapon.RangedWeapon"] = function (request, data, root) {
  var i3088 = root || request.c( '_Project.Scripts.Weapon.RangedWeapon' )
  var i3089 = data
  request.r(i3089[0], i3089[1], 0, i3088, 'bulletPrefab')
  request.r(i3089[2], i3089[3], 0, i3088, 'payload')
  request.r(i3089[4], i3089[5], 0, i3088, 'muzzle')
  i3088.pelletsMin = i3089[6]
  i3088.pelletsMax = i3089[7]
  i3088.spreadDegrees = i3089[8]
  i3088.manualCooldownMin = i3089[9]
  i3088.manualCooldownMax = i3089[10]
  i3088.autoCooldownMin = i3089[11]
  i3088.autoCooldownMax = i3089[12]
  i3088.manualRecoilTorque = i3089[13]
  i3088.autoHandRecoilImpulse = i3089[14]
  request.r(i3089[15], i3089[16], 0, i3088, 'muzzleEffect')
  var i3091 = i3089[17]
  var i3090 = []
  for(var i = 0; i < i3091.length; i += 2) {
  request.r(i3091[i + 0], i3091[i + 1], 2, i3090, '')
  }
  i3088.fireClips = i3090
  i3088.fireVolume = i3089[18]
  i3088.damage = i3089[19]
  request.r(i3089[20], i3089[21], 0, i3088, 'handHeldAnchor')
  i3088.aimRange = i3089[22]
  i3088.analyticsId = i3089[23]
  var i3093 = i3089[24]
  var i3092 = []
  for(var i = 0; i < i3093.length; i += 2) {
  request.r(i3093[i + 0], i3093[i + 1], 2, i3092, '')
  }
  i3088.equipClips = i3092
  i3088.equipVolume = i3089[25]
  return i3088
}

Deserializers["_Project.Scripts.Weapon.MuzzleEffect"] = function (request, data, root) {
  var i3096 = root || request.c( '_Project.Scripts.Weapon.MuzzleEffect' )
  var i3097 = data
  request.r(i3097[0], i3097[1], 0, i3096, 'particles')
  return i3096
}

Deserializers["_Project.Scripts.Weapon.BulletBody"] = function (request, data, root) {
  var i3098 = root || request.c( '_Project.Scripts.Weapon.BulletBody' )
  var i3099 = data
  i3098.speed = i3099[0]
  i3098.lifetimeSeconds = i3099[1]
  i3098.tipOffset = i3099[2]
  request.r(i3099[3], i3099[4], 0, i3098, 'body')
  request.r(i3099[5], i3099[6], 0, i3098, 'bulletCollider')
  request.r(i3099[7], i3099[8], 0, i3098, 'bulletRenderer')
  request.r(i3099[9], i3099[10], 0, i3098, 'hitBehaviour')
  return i3098
}

Deserializers["_Project.Scripts.Weapon.MeleeWeapon"] = function (request, data, root) {
  var i3100 = root || request.c( '_Project.Scripts.Weapon.MeleeWeapon' )
  var i3101 = data
  i3100.attackRange = i3101[0]
  i3100.looseHitSpeed = i3101[1]
  i3100.heldHitAngularSpeed = i3101[2]
  i3100.looseHitImpulse = i3101[3]
  i3100.heldHitImpulse = i3101[4]
  var i3103 = i3101[5]
  var i3102 = []
  for(var i = 0; i < i3103.length; i += 2) {
  request.r(i3103[i + 0], i3103[i + 1], 2, i3102, '')
  }
  i3100.hitClips = i3102
  i3100.hitVolume = i3101[6]
  i3100.damage = i3101[7]
  request.r(i3101[8], i3101[9], 0, i3100, 'handHeldAnchor')
  i3100.aimRange = i3101[10]
  i3100.analyticsId = i3101[11]
  var i3105 = i3101[12]
  var i3104 = []
  for(var i = 0; i < i3105.length; i += 2) {
  request.r(i3105[i + 0], i3105[i + 1], 2, i3104, '')
  }
  i3100.equipClips = i3104
  i3100.equipVolume = i3101[13]
  return i3100
}

Deserializers["_Project.Scripts.Ice.IceBulletHit"] = function (request, data, root) {
  var i3106 = root || request.c( '_Project.Scripts.Ice.IceBulletHit' )
  var i3107 = data
  i3106.freezeSeconds = i3107[0]
  return i3106
}

Deserializers["_Project.Scripts.Ricochet.RicochetPayload"] = function (request, data, root) {
  var i3108 = root || request.c( '_Project.Scripts.Ricochet.RicochetPayload' )
  var i3109 = data
  request.r(i3109[0], i3109[1], 0, i3108, 'roundPrefab')
  i3108.speed = i3109[2]
  i3108.lifetimeSeconds = i3109[3]
  i3108.bounceOffsetMinDegrees = i3109[4]
  i3108.bounceOffsetMaxDegrees = i3109[5]
  return i3108
}

Deserializers["_Project.Scripts.Ricochet.RicochetRound"] = function (request, data, root) {
  var i3110 = root || request.c( '_Project.Scripts.Ricochet.RicochetRound' )
  var i3111 = data
  i3110.radius = i3111[0]
  var i3113 = i3111[1]
  var i3112 = []
  for(var i = 0; i < i3113.length; i += 2) {
  request.r(i3113[i + 0], i3113[i + 1], 2, i3112, '')
  }
  i3110.trails = i3112
  return i3110
}

Deserializers["_Project.Scripts.Bomb.BombBody"] = function (request, data, root) {
  var i3114 = root || request.c( '_Project.Scripts.Bomb.BombBody' )
  var i3115 = data
  i3114.motionKind = i3115[0]
  i3114.launchDelaySeconds = i3115[1]
  i3114.launchSpeed = i3115[2]
  i3114.launchDirection = new pc.Vec2( i3115[3], i3115[4] )
  i3114.arcMinAngleDegrees = i3115[5]
  i3114.arcMaxAngleDegrees = i3115[6]
  i3114.arcSpeedJitter = i3115[7]
  i3114.arcCurveAcceleration = i3115[8]
  i3114.spawnSpinDegrees = i3115[9]
  i3114.graphicForwardOffsetDegrees = i3115[10]
  i3114.detonationMode = i3115[11]
  i3114.triggers = i3115[12]
  i3114.canExplode = !!i3115[13]
  i3114.impactSurfaces = UnityEngine.LayerMask.FromIntegerValue( i3115[14] )
  i3114.armingSurfaces = UnityEngine.LayerMask.FromIntegerValue( i3115[15] )
  i3114.impactImpulse = i3115[16]
  i3114.detonateWhileHeld = !!i3115[17]
  i3114.selfDetonateSeconds = i3115[18]
  i3114.maximumFuseSeconds = i3115[19]
  i3114.maxHp = i3115[20]
  i3114.acceptsProjectileDamage = !!i3115[21]
  i3114.acceptsExplosionDamage = !!i3115[22]
  i3114.vanishesWhenChained = !!i3115[23]
  i3114.acceptsMeleeDamage = !!i3115[24]
  i3114.acceptsAtomicDamage = !!i3115[25]
  i3114.collidesWithRicochet = !!i3115[26]
  i3114.isAtomic = !!i3115[27]
  i3114.fuseSeconds = i3115[28]
  i3114.blastRadius = i3115[29]
  i3114.actorBlastRadius = i3115[30]
  i3114.damage = i3115[31]
  i3114.damageArea = new pc.Vec2( i3115[32], i3115[33] )
  i3114.damagesTiles = !!i3115[34]
  i3114.damagesActors = !!i3115[35]
  i3114.affectsBreakables = !!i3115[36]
  i3114.damageLayers = UnityEngine.LayerMask.FromIntegerValue( i3115[37] )
  i3114.knockbackImpulse = i3115[38]
  request.r(i3115[39], i3115[40], 0, i3114, 'explosionVfx')
  i3114.vfxLifetime = i3115[41]
  var i3117 = i3115[42]
  var i3116 = []
  for(var i = 0; i < i3117.length; i += 2) {
  request.r(i3117[i + 0], i3117[i + 1], 2, i3116, '')
  }
  i3114.explodeClips = i3116
  i3114.explodeVolume = i3115[43]
  request.r(i3115[44], i3115[45], 0, i3114, 'startClip')
  i3114.startVolume = i3115[46]
  request.r(i3115[47], i3115[48], 0, i3114, 'fuseStartClip')
  i3114.fuseStartVolume = i3115[49]
  request.r(i3115[50], i3115[51], 0, i3114, 'graphic')
  i3114.cameraShakeMagnitude = i3115[52]
  i3114.analyticsId = i3115[53]
  return i3114
}

Deserializers["_Project.Scripts.Bomb.BombFrameBlink"] = function (request, data, root) {
  var i3118 = root || request.c( '_Project.Scripts.Bomb.BombFrameBlink' )
  var i3119 = data
  request.r(i3119[0], i3119[1], 0, i3118, 'target')
  request.r(i3119[2], i3119[3], 0, i3118, 'restFrame')
  request.r(i3119[4], i3119[5], 0, i3118, 'blinkFrame')
  i3118.intervalSeconds = i3119[6]
  return i3118
}

Deserializers["_Project.Scripts.Bomb.BombTriggeredFrame"] = function (request, data, root) {
  var i3120 = root || request.c( '_Project.Scripts.Bomb.BombTriggeredFrame' )
  var i3121 = data
  request.r(i3121[0], i3121[1], 0, i3120, 'target')
  request.r(i3121[2], i3121[3], 0, i3120, 'triggeredFrame')
  return i3120
}

Deserializers["_Project.Scripts.Breakable.BreakableBody"] = function (request, data, root) {
  var i3122 = root || request.c( '_Project.Scripts.Breakable.BreakableBody' )
  var i3123 = data
  i3122.immunity = i3123[0]
  request.r(i3123[1], i3123[2], 0, i3122, 'breakSound')
  i3122.breakVolume = i3123[3]
  return i3122
}

Deserializers["_Project.Scripts.Breakable.BreakablePiece"] = function (request, data, root) {
  var i3124 = root || request.c( '_Project.Scripts.Breakable.BreakablePiece' )
  var i3125 = data
  i3124.copyIndex = i3125[0]
  return i3124
}

Deserializers["Sandbox.Equipment.EquipmentBody"] = function (request, data, root) {
  var i3126 = root || request.c( 'Sandbox.Equipment.EquipmentBody' )
  var i3127 = data
  i3126.slot = i3127[0]
  i3126.protection = i3127[1]
  i3126.sortingOffset = i3127[2]
  var i3129 = i3127[3]
  var i3128 = []
  for(var i = 0; i < i3129.length; i += 2) {
  request.r(i3129[i + 0], i3129[i + 1], 2, i3128, '')
  }
  i3126.equipClips = i3128
  i3126.equipVolume = i3127[4]
  i3126.analyticsId = i3127[5]
  return i3126
}

Deserializers["_Project.Scripts.World.PlacedTile"] = function (request, data, root) {
  var i3130 = root || request.c( '_Project.Scripts.World.PlacedTile' )
  var i3131 = data
  return i3130
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i3132 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i3133 = data
  i3132.pivot = new pc.Vec2( i3133[0], i3133[1] )
  i3132.anchorMin = new pc.Vec2( i3133[2], i3133[3] )
  i3132.anchorMax = new pc.Vec2( i3133[4], i3133[5] )
  i3132.sizeDelta = new pc.Vec2( i3133[6], i3133[7] )
  i3132.anchoredPosition3D = new pc.Vec3( i3133[8], i3133[9], i3133[10] )
  i3132.rotation = new pc.Quat(i3133[11], i3133[12], i3133[13], i3133[14])
  i3132.scale = new pc.Vec3( i3133[15], i3133[16], i3133[17] )
  return i3132
}

Deserializers["_Project.Scripts.Tutorial.TutorialPanelView"] = function (request, data, root) {
  var i3134 = root || request.c( '_Project.Scripts.Tutorial.TutorialPanelView' )
  var i3135 = data
  request.r(i3135[0], i3135[1], 0, i3134, 'target')
  request.r(i3135[2], i3135[3], 0, i3134, 'content')
  request.r(i3135[4], i3135[5], 0, i3134, 'handPointer')
  i3134.handTipOffset = new pc.Vec2( i3135[6], i3135[7] )
  i3134.tapPulseSeconds = i3135[8]
  i3134.tapPulseScale = i3135[9]
  i3134.holdDragFadeSeconds = i3135[10]
  i3134.holdDragPressSeconds = i3135[11]
  i3134.holdDragHoldSeconds = i3135[12]
  i3134.holdDragMoveSeconds = i3135[13]
  i3134.holdDragPauseSeconds = i3135[14]
  i3134.holdDragPressScale = i3135[15]
  i3134.easeCurve = new pc.AnimationCurve( { keys_flow: i3135[16] } )
  i3134.portraitNotchOffset = i3135[17]
  return i3134
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i3136 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i3137 = data
  i3136.cullTransparentMesh = !!i3137[0]
  return i3136
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i3138 = root || request.c( 'UnityEngine.UI.Image' )
  var i3139 = data
  request.r(i3139[0], i3139[1], 0, i3138, 'm_Sprite')
  i3138.m_Type = i3139[2]
  i3138.m_PreserveAspect = !!i3139[3]
  i3138.m_FillCenter = !!i3139[4]
  i3138.m_FillMethod = i3139[5]
  i3138.m_FillAmount = i3139[6]
  i3138.m_FillClockwise = !!i3139[7]
  i3138.m_FillOrigin = i3139[8]
  i3138.m_UseSpriteMesh = !!i3139[9]
  i3138.m_PixelsPerUnitMultiplier = i3139[10]
  request.r(i3139[11], i3139[12], 0, i3138, 'm_Material')
  i3138.m_Maskable = !!i3139[13]
  i3138.m_Color = new pc.Color(i3139[14], i3139[15], i3139[16], i3139[17])
  i3138.m_RaycastTarget = !!i3139[18]
  i3138.m_RaycastPadding = new pc.Vec4( i3139[19], i3139[20], i3139[21], i3139[22] )
  return i3138
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i3140 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i3141 = data
  i3140.m_hasFontAssetChanged = !!i3141[0]
  request.r(i3141[1], i3141[2], 0, i3140, 'm_baseMaterial')
  i3140.m_maskOffset = new pc.Vec4( i3141[3], i3141[4], i3141[5], i3141[6] )
  i3140.m_text = i3141[7]
  i3140.m_isRightToLeft = !!i3141[8]
  request.r(i3141[9], i3141[10], 0, i3140, 'm_fontAsset')
  request.r(i3141[11], i3141[12], 0, i3140, 'm_sharedMaterial')
  var i3143 = i3141[13]
  var i3142 = []
  for(var i = 0; i < i3143.length; i += 2) {
  request.r(i3143[i + 0], i3143[i + 1], 2, i3142, '')
  }
  i3140.m_fontSharedMaterials = i3142
  request.r(i3141[14], i3141[15], 0, i3140, 'm_fontMaterial')
  var i3145 = i3141[16]
  var i3144 = []
  for(var i = 0; i < i3145.length; i += 2) {
  request.r(i3145[i + 0], i3145[i + 1], 2, i3144, '')
  }
  i3140.m_fontMaterials = i3144
  i3140.m_fontColor32 = UnityEngine.Color32.ConstructColor(i3141[17], i3141[18], i3141[19], i3141[20])
  i3140.m_fontColor = new pc.Color(i3141[21], i3141[22], i3141[23], i3141[24])
  i3140.m_enableVertexGradient = !!i3141[25]
  i3140.m_colorMode = i3141[26]
  i3140.m_fontColorGradient = request.d('TMPro.VertexGradient', i3141[27], i3140.m_fontColorGradient)
  request.r(i3141[28], i3141[29], 0, i3140, 'm_fontColorGradientPreset')
  request.r(i3141[30], i3141[31], 0, i3140, 'm_spriteAsset')
  i3140.m_tintAllSprites = !!i3141[32]
  request.r(i3141[33], i3141[34], 0, i3140, 'm_StyleSheet')
  i3140.m_TextStyleHashCode = i3141[35]
  i3140.m_overrideHtmlColors = !!i3141[36]
  i3140.m_faceColor = UnityEngine.Color32.ConstructColor(i3141[37], i3141[38], i3141[39], i3141[40])
  i3140.m_fontSize = i3141[41]
  i3140.m_fontSizeBase = i3141[42]
  i3140.m_fontWeight = i3141[43]
  i3140.m_enableAutoSizing = !!i3141[44]
  i3140.m_fontSizeMin = i3141[45]
  i3140.m_fontSizeMax = i3141[46]
  i3140.m_fontStyle = i3141[47]
  i3140.m_HorizontalAlignment = i3141[48]
  i3140.m_VerticalAlignment = i3141[49]
  i3140.m_textAlignment = i3141[50]
  i3140.m_characterSpacing = i3141[51]
  i3140.m_wordSpacing = i3141[52]
  i3140.m_lineSpacing = i3141[53]
  i3140.m_lineSpacingMax = i3141[54]
  i3140.m_paragraphSpacing = i3141[55]
  i3140.m_charWidthMaxAdj = i3141[56]
  i3140.m_TextWrappingMode = i3141[57]
  i3140.m_wordWrappingRatios = i3141[58]
  i3140.m_overflowMode = i3141[59]
  request.r(i3141[60], i3141[61], 0, i3140, 'm_linkedTextComponent')
  request.r(i3141[62], i3141[63], 0, i3140, 'parentLinkedComponent')
  i3140.m_enableKerning = !!i3141[64]
  var i3147 = i3141[65]
  var i3146 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i3147.length; i += 1) {
    i3146.add(i3147[i + 0]);
  }
  i3140.m_ActiveFontFeatures = i3146
  i3140.m_enableExtraPadding = !!i3141[66]
  i3140.checkPaddingRequired = !!i3141[67]
  i3140.m_isRichText = !!i3141[68]
  i3140.m_parseCtrlCharacters = !!i3141[69]
  i3140.m_isOrthographic = !!i3141[70]
  i3140.m_isCullingEnabled = !!i3141[71]
  i3140.m_horizontalMapping = i3141[72]
  i3140.m_verticalMapping = i3141[73]
  i3140.m_uvLineOffset = i3141[74]
  i3140.m_geometrySortingOrder = i3141[75]
  i3140.m_IsTextObjectScaleStatic = !!i3141[76]
  i3140.m_VertexBufferAutoSizeReduction = !!i3141[77]
  i3140.m_useMaxVisibleDescender = !!i3141[78]
  i3140.m_pageToDisplay = i3141[79]
  i3140.m_margin = new pc.Vec4( i3141[80], i3141[81], i3141[82], i3141[83] )
  i3140.m_isUsingLegacyAnimationComponent = !!i3141[84]
  i3140.m_isVolumetricText = !!i3141[85]
  request.r(i3141[86], i3141[87], 0, i3140, 'm_Material')
  i3140.m_EmojiFallbackSupport = !!i3141[88]
  i3140.m_Maskable = !!i3141[89]
  i3140.m_Color = new pc.Color(i3141[90], i3141[91], i3141[92], i3141[93])
  i3140.m_RaycastTarget = !!i3141[94]
  i3140.m_RaycastPadding = new pc.Vec4( i3141[95], i3141[96], i3141[97], i3141[98] )
  return i3140
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i3148 = root || request.c( 'TMPro.VertexGradient' )
  var i3149 = data
  i3148.topLeft = new pc.Color(i3149[0], i3149[1], i3149[2], i3149[3])
  i3148.topRight = new pc.Color(i3149[4], i3149[5], i3149[6], i3149[7])
  i3148.bottomLeft = new pc.Color(i3149[8], i3149[9], i3149[10], i3149[11])
  i3148.bottomRight = new pc.Color(i3149[12], i3149[13], i3149[14], i3149[15])
  return i3148
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i3152 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i3153 = data
  i3152.name = i3153[0]
  i3152.index = i3153[1]
  i3152.startup = !!i3153[2]
  return i3152
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i3154 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i3155 = data
  i3154.aspect = i3155[0]
  i3154.orthographic = !!i3155[1]
  i3154.orthographicSize = i3155[2]
  i3154.backgroundColor = new pc.Color(i3155[3], i3155[4], i3155[5], i3155[6])
  i3154.nearClipPlane = i3155[7]
  i3154.farClipPlane = i3155[8]
  i3154.fieldOfView = i3155[9]
  i3154.depth = i3155[10]
  i3154.clearFlags = i3155[11]
  i3154.cullingMask = i3155[12]
  i3154.rect = i3155[13]
  request.r(i3155[14], i3155[15], 0, i3154, 'targetTexture')
  i3154.usePhysicalProperties = !!i3155[16]
  i3154.focalLength = i3155[17]
  i3154.sensorSize = new pc.Vec2( i3155[18], i3155[19] )
  i3154.lensShift = new pc.Vec2( i3155[20], i3155[21] )
  i3154.gateFit = i3155[22]
  i3154.commandBufferCount = i3155[23]
  i3154.cameraType = i3155[24]
  i3154.enabled = !!i3155[25]
  return i3154
}

Deserializers["_Project.Scripts.Bomb.CameraShake"] = function (request, data, root) {
  var i3156 = root || request.c( '_Project.Scripts.Bomb.CameraShake' )
  var i3157 = data
  return i3156
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i3158 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i3159 = data
  request.r(i3159[0], i3159[1], 0, i3158, 'm_FirstSelected')
  i3158.m_sendNavigationEvents = !!i3159[2]
  i3158.m_DragThreshold = i3159[3]
  return i3158
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i3160 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i3161 = data
  i3160.m_HorizontalAxis = i3161[0]
  i3160.m_VerticalAxis = i3161[1]
  i3160.m_SubmitButton = i3161[2]
  i3160.m_CancelButton = i3161[3]
  i3160.m_InputActionsPerSecond = i3161[4]
  i3160.m_RepeatDelay = i3161[5]
  i3160.m_ForceModuleActive = !!i3161[6]
  i3160.m_SendPointerHoverToParent = !!i3161[7]
  return i3160
}

Deserializers["Sandbox.Core.CharacterTickSystem"] = function (request, data, root) {
  var i3162 = root || request.c( 'Sandbox.Core.CharacterTickSystem' )
  var i3163 = data
  return i3162
}

Deserializers["_Project.Scripts.Bomb.BlastQueueRunner"] = function (request, data, root) {
  var i3164 = root || request.c( '_Project.Scripts.Bomb.BlastQueueRunner' )
  var i3165 = data
  return i3164
}

Deserializers["Sandbox.Combat.BloodFx"] = function (request, data, root) {
  var i3166 = root || request.c( 'Sandbox.Combat.BloodFx' )
  var i3167 = data
  request.r(i3167[0], i3167[1], 0, i3166, 'prefab')
  i3166.capacity = i3167[2]
  i3166.lifetime = i3167[3]
  return i3166
}

Deserializers["_Project.Scripts.World.PlacedTileGrid"] = function (request, data, root) {
  var i3168 = root || request.c( '_Project.Scripts.World.PlacedTileGrid' )
  var i3169 = data
  request.r(i3169[0], i3169[1], 0, i3168, 'placement')
  request.r(i3169[2], i3169[3], 0, i3168, 'eraseTool')
  request.r(i3169[4], i3169[5], 0, i3168, 'tileRoot')
  return i3168
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i3170 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i3171 = data
  request.r(i3171[0], i3171[1], 0, i3170, 'clip')
  request.r(i3171[2], i3171[3], 0, i3170, 'outputAudioMixerGroup')
  i3170.playOnAwake = !!i3171[4]
  i3170.loop = !!i3171[5]
  i3170.time = i3171[6]
  i3170.volume = i3171[7]
  i3170.pitch = i3171[8]
  i3170.enabled = !!i3171[9]
  return i3170
}

Deserializers["Sandbox.Interaction.PointerGestureInput"] = function (request, data, root) {
  var i3172 = root || request.c( 'Sandbox.Interaction.PointerGestureInput' )
  var i3173 = data
  i3172.holdSeconds = i3173[0]
  i3172.dragThreshold = i3173[1]
  return i3172
}

Deserializers["Sandbox.Interaction.DragController"] = function (request, data, root) {
  var i3174 = root || request.c( 'Sandbox.Interaction.DragController' )
  var i3175 = data
  request.r(i3175[0], i3175[1], 0, i3174, 'cam')
  i3174.proxyMass = i3175[2]
  i3174.throwSpeedDivisor = i3175[3]
  i3174.referenceOrthographicSize = i3175[4]
  return i3174
}

Deserializers["_Project.Scripts.Interaction.CameraPanController"] = function (request, data, root) {
  var i3176 = root || request.c( '_Project.Scripts.Interaction.CameraPanController' )
  var i3177 = data
  request.r(i3177[0], i3177[1], 0, i3176, 'cam')
  request.r(i3177[2], i3177[3], 0, i3176, 'panTransform')
  i3176.panMin = new pc.Vec2( i3177[4], i3177[5] )
  i3176.panMax = new pc.Vec2( i3177[6], i3177[7] )
  i3176.smoothTime = i3177[8]
  return i3176
}

Deserializers["Sandbox.Character.CharacterPlacementController"] = function (request, data, root) {
  var i3178 = root || request.c( 'Sandbox.Character.CharacterPlacementController' )
  var i3179 = data
  request.r(i3179[0], i3179[1], 0, i3178, 'cam')
  request.r(i3179[2], i3179[3], 0, i3178, 'armedPrefab')
  i3178.armedKind = i3179[4]
  request.r(i3179[5], i3179[6], 0, i3178, 'placeSound')
  i3178.placeVolume = i3179[7]
  request.r(i3179[8], i3179[9], 0, i3178, 'audioSource')
  request.r(i3179[10], i3179[11], 0, i3178, 'spawnEffectPrefab')
  i3178.spawnEffectLifetime = i3179[12]
  request.r(i3179[13], i3179[14], 0, i3178, 'characterRoot')
  request.r(i3179[15], i3179[16], 0, i3178, 'itemRoot')
  request.r(i3179[17], i3179[18], 0, i3178, 'eraseTool')
  request.r(i3179[19], i3179[20], 0, i3178, 'ropeTool')
  return i3178
}

Deserializers["_Project.Scripts.World.EraseTool"] = function (request, data, root) {
  var i3180 = root || request.c( '_Project.Scripts.World.EraseTool' )
  var i3181 = data
  request.r(i3181[0], i3181[1], 0, i3180, 'drag')
  return i3180
}

Deserializers["_Project.Scripts.Rope.RopeTool"] = function (request, data, root) {
  var i3182 = root || request.c( '_Project.Scripts.Rope.RopeTool' )
  var i3183 = data
  request.r(i3183[0], i3183[1], 0, i3182, 'ropeSprite')
  request.r(i3183[2], i3183[3], 0, i3182, 'anchorSprite')
  request.r(i3183[4], i3183[5], 0, i3182, 'spriteMaterial')
  request.r(i3183[6], i3183[7], 0, i3182, 'root')
  return i3182
}

Deserializers["_Project.Scripts.CameraRig.CameraZoomController"] = function (request, data, root) {
  var i3184 = root || request.c( '_Project.Scripts.CameraRig.CameraZoomController' )
  var i3185 = data
  i3184.minOrthographicSize = i3185[0]
  i3184.maxOrthographicSize = i3185[1]
  request.r(i3185[2], i3185[3], 0, i3184, 'targetCamera')
  request.r(i3185[4], i3185[5], 0, i3184, 'zoomInput')
  return i3184
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i3186 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i3187 = data
  i3186.planeDistance = i3187[0]
  i3186.referencePixelsPerUnit = i3187[1]
  i3186.isFallbackOverlay = !!i3187[2]
  i3186.renderMode = i3187[3]
  i3186.renderOrder = i3187[4]
  i3186.sortingLayerName = i3187[5]
  i3186.sortingOrder = i3187[6]
  i3186.scaleFactor = i3187[7]
  request.r(i3187[8], i3187[9], 0, i3186, 'worldCamera')
  i3186.overrideSorting = !!i3187[10]
  i3186.pixelPerfect = !!i3187[11]
  i3186.targetDisplay = i3187[12]
  i3186.overridePixelPerfect = !!i3187[13]
  i3186.enabled = !!i3187[14]
  return i3186
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i3188 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i3189 = data
  i3188.m_UiScaleMode = i3189[0]
  i3188.m_ReferencePixelsPerUnit = i3189[1]
  i3188.m_ScaleFactor = i3189[2]
  i3188.m_ReferenceResolution = new pc.Vec2( i3189[3], i3189[4] )
  i3188.m_ScreenMatchMode = i3189[5]
  i3188.m_MatchWidthOrHeight = i3189[6]
  i3188.m_PhysicalUnit = i3189[7]
  i3188.m_FallbackScreenDPI = i3189[8]
  i3188.m_DefaultSpriteDPI = i3189[9]
  i3188.m_DynamicPixelsPerUnit = i3189[10]
  i3188.m_PresetInfoIsWorld = !!i3189[11]
  return i3188
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i3190 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i3191 = data
  i3190.m_IgnoreReversedGraphics = !!i3191[0]
  i3190.m_BlockingObjects = i3191[1]
  i3190.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i3191[2] )
  return i3190
}

Deserializers["N99.Playable.N99Layout"] = function (request, data, root) {
  var i3192 = root || request.c( 'N99.Playable.N99Layout' )
  var i3193 = data
  request.r(i3193[0], i3193[1], 0, i3192, 'scaler')
  request.r(i3193[2], i3193[3], 0, i3192, 'worldCamera')
  request.r(i3193[4], i3193[5], 0, i3192, 'paletteRoot')
  request.r(i3193[6], i3193[7], 0, i3192, 'categoryPane')
  request.r(i3193[8], i3193[9], 0, i3192, 'categoryContent')
  request.r(i3193[10], i3193[11], 0, i3192, 'itemPane')
  request.r(i3193[12], i3193[13], 0, i3192, 'itemViewport')
  request.r(i3193[14], i3193[15], 0, i3192, 'itemScroll')
  request.r(i3193[16], i3193[17], 0, i3192, 'itemContent')
  request.r(i3193[18], i3193[19], 0, i3192, 'scrollbar')
  request.r(i3193[20], i3193[21], 0, i3192, 'buttonColumn')
  request.r(i3193[22], i3193[23], 0, i3192, 'grid')
  request.r(i3193[24], i3193[25], 0, i3192, 'palette')
  request.r(i3193[26], i3193[27], 0, i3192, 'zoomSlider')
  request.r(i3193[28], i3193[29], 0, i3192, 'safeArea')
  i3192.portraitPanelHeight = i3193[30]
  i3192.portraitToolRow = i3193[31]
  i3192.portraitTabRow = i3193[32]
  i3192.portraitTopInset = i3193[33]
  i3192.portraitTopButtonsDrop = i3193[34]
  i3192.landscapeSideInset = i3193[35]
  i3192.cell = i3193[36]
  i3192.spacing = i3193[37]
  i3192.padding = new pc.Vec4( i3193[38], i3193[39], i3193[40], i3193[41] )
  return i3192
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i3194 = root || request.c( 'UnityEngine.UI.Slider' )
  var i3195 = data
  request.r(i3195[0], i3195[1], 0, i3194, 'm_FillRect')
  request.r(i3195[2], i3195[3], 0, i3194, 'm_HandleRect')
  i3194.m_Direction = i3195[4]
  i3194.m_MinValue = i3195[5]
  i3194.m_MaxValue = i3195[6]
  i3194.m_WholeNumbers = !!i3195[7]
  i3194.m_Value = i3195[8]
  i3194.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i3195[9], i3194.m_OnValueChanged)
  i3194.m_Navigation = request.d('UnityEngine.UI.Navigation', i3195[10], i3194.m_Navigation)
  i3194.m_Transition = i3195[11]
  i3194.m_Colors = request.d('UnityEngine.UI.ColorBlock', i3195[12], i3194.m_Colors)
  i3194.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i3195[13], i3194.m_SpriteState)
  i3194.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i3195[14], i3194.m_AnimationTriggers)
  i3194.m_Interactable = !!i3195[15]
  request.r(i3195[16], i3195[17], 0, i3194, 'm_TargetGraphic')
  return i3194
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i3196 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i3197 = data
  i3196.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i3197[0], i3196.m_PersistentCalls)
  return i3196
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i3198 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i3199 = data
  var i3201 = i3199[0]
  var i3200 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i3201.length; i += 1) {
    i3200.add(request.d('UnityEngine.Events.PersistentCall', i3201[i + 0]));
  }
  i3198.m_Calls = i3200
  return i3198
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i3204 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i3205 = data
  request.r(i3205[0], i3205[1], 0, i3204, 'm_Target')
  i3204.m_TargetAssemblyTypeName = i3205[2]
  i3204.m_MethodName = i3205[3]
  i3204.m_Mode = i3205[4]
  i3204.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i3205[5], i3204.m_Arguments)
  i3204.m_CallState = i3205[6]
  return i3204
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i3206 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i3207 = data
  i3206.m_Mode = i3207[0]
  i3206.m_WrapAround = !!i3207[1]
  request.r(i3207[2], i3207[3], 0, i3206, 'm_SelectOnUp')
  request.r(i3207[4], i3207[5], 0, i3206, 'm_SelectOnDown')
  request.r(i3207[6], i3207[7], 0, i3206, 'm_SelectOnLeft')
  request.r(i3207[8], i3207[9], 0, i3206, 'm_SelectOnRight')
  return i3206
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i3208 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i3209 = data
  i3208.m_NormalColor = new pc.Color(i3209[0], i3209[1], i3209[2], i3209[3])
  i3208.m_HighlightedColor = new pc.Color(i3209[4], i3209[5], i3209[6], i3209[7])
  i3208.m_PressedColor = new pc.Color(i3209[8], i3209[9], i3209[10], i3209[11])
  i3208.m_SelectedColor = new pc.Color(i3209[12], i3209[13], i3209[14], i3209[15])
  i3208.m_DisabledColor = new pc.Color(i3209[16], i3209[17], i3209[18], i3209[19])
  i3208.m_ColorMultiplier = i3209[20]
  i3208.m_FadeDuration = i3209[21]
  return i3208
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i3210 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i3211 = data
  request.r(i3211[0], i3211[1], 0, i3210, 'm_HighlightedSprite')
  request.r(i3211[2], i3211[3], 0, i3210, 'm_PressedSprite')
  request.r(i3211[4], i3211[5], 0, i3210, 'm_SelectedSprite')
  request.r(i3211[6], i3211[7], 0, i3210, 'm_DisabledSprite')
  return i3210
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i3212 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i3213 = data
  i3212.m_NormalTrigger = i3213[0]
  i3212.m_HighlightedTrigger = i3213[1]
  i3212.m_PressedTrigger = i3213[2]
  i3212.m_SelectedTrigger = i3213[3]
  i3212.m_DisabledTrigger = i3213[4]
  return i3212
}

Deserializers["_Project.Scripts.CameraRig.UI.ZoomSliderInput"] = function (request, data, root) {
  var i3214 = root || request.c( '_Project.Scripts.CameraRig.UI.ZoomSliderInput' )
  var i3215 = data
  request.r(i3215[0], i3215[1], 0, i3214, 'slider')
  i3214.zoomSmoothFactor = i3215[2]
  return i3214
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i3216 = root || request.c( 'UnityEngine.UI.Button' )
  var i3217 = data
  i3216.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i3217[0], i3216.m_OnClick)
  i3216.m_Navigation = request.d('UnityEngine.UI.Navigation', i3217[1], i3216.m_Navigation)
  i3216.m_Transition = i3217[2]
  i3216.m_Colors = request.d('UnityEngine.UI.ColorBlock', i3217[3], i3216.m_Colors)
  i3216.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i3217[4], i3216.m_SpriteState)
  i3216.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i3217[5], i3216.m_AnimationTriggers)
  i3216.m_Interactable = !!i3217[6]
  request.r(i3217[7], i3217[8], 0, i3216, 'm_TargetGraphic')
  return i3216
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i3218 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i3219 = data
  i3218.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i3219[0], i3218.m_PersistentCalls)
  return i3218
}

Deserializers["N99.Playable.ButtonPressEffect"] = function (request, data, root) {
  var i3220 = root || request.c( 'N99.Playable.ButtonPressEffect' )
  var i3221 = data
  request.r(i3221[0], i3221[1], 0, i3220, 'target')
  i3220.pressedScale = i3221[2]
  i3220.pressDuration = i3221[3]
  i3220.releaseDuration = i3221[4]
  return i3220
}

Deserializers["_Project.Scripts.Palette.UI.PalettePanelController"] = function (request, data, root) {
  var i3222 = root || request.c( '_Project.Scripts.Palette.UI.PalettePanelController' )
  var i3223 = data
  request.r(i3223[0], i3223[1], 0, i3222, 'placement')
  var i3225 = i3223[2]
  var i3224 = new (System.Collections.Generic.List$1(Bridge.ns('_Project.Scripts.Palette.UI.PaletteTab')))
  for(var i = 0; i < i3225.length; i += 1) {
    i3224.add(request.d('_Project.Scripts.Palette.UI.PaletteTab', i3225[i + 0]));
  }
  i3222.tabs = i3224
  request.r(i3223[3], i3223[4], 0, i3222, 'grid')
  i3222.activeTab = i3223[5]
  return i3222
}

Deserializers["_Project.Scripts.Palette.UI.PaletteTab"] = function (request, data, root) {
  var i3228 = root || request.c( '_Project.Scripts.Palette.UI.PaletteTab' )
  var i3229 = data
  i3228.categoryId = i3229[0]
  request.r(i3229[1], i3229[2], 0, i3228, 'tabButton')
  request.r(i3229[3], i3229[4], 0, i3228, 'selectionOutline')
  var i3231 = i3229[5]
  var i3230 = new (System.Collections.Generic.List$1(Bridge.ns('_Project.Scripts.Palette.UI.PaletteCell')))
  for(var i = 0; i < i3231.length; i += 1) {
    i3230.add(request.d('_Project.Scripts.Palette.UI.PaletteCell', i3231[i + 0]));
  }
  i3228.cells = i3230
  return i3228
}

Deserializers["_Project.Scripts.Palette.UI.PaletteCell"] = function (request, data, root) {
  var i3234 = root || request.c( '_Project.Scripts.Palette.UI.PaletteCell' )
  var i3235 = data
  i3234.displayName = i3235[0]
  i3234.kind = i3235[1]
  request.r(i3235[2], i3235[3], 0, i3234, 'prefab')
  request.r(i3235[4], i3235[5], 0, i3234, 'icon')
  request.r(i3235[6], i3235[7], 0, i3234, 'button')
  request.r(i3235[8], i3235[9], 0, i3234, 'selectedOutline')
  request.r(i3235[10], i3235[11], 0, i3234, 'rect')
  return i3234
}

Deserializers["N99.Playable.N99PaletteTools"] = function (request, data, root) {
  var i3236 = root || request.c( 'N99.Playable.N99PaletteTools' )
  var i3237 = data
  request.r(i3237[0], i3237[1], 0, i3236, 'palette')
  request.r(i3237[2], i3237[3], 0, i3236, 'placement')
  request.r(i3237[4], i3237[5], 0, i3236, 'layout')
  request.r(i3237[6], i3237[7], 0, i3236, 'slidingRoot')
  request.r(i3237[8], i3237[9], 0, i3236, 'paletteRoot')
  request.r(i3237[10], i3237[11], 0, i3236, 'toggleButton')
  request.r(i3237[12], i3237[13], 0, i3236, 'modeButton')
  request.r(i3237[14], i3237[15], 0, i3236, 'modeFill')
  var i3239 = i3237[16]
  var i3238 = []
  for(var i = 0; i < i3239.length; i += 2) {
  request.r(i3239[i + 0], i3239[i + 1], 2, i3238, '')
  }
  i3236.inertButtons = i3238
  i3236.slideSeconds = i3237[17]
  i3236.activeFill = new pc.Color(i3237[18], i3237[19], i3237[20], i3237[21])
  request.r(i3237[22], i3237[23], 0, i3236, 'eraseTool')
  request.r(i3237[24], i3237[25], 0, i3236, 'eraseButton')
  request.r(i3237[26], i3237[27], 0, i3236, 'eraseFill')
  request.r(i3237[28], i3237[29], 0, i3236, 'resetButton')
  request.r(i3237[30], i3237[31], 0, i3236, 'ropeTool')
  request.r(i3237[32], i3237[33], 0, i3236, 'ropeButton')
  request.r(i3237[34], i3237[35], 0, i3236, 'ropeFill')
  return i3236
}

Deserializers["UnityEngine.UI.ScrollRect"] = function (request, data, root) {
  var i3242 = root || request.c( 'UnityEngine.UI.ScrollRect' )
  var i3243 = data
  request.r(i3243[0], i3243[1], 0, i3242, 'm_Content')
  i3242.m_Horizontal = !!i3243[2]
  i3242.m_Vertical = !!i3243[3]
  i3242.m_MovementType = i3243[4]
  i3242.m_Elasticity = i3243[5]
  i3242.m_Inertia = !!i3243[6]
  i3242.m_DecelerationRate = i3243[7]
  i3242.m_ScrollSensitivity = i3243[8]
  request.r(i3243[9], i3243[10], 0, i3242, 'm_Viewport')
  request.r(i3243[11], i3243[12], 0, i3242, 'm_HorizontalScrollbar')
  request.r(i3243[13], i3243[14], 0, i3242, 'm_VerticalScrollbar')
  i3242.m_HorizontalScrollbarVisibility = i3243[15]
  i3242.m_VerticalScrollbarVisibility = i3243[16]
  i3242.m_HorizontalScrollbarSpacing = i3243[17]
  i3242.m_VerticalScrollbarSpacing = i3243[18]
  i3242.m_OnValueChanged = request.d('UnityEngine.UI.ScrollRect+ScrollRectEvent', i3243[19], i3242.m_OnValueChanged)
  return i3242
}

Deserializers["UnityEngine.UI.ScrollRect+ScrollRectEvent"] = function (request, data, root) {
  var i3244 = root || request.c( 'UnityEngine.UI.ScrollRect+ScrollRectEvent' )
  var i3245 = data
  i3244.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i3245[0], i3244.m_PersistentCalls)
  return i3244
}

Deserializers["UnityEngine.UI.RectMask2D"] = function (request, data, root) {
  var i3246 = root || request.c( 'UnityEngine.UI.RectMask2D' )
  var i3247 = data
  i3246.m_Padding = new pc.Vec4( i3247[0], i3247[1], i3247[2], i3247[3] )
  i3246.m_Softness = new pc.Vec2( i3247[4], i3247[5] )
  return i3246
}

Deserializers["UnityEngine.UI.VerticalLayoutGroup"] = function (request, data, root) {
  var i3248 = root || request.c( 'UnityEngine.UI.VerticalLayoutGroup' )
  var i3249 = data
  i3248.m_Spacing = i3249[0]
  i3248.m_ChildForceExpandWidth = !!i3249[1]
  i3248.m_ChildForceExpandHeight = !!i3249[2]
  i3248.m_ChildControlWidth = !!i3249[3]
  i3248.m_ChildControlHeight = !!i3249[4]
  i3248.m_ChildScaleWidth = !!i3249[5]
  i3248.m_ChildScaleHeight = !!i3249[6]
  i3248.m_ReverseArrangement = !!i3249[7]
  i3248.m_Padding = UnityEngine.RectOffset.FromPaddings(i3249[8], i3249[9], i3249[10], i3249[11])
  i3248.m_ChildAlignment = i3249[12]
  return i3248
}

Deserializers["UnityEngine.UI.ContentSizeFitter"] = function (request, data, root) {
  var i3250 = root || request.c( 'UnityEngine.UI.ContentSizeFitter' )
  var i3251 = data
  i3250.m_HorizontalFit = i3251[0]
  i3250.m_VerticalFit = i3251[1]
  return i3250
}

Deserializers["UnityEngine.UI.LayoutElement"] = function (request, data, root) {
  var i3252 = root || request.c( 'UnityEngine.UI.LayoutElement' )
  var i3253 = data
  i3252.m_IgnoreLayout = !!i3253[0]
  i3252.m_MinWidth = i3253[1]
  i3252.m_MinHeight = i3253[2]
  i3252.m_PreferredWidth = i3253[3]
  i3252.m_PreferredHeight = i3253[4]
  i3252.m_FlexibleWidth = i3253[5]
  i3252.m_FlexibleHeight = i3253[6]
  i3252.m_LayoutPriority = i3253[7]
  return i3252
}

Deserializers["_Project.Scripts.Interaction.CameraViewObstruction"] = function (request, data, root) {
  var i3254 = root || request.c( '_Project.Scripts.Interaction.CameraViewObstruction' )
  var i3255 = data
  i3254.edge = i3255[0]
  return i3254
}

Deserializers["UnityEngine.UI.Scrollbar"] = function (request, data, root) {
  var i3256 = root || request.c( 'UnityEngine.UI.Scrollbar' )
  var i3257 = data
  request.r(i3257[0], i3257[1], 0, i3256, 'm_HandleRect')
  i3256.m_Direction = i3257[2]
  i3256.m_Value = i3257[3]
  i3256.m_Size = i3257[4]
  i3256.m_NumberOfSteps = i3257[5]
  i3256.m_OnValueChanged = request.d('UnityEngine.UI.Scrollbar+ScrollEvent', i3257[6], i3256.m_OnValueChanged)
  i3256.m_Navigation = request.d('UnityEngine.UI.Navigation', i3257[7], i3256.m_Navigation)
  i3256.m_Transition = i3257[8]
  i3256.m_Colors = request.d('UnityEngine.UI.ColorBlock', i3257[9], i3256.m_Colors)
  i3256.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i3257[10], i3256.m_SpriteState)
  i3256.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i3257[11], i3256.m_AnimationTriggers)
  i3256.m_Interactable = !!i3257[12]
  request.r(i3257[13], i3257[14], 0, i3256, 'm_TargetGraphic')
  return i3256
}

Deserializers["UnityEngine.UI.Scrollbar+ScrollEvent"] = function (request, data, root) {
  var i3258 = root || request.c( 'UnityEngine.UI.Scrollbar+ScrollEvent' )
  var i3259 = data
  i3258.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i3259[0], i3258.m_PersistentCalls)
  return i3258
}

Deserializers["_Project.Scripts.Palette.UI.PaletteItemGridAdapter"] = function (request, data, root) {
  var i3260 = root || request.c( '_Project.Scripts.Palette.UI.PaletteItemGridAdapter' )
  var i3261 = data
  request.r(i3261[0], i3261[1], 0, i3260, 'scroll')
  var i3263 = i3261[2]
  var i3262 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.RectTransform')))
  for(var i = 0; i < i3263.length; i += 2) {
  request.r(i3263[i + 0], i3263[i + 1], 1, i3262, '')
  }
  i3260.cells = i3262
  return i3260
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i3266 = root || request.c( 'UnityEngine.UI.Mask' )
  var i3267 = data
  i3266.m_ShowMaskGraphic = !!i3267[0]
  return i3266
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i3268 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i3269 = data
  i3268.m_Alpha = i3269[0]
  i3268.m_Interactable = !!i3269[1]
  i3268.m_BlocksRaycasts = !!i3269[2]
  i3268.m_IgnoreParentGroups = !!i3269[3]
  i3268.enabled = !!i3269[4]
  return i3268
}

Deserializers["N99.Playable.N99TutorialRunner"] = function (request, data, root) {
  var i3270 = root || request.c( 'N99.Playable.N99TutorialRunner' )
  var i3271 = data
  i3270.mode = i3271[0]
  request.r(i3271[1], i3271[2], 0, i3270, 'onboardingConfig')
  request.r(i3271[3], i3271[4], 0, i3270, 'monsterSpawnConfig')
  var i3273 = i3271[5]
  var i3272 = []
  for(var i = 0; i < i3273.length; i += 1) {
    i3272.push( i3273[i + 0] );
  }
  i3270.spawnMonsters = i3272
  request.r(i3271[6], i3271[7], 0, i3270, 'referenceCanvas')
  request.r(i3271[8], i3271[9], 0, i3270, 'worldCamera')
  request.r(i3271[10], i3271[11], 0, i3270, 'palettePanel')
  request.r(i3271[12], i3271[13], 0, i3270, 'paletteGrid')
  request.r(i3271[14], i3271[15], 0, i3270, 'characterPlacement')
  request.r(i3271[16], i3271[17], 0, i3270, 'pointerGesture')
  request.r(i3271[18], i3271[19], 0, i3270, 'cameraPan')
  return i3270
}

Deserializers["N99.Playable.N99EndgameView"] = function (request, data, root) {
  var i3276 = root || request.c( 'N99.Playable.N99EndgameView' )
  var i3277 = data
  request.r(i3277[0], i3277[1], 0, i3276, 'root')
  request.r(i3277[2], i3277[3], 0, i3276, 'playNowButton')
  request.r(i3277[4], i3277[5], 0, i3276, 'pulseTarget')
  request.r(i3277[6], i3277[7], 0, i3276, 'group')
  request.r(i3277[8], i3277[9], 0, i3276, 'scaler')
  return i3276
}

Deserializers["N99.Playable.N99Playable"] = function (request, data, root) {
  var i3278 = root || request.c( 'N99.Playable.N99Playable' )
  var i3279 = data
  i3278.EndMode = i3279[0]
  i3278.ClickCount = i3279[1]
  i3278.TimeLimit = i3279[2]
  i3278.ShowEndgame = !!i3279[3]
  i3278.EndgameAutoStore = i3279[4]
  i3278.TutorialEndDelay = i3279[5]
  request.r(i3279[6], i3279[7], 0, i3278, 'BGM')
  request.r(i3279[8], i3279[9], 0, i3278, 'Background')
  request.r(i3279[10], i3279[11], 0, i3278, 'tutorial')
  request.r(i3279[12], i3279[13], 0, i3278, 'palette')
  request.r(i3279[14], i3279[15], 0, i3278, 'placement')
  request.r(i3279[16], i3279[17], 0, i3278, 'drag')
  request.r(i3279[18], i3279[19], 0, i3278, 'gesture')
  request.r(i3279[20], i3279[21], 0, i3278, 'endgame')
  request.r(i3279[22], i3279[23], 0, i3278, 'backgroundRenderer')
  request.r(i3279[24], i3279[25], 0, i3278, 'sfxSource')
  request.r(i3279[26], i3279[27], 0, i3278, 'musicSource')
  request.r(i3279[28], i3279[29], 0, i3278, 'clickSound')
  i3278.clickVolume = i3279[30]
  request.r(i3279[31], i3279[32], 0, i3278, 'impactSound')
  i3278.impactVolume = i3279[33]
  return i3278
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i3280 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i3281 = data
  i3280.ambientIntensity = i3281[0]
  i3280.reflectionIntensity = i3281[1]
  i3280.ambientMode = i3281[2]
  i3280.ambientLight = new pc.Color(i3281[3], i3281[4], i3281[5], i3281[6])
  i3280.ambientSkyColor = new pc.Color(i3281[7], i3281[8], i3281[9], i3281[10])
  i3280.ambientGroundColor = new pc.Color(i3281[11], i3281[12], i3281[13], i3281[14])
  i3280.ambientEquatorColor = new pc.Color(i3281[15], i3281[16], i3281[17], i3281[18])
  i3280.fogColor = new pc.Color(i3281[19], i3281[20], i3281[21], i3281[22])
  i3280.fogEndDistance = i3281[23]
  i3280.fogStartDistance = i3281[24]
  i3280.fogDensity = i3281[25]
  i3280.fog = !!i3281[26]
  request.r(i3281[27], i3281[28], 0, i3280, 'skybox')
  i3280.fogMode = i3281[29]
  var i3283 = i3281[30]
  var i3282 = []
  for(var i = 0; i < i3283.length; i += 1) {
    i3282.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i3283[i + 0]) );
  }
  i3280.lightmaps = i3282
  i3280.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i3281[31], i3280.lightProbes)
  i3280.lightmapsMode = i3281[32]
  i3280.mixedBakeMode = i3281[33]
  i3280.environmentLightingMode = i3281[34]
  i3280.ambientProbe = new pc.SphericalHarmonicsL2(i3281[35])
  request.r(i3281[36], i3281[37], 0, i3280, 'customReflection')
  request.r(i3281[38], i3281[39], 0, i3280, 'defaultReflection')
  i3280.defaultReflectionMode = i3281[40]
  i3280.defaultReflectionResolution = i3281[41]
  i3280.sunLightObjectId = i3281[42]
  i3280.pixelLightCount = i3281[43]
  i3280.defaultReflectionHDR = !!i3281[44]
  i3280.hasLightDataAsset = !!i3281[45]
  i3280.hasManualGenerate = !!i3281[46]
  return i3280
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i3286 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i3287 = data
  request.r(i3287[0], i3287[1], 0, i3286, 'lightmapColor')
  request.r(i3287[2], i3287[3], 0, i3286, 'lightmapDirection')
  request.r(i3287[4], i3287[5], 0, i3286, 'shadowMask')
  return i3286
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i3288 = root || new UnityEngine.LightProbes()
  var i3289 = data
  return i3288
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.PhysicsMaterial2D"] = function (request, data, root) {
  var i3294 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.PhysicsMaterial2D' )
  var i3295 = data
  i3294.name = i3295[0]
  i3294.bounciness = i3295[1]
  i3294.friction = i3295[2]
  return i3294
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i3296 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i3297 = data
  var i3299 = i3297[0]
  var i3298 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i3299.length; i += 1) {
    i3298.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i3299[i + 0]));
  }
  i3296.ShaderCompilationErrors = i3298
  i3296.name = i3297[1]
  i3296.guid = i3297[2]
  var i3301 = i3297[3]
  var i3300 = []
  for(var i = 0; i < i3301.length; i += 1) {
    i3300.push( i3301[i + 0] );
  }
  i3296.shaderDefinedKeywords = i3300
  var i3303 = i3297[4]
  var i3302 = []
  for(var i = 0; i < i3303.length; i += 1) {
    i3302.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i3303[i + 0]) );
  }
  i3296.passes = i3302
  var i3305 = i3297[5]
  var i3304 = []
  for(var i = 0; i < i3305.length; i += 1) {
    i3304.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i3305[i + 0]) );
  }
  i3296.usePasses = i3304
  var i3307 = i3297[6]
  var i3306 = []
  for(var i = 0; i < i3307.length; i += 1) {
    i3306.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i3307[i + 0]) );
  }
  i3296.defaultParameterValues = i3306
  request.r(i3297[7], i3297[8], 0, i3296, 'unityFallbackShader')
  i3296.readDepth = !!i3297[9]
  i3296.hasDepthOnlyPass = !!i3297[10]
  i3296.isCreatedByShaderGraph = !!i3297[11]
  i3296.disableBatching = !!i3297[12]
  i3296.compiled = !!i3297[13]
  return i3296
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i3310 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i3311 = data
  i3310.shaderName = i3311[0]
  i3310.errorMessage = i3311[1]
  return i3310
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i3314 = root || new pc.UnityShaderPass()
  var i3315 = data
  i3314.id = i3315[0]
  i3314.subShaderIndex = i3315[1]
  i3314.name = i3315[2]
  i3314.passType = i3315[3]
  i3314.grabPassTextureName = i3315[4]
  i3314.usePass = !!i3315[5]
  i3314.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3315[6], i3314.zTest)
  i3314.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3315[7], i3314.zWrite)
  i3314.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3315[8], i3314.culling)
  i3314.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i3315[9], i3314.blending)
  i3314.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i3315[10], i3314.alphaBlending)
  i3314.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3315[11], i3314.colorWriteMask)
  i3314.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3315[12], i3314.offsetUnits)
  i3314.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3315[13], i3314.offsetFactor)
  i3314.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3315[14], i3314.stencilRef)
  i3314.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3315[15], i3314.stencilReadMask)
  i3314.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3315[16], i3314.stencilWriteMask)
  i3314.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i3315[17], i3314.stencilOp)
  i3314.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i3315[18], i3314.stencilOpFront)
  i3314.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i3315[19], i3314.stencilOpBack)
  var i3317 = i3315[20]
  var i3316 = []
  for(var i = 0; i < i3317.length; i += 1) {
    i3316.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i3317[i + 0]) );
  }
  i3314.tags = i3316
  var i3319 = i3315[21]
  var i3318 = []
  for(var i = 0; i < i3319.length; i += 1) {
    i3318.push( i3319[i + 0] );
  }
  i3314.passDefinedKeywords = i3318
  var i3321 = i3315[22]
  var i3320 = []
  for(var i = 0; i < i3321.length; i += 1) {
    i3320.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i3321[i + 0]) );
  }
  i3314.passDefinedKeywordGroups = i3320
  var i3323 = i3315[23]
  var i3322 = []
  for(var i = 0; i < i3323.length; i += 1) {
    i3322.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i3323[i + 0]) );
  }
  i3314.variants = i3322
  var i3325 = i3315[24]
  var i3324 = []
  for(var i = 0; i < i3325.length; i += 1) {
    i3324.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i3325[i + 0]) );
  }
  i3314.excludedVariants = i3324
  i3314.hasDepthReader = !!i3315[25]
  return i3314
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i3326 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i3327 = data
  i3326.val = i3327[0]
  i3326.name = i3327[1]
  return i3326
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i3328 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i3329 = data
  i3328.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3329[0], i3328.src)
  i3328.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3329[1], i3328.dst)
  i3328.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3329[2], i3328.op)
  return i3328
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i3330 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i3331 = data
  i3330.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3331[0], i3330.pass)
  i3330.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3331[1], i3330.fail)
  i3330.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3331[2], i3330.zFail)
  i3330.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3331[3], i3330.comp)
  return i3330
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i3334 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i3335 = data
  i3334.name = i3335[0]
  i3334.value = i3335[1]
  return i3334
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i3338 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i3339 = data
  var i3341 = i3339[0]
  var i3340 = []
  for(var i = 0; i < i3341.length; i += 1) {
    i3340.push( i3341[i + 0] );
  }
  i3338.keywords = i3340
  i3338.hasDiscard = !!i3339[1]
  return i3338
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i3344 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i3345 = data
  i3344.passId = i3345[0]
  i3344.subShaderIndex = i3345[1]
  var i3347 = i3345[2]
  var i3346 = []
  for(var i = 0; i < i3347.length; i += 1) {
    i3346.push( i3347[i + 0] );
  }
  i3344.keywords = i3346
  i3344.vertexProgram = i3345[3]
  i3344.fragmentProgram = i3345[4]
  i3344.exportedForWebGl2 = !!i3345[5]
  i3344.readDepth = !!i3345[6]
  return i3344
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i3350 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i3351 = data
  request.r(i3351[0], i3351[1], 0, i3350, 'shader')
  i3350.pass = i3351[2]
  return i3350
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i3354 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i3355 = data
  i3354.name = i3355[0]
  i3354.type = i3355[1]
  i3354.value = new pc.Vec4( i3355[2], i3355[3], i3355[4], i3355[5] )
  i3354.textureValue = i3355[6]
  i3354.shaderPropertyFlag = i3355[7]
  return i3354
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i3356 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i3357 = data
  i3356.name = i3357[0]
  request.r(i3357[1], i3357[2], 0, i3356, 'texture')
  i3356.aabb = i3357[3]
  i3356.vertices = i3357[4]
  i3356.triangles = i3357[5]
  i3356.textureRect = UnityEngine.Rect.MinMaxRect(i3357[6], i3357[7], i3357[8], i3357[9])
  i3356.packedRect = UnityEngine.Rect.MinMaxRect(i3357[10], i3357[11], i3357[12], i3357[13])
  i3356.border = new pc.Vec4( i3357[14], i3357[15], i3357[16], i3357[17] )
  i3356.transparency = i3357[18]
  i3356.bounds = i3357[19]
  i3356.pixelsPerUnit = i3357[20]
  i3356.textureWidth = i3357[21]
  i3356.textureHeight = i3357[22]
  i3356.nativeSize = new pc.Vec2( i3357[23], i3357[24] )
  i3356.pivot = new pc.Vec2( i3357[25], i3357[26] )
  i3356.textureRectOffset = new pc.Vec2( i3357[27], i3357[28] )
  return i3356
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i3358 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i3359 = data
  i3358.name = i3359[0]
  return i3358
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i3360 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i3361 = data
  i3360.name = i3361[0]
  i3360.wrapMode = i3361[1]
  i3360.isLooping = !!i3361[2]
  i3360.length = i3361[3]
  var i3363 = i3361[4]
  var i3362 = []
  for(var i = 0; i < i3363.length; i += 1) {
    i3362.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i3363[i + 0]) );
  }
  i3360.curves = i3362
  var i3365 = i3361[5]
  var i3364 = []
  for(var i = 0; i < i3365.length; i += 1) {
    i3364.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i3365[i + 0]) );
  }
  i3360.events = i3364
  i3360.halfPrecision = !!i3361[6]
  i3360._frameRate = i3361[7]
  i3360.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i3361[8], i3360.localBounds)
  i3360.hasMuscleCurves = !!i3361[9]
  var i3367 = i3361[10]
  var i3366 = []
  for(var i = 0; i < i3367.length; i += 1) {
    i3366.push( i3367[i + 0] );
  }
  i3360.clipMuscleConstant = i3366
  i3360.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i3361[11], i3360.clipBindingConstant)
  return i3360
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i3370 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i3371 = data
  i3370.path = i3371[0]
  i3370.hash = i3371[1]
  i3370.componentType = i3371[2]
  i3370.property = i3371[3]
  i3370.keys = i3371[4]
  var i3373 = i3371[5]
  var i3372 = []
  for(var i = 0; i < i3373.length; i += 1) {
    i3372.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i3373[i + 0]) );
  }
  i3370.objectReferenceKeys = i3372
  return i3370
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i3376 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i3377 = data
  i3376.time = i3377[0]
  request.r(i3377[1], i3377[2], 0, i3376, 'value')
  return i3376
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i3380 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i3381 = data
  i3380.functionName = i3381[0]
  i3380.floatParameter = i3381[1]
  i3380.intParameter = i3381[2]
  i3380.stringParameter = i3381[3]
  request.r(i3381[4], i3381[5], 0, i3380, 'objectReferenceParameter')
  i3380.time = i3381[6]
  return i3380
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i3382 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i3383 = data
  i3382.center = new pc.Vec3( i3383[0], i3383[1], i3383[2] )
  i3382.extends = new pc.Vec3( i3383[3], i3383[4], i3383[5] )
  return i3382
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i3386 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i3387 = data
  var i3389 = i3387[0]
  var i3388 = []
  for(var i = 0; i < i3389.length; i += 1) {
    i3388.push( i3389[i + 0] );
  }
  i3386.genericBindings = i3388
  var i3391 = i3387[1]
  var i3390 = []
  for(var i = 0; i < i3391.length; i += 1) {
    i3390.push( i3391[i + 0] );
  }
  i3386.pptrCurveMapping = i3390
  return i3386
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i3392 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i3393 = data
  i3392.name = i3393[0]
  i3392.ascent = i3393[1]
  i3392.originalLineHeight = i3393[2]
  i3392.fontSize = i3393[3]
  var i3395 = i3393[4]
  var i3394 = []
  for(var i = 0; i < i3395.length; i += 1) {
    i3394.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i3395[i + 0]) );
  }
  i3392.characterInfo = i3394
  request.r(i3393[5], i3393[6], 0, i3392, 'texture')
  i3392.originalFontSize = i3393[7]
  return i3392
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i3398 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i3399 = data
  i3398.index = i3399[0]
  i3398.advance = i3399[1]
  i3398.bearing = i3399[2]
  i3398.glyphWidth = i3399[3]
  i3398.glyphHeight = i3399[4]
  i3398.minX = i3399[5]
  i3398.maxX = i3399[6]
  i3398.minY = i3399[7]
  i3398.maxY = i3399[8]
  i3398.uvBottomLeftX = i3399[9]
  i3398.uvBottomLeftY = i3399[10]
  i3398.uvBottomRightX = i3399[11]
  i3398.uvBottomRightY = i3399[12]
  i3398.uvTopLeftX = i3399[13]
  i3398.uvTopLeftY = i3399[14]
  i3398.uvTopRightX = i3399[15]
  i3398.uvTopRightY = i3399[16]
  return i3398
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i3400 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i3401 = data
  i3400.name = i3401[0]
  var i3403 = i3401[1]
  var i3402 = []
  for(var i = 0; i < i3403.length; i += 1) {
    i3402.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i3403[i + 0]) );
  }
  i3400.layers = i3402
  var i3405 = i3401[2]
  var i3404 = []
  for(var i = 0; i < i3405.length; i += 1) {
    i3404.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i3405[i + 0]) );
  }
  i3400.parameters = i3404
  i3400.animationClips = i3401[3]
  i3400.avatarUnsupported = i3401[4]
  return i3400
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i3408 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i3409 = data
  i3408.name = i3409[0]
  i3408.defaultWeight = i3409[1]
  i3408.blendingMode = i3409[2]
  i3408.avatarMask = i3409[3]
  i3408.syncedLayerIndex = i3409[4]
  i3408.syncedLayerAffectsTiming = !!i3409[5]
  i3408.syncedLayers = i3409[6]
  i3408.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i3409[7], i3408.stateMachine)
  return i3408
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i3410 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i3411 = data
  i3410.id = i3411[0]
  i3410.name = i3411[1]
  i3410.path = i3411[2]
  var i3413 = i3411[3]
  var i3412 = []
  for(var i = 0; i < i3413.length; i += 1) {
    i3412.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i3413[i + 0]) );
  }
  i3410.states = i3412
  var i3415 = i3411[4]
  var i3414 = []
  for(var i = 0; i < i3415.length; i += 1) {
    i3414.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i3415[i + 0]) );
  }
  i3410.machines = i3414
  var i3417 = i3411[5]
  var i3416 = []
  for(var i = 0; i < i3417.length; i += 1) {
    i3416.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i3417[i + 0]) );
  }
  i3410.entryStateTransitions = i3416
  var i3419 = i3411[6]
  var i3418 = []
  for(var i = 0; i < i3419.length; i += 1) {
    i3418.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i3419[i + 0]) );
  }
  i3410.exitStateTransitions = i3418
  var i3421 = i3411[7]
  var i3420 = []
  for(var i = 0; i < i3421.length; i += 1) {
    i3420.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i3421[i + 0]) );
  }
  i3410.anyStateTransitions = i3420
  i3410.defaultStateId = i3411[8]
  return i3410
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i3424 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i3425 = data
  i3424.id = i3425[0]
  i3424.name = i3425[1]
  i3424.cycleOffset = i3425[2]
  i3424.cycleOffsetParameter = i3425[3]
  i3424.cycleOffsetParameterActive = !!i3425[4]
  i3424.mirror = !!i3425[5]
  i3424.mirrorParameter = i3425[6]
  i3424.mirrorParameterActive = !!i3425[7]
  i3424.motionId = i3425[8]
  i3424.nameHash = i3425[9]
  i3424.fullPathHash = i3425[10]
  i3424.speed = i3425[11]
  i3424.speedParameter = i3425[12]
  i3424.speedParameterActive = !!i3425[13]
  i3424.tag = i3425[14]
  i3424.tagHash = i3425[15]
  i3424.writeDefaultValues = !!i3425[16]
  var i3427 = i3425[17]
  var i3426 = []
  for(var i = 0; i < i3427.length; i += 2) {
  request.r(i3427[i + 0], i3427[i + 1], 2, i3426, '')
  }
  i3424.behaviours = i3426
  var i3429 = i3425[18]
  var i3428 = []
  for(var i = 0; i < i3429.length; i += 1) {
    i3428.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i3429[i + 0]) );
  }
  i3424.transitions = i3428
  return i3424
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i3434 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i3435 = data
  i3434.fullPath = i3435[0]
  i3434.canTransitionToSelf = !!i3435[1]
  i3434.duration = i3435[2]
  i3434.exitTime = i3435[3]
  i3434.hasExitTime = !!i3435[4]
  i3434.hasFixedDuration = !!i3435[5]
  i3434.interruptionSource = i3435[6]
  i3434.offset = i3435[7]
  i3434.orderedInterruption = !!i3435[8]
  i3434.destinationStateId = i3435[9]
  i3434.isExit = !!i3435[10]
  i3434.mute = !!i3435[11]
  i3434.solo = !!i3435[12]
  var i3437 = i3435[13]
  var i3436 = []
  for(var i = 0; i < i3437.length; i += 1) {
    i3436.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i3437[i + 0]) );
  }
  i3434.conditions = i3436
  return i3434
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i3440 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i3441 = data
  i3440.mode = i3441[0]
  i3440.parameter = i3441[1]
  i3440.threshold = i3441[2]
  return i3440
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i3446 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i3447 = data
  i3446.destinationStateId = i3447[0]
  i3446.isExit = !!i3447[1]
  i3446.mute = !!i3447[2]
  i3446.solo = !!i3447[3]
  var i3449 = i3447[4]
  var i3448 = []
  for(var i = 0; i < i3449.length; i += 1) {
    i3448.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i3449[i + 0]) );
  }
  i3446.conditions = i3448
  return i3446
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i3452 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i3453 = data
  i3452.defaultBool = !!i3453[0]
  i3452.defaultFloat = i3453[1]
  i3452.defaultInt = i3453[2]
  i3452.name = i3453[3]
  i3452.nameHash = i3453[4]
  i3452.type = i3453[5]
  return i3452
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i3454 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i3455 = data
  i3454.name = i3455[0]
  i3454.bytes64 = i3455[1]
  i3454.data = i3455[2]
  return i3454
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i3456 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i3457 = data
  i3456.normalStyle = i3457[0]
  i3456.normalSpacingOffset = i3457[1]
  i3456.boldStyle = i3457[2]
  i3456.boldSpacing = i3457[3]
  i3456.italicStyle = i3457[4]
  i3456.tabSize = i3457[5]
  request.r(i3457[6], i3457[7], 0, i3456, 'atlas')
  i3456.m_SourceFontFileGUID = i3457[8]
  i3456.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i3457[9], i3456.m_CreationSettings)
  request.r(i3457[10], i3457[11], 0, i3456, 'm_SourceFontFile')
  i3456.m_SourceFontFilePath = i3457[12]
  i3456.m_AtlasPopulationMode = i3457[13]
  i3456.InternalDynamicOS = !!i3457[14]
  var i3459 = i3457[15]
  var i3458 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i3459.length; i += 1) {
    i3458.add(request.d('UnityEngine.TextCore.Glyph', i3459[i + 0]));
  }
  i3456.m_GlyphTable = i3458
  var i3461 = i3457[16]
  var i3460 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i3461.length; i += 1) {
    i3460.add(request.d('TMPro.TMP_Character', i3461[i + 0]));
  }
  i3456.m_CharacterTable = i3460
  var i3463 = i3457[17]
  var i3462 = []
  for(var i = 0; i < i3463.length; i += 2) {
  request.r(i3463[i + 0], i3463[i + 1], 2, i3462, '')
  }
  i3456.m_AtlasTextures = i3462
  i3456.m_AtlasTextureIndex = i3457[18]
  i3456.m_IsMultiAtlasTexturesEnabled = !!i3457[19]
  i3456.m_GetFontFeatures = !!i3457[20]
  i3456.m_ClearDynamicDataOnBuild = !!i3457[21]
  i3456.m_AtlasWidth = i3457[22]
  i3456.m_AtlasHeight = i3457[23]
  i3456.m_AtlasPadding = i3457[24]
  i3456.m_AtlasRenderMode = i3457[25]
  var i3465 = i3457[26]
  var i3464 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i3465.length; i += 1) {
    i3464.add(request.d('UnityEngine.TextCore.GlyphRect', i3465[i + 0]));
  }
  i3456.m_UsedGlyphRects = i3464
  var i3467 = i3457[27]
  var i3466 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i3467.length; i += 1) {
    i3466.add(request.d('UnityEngine.TextCore.GlyphRect', i3467[i + 0]));
  }
  i3456.m_FreeGlyphRects = i3466
  i3456.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i3457[28], i3456.m_FontFeatureTable)
  i3456.m_ShouldReimportFontFeatures = !!i3457[29]
  var i3469 = i3457[30]
  var i3468 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i3469.length; i += 2) {
  request.r(i3469[i + 0], i3469[i + 1], 1, i3468, '')
  }
  i3456.m_FallbackFontAssetTable = i3468
  var i3471 = i3457[31]
  var i3470 = []
  for(var i = 0; i < i3471.length; i += 1) {
    i3470.push( request.d('TMPro.TMP_FontWeightPair', i3471[i + 0]) );
  }
  i3456.m_FontWeightTable = i3470
  var i3473 = i3457[32]
  var i3472 = []
  for(var i = 0; i < i3473.length; i += 1) {
    i3472.push( request.d('TMPro.TMP_FontWeightPair', i3473[i + 0]) );
  }
  i3456.fontWeights = i3472
  i3456.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i3457[33], i3456.m_fontInfo)
  var i3475 = i3457[34]
  var i3474 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i3475.length; i += 1) {
    i3474.add(request.d('TMPro.TMP_Glyph', i3475[i + 0]));
  }
  i3456.m_glyphInfoList = i3474
  i3456.m_KerningTable = request.d('TMPro.KerningTable', i3457[35], i3456.m_KerningTable)
  var i3477 = i3457[36]
  var i3476 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i3477.length; i += 2) {
  request.r(i3477[i + 0], i3477[i + 1], 1, i3476, '')
  }
  i3456.fallbackFontAssets = i3476
  i3456.m_Version = i3457[37]
  i3456.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i3457[38], i3456.m_FaceInfo)
  request.r(i3457[39], i3457[40], 0, i3456, 'm_Material')
  return i3456
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i3478 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i3479 = data
  i3478.sourceFontFileName = i3479[0]
  i3478.sourceFontFileGUID = i3479[1]
  i3478.faceIndex = i3479[2]
  i3478.pointSizeSamplingMode = i3479[3]
  i3478.pointSize = i3479[4]
  i3478.padding = i3479[5]
  i3478.paddingMode = i3479[6]
  i3478.packingMode = i3479[7]
  i3478.atlasWidth = i3479[8]
  i3478.atlasHeight = i3479[9]
  i3478.characterSetSelectionMode = i3479[10]
  i3478.characterSequence = i3479[11]
  i3478.referencedFontAssetGUID = i3479[12]
  i3478.referencedTextAssetGUID = i3479[13]
  i3478.fontStyle = i3479[14]
  i3478.fontStyleModifier = i3479[15]
  i3478.renderMode = i3479[16]
  i3478.includeFontFeatures = !!i3479[17]
  return i3478
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i3482 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i3483 = data
  i3482.m_Index = i3483[0]
  i3482.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i3483[1], i3482.m_Metrics)
  i3482.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i3483[2], i3482.m_GlyphRect)
  i3482.m_Scale = i3483[3]
  i3482.m_AtlasIndex = i3483[4]
  i3482.m_ClassDefinitionType = i3483[5]
  return i3482
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i3484 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i3485 = data
  i3484.m_Width = i3485[0]
  i3484.m_Height = i3485[1]
  i3484.m_HorizontalBearingX = i3485[2]
  i3484.m_HorizontalBearingY = i3485[3]
  i3484.m_HorizontalAdvance = i3485[4]
  return i3484
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i3486 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i3487 = data
  i3486.m_X = i3487[0]
  i3486.m_Y = i3487[1]
  i3486.m_Width = i3487[2]
  i3486.m_Height = i3487[3]
  return i3486
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i3490 = root || request.c( 'TMPro.TMP_Character' )
  var i3491 = data
  i3490.m_ElementType = i3491[0]
  i3490.m_Unicode = i3491[1]
  i3490.m_GlyphIndex = i3491[2]
  i3490.m_Scale = i3491[3]
  return i3490
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i3496 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i3497 = data
  var i3499 = i3497[0]
  var i3498 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i3499.length; i += 1) {
    i3498.add(request.d('TMPro.MultipleSubstitutionRecord', i3499[i + 0]));
  }
  i3496.m_MultipleSubstitutionRecords = i3498
  var i3501 = i3497[1]
  var i3500 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i3501.length; i += 1) {
    i3500.add(request.d('TMPro.LigatureSubstitutionRecord', i3501[i + 0]));
  }
  i3496.m_LigatureSubstitutionRecords = i3500
  var i3503 = i3497[2]
  var i3502 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i3503.length; i += 1) {
    i3502.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i3503[i + 0]));
  }
  i3496.m_GlyphPairAdjustmentRecords = i3502
  var i3505 = i3497[3]
  var i3504 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i3505.length; i += 1) {
    i3504.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i3505[i + 0]));
  }
  i3496.m_MarkToBaseAdjustmentRecords = i3504
  var i3507 = i3497[4]
  var i3506 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i3507.length; i += 1) {
    i3506.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i3507[i + 0]));
  }
  i3496.m_MarkToMarkAdjustmentRecords = i3506
  return i3496
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i3510 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i3511 = data
  i3510.m_TargetGlyphID = i3511[0]
  i3510.m_SubstituteGlyphIDs = i3511[1]
  return i3510
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i3514 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i3515 = data
  i3514.m_ComponentGlyphIDs = i3515[0]
  i3514.m_LigatureGlyphID = i3515[1]
  return i3514
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i3518 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i3519 = data
  i3518.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i3519[0], i3518.m_FirstAdjustmentRecord)
  i3518.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i3519[1], i3518.m_SecondAdjustmentRecord)
  i3518.m_FeatureLookupFlags = i3519[2]
  return i3518
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i3522 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i3523 = data
  i3522.m_BaseGlyphID = i3523[0]
  i3522.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i3523[1], i3522.m_BaseGlyphAnchorPoint)
  i3522.m_MarkGlyphID = i3523[2]
  i3522.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i3523[3], i3522.m_MarkPositionAdjustment)
  return i3522
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i3526 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i3527 = data
  i3526.m_BaseMarkGlyphID = i3527[0]
  i3526.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i3527[1], i3526.m_BaseMarkGlyphAnchorPoint)
  i3526.m_CombiningMarkGlyphID = i3527[2]
  i3526.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i3527[3], i3526.m_CombiningMarkPositionAdjustment)
  return i3526
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i3532 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i3533 = data
  request.r(i3533[0], i3533[1], 0, i3532, 'regularTypeface')
  request.r(i3533[2], i3533[3], 0, i3532, 'italicTypeface')
  return i3532
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i3534 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i3535 = data
  i3534.Name = i3535[0]
  i3534.PointSize = i3535[1]
  i3534.Scale = i3535[2]
  i3534.CharacterCount = i3535[3]
  i3534.LineHeight = i3535[4]
  i3534.Baseline = i3535[5]
  i3534.Ascender = i3535[6]
  i3534.CapHeight = i3535[7]
  i3534.Descender = i3535[8]
  i3534.CenterLine = i3535[9]
  i3534.SuperscriptOffset = i3535[10]
  i3534.SubscriptOffset = i3535[11]
  i3534.SubSize = i3535[12]
  i3534.Underline = i3535[13]
  i3534.UnderlineThickness = i3535[14]
  i3534.strikethrough = i3535[15]
  i3534.strikethroughThickness = i3535[16]
  i3534.TabWidth = i3535[17]
  i3534.Padding = i3535[18]
  i3534.AtlasWidth = i3535[19]
  i3534.AtlasHeight = i3535[20]
  return i3534
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i3538 = root || request.c( 'TMPro.TMP_Glyph' )
  var i3539 = data
  i3538.id = i3539[0]
  i3538.x = i3539[1]
  i3538.y = i3539[2]
  i3538.width = i3539[3]
  i3538.height = i3539[4]
  i3538.xOffset = i3539[5]
  i3538.yOffset = i3539[6]
  i3538.xAdvance = i3539[7]
  i3538.scale = i3539[8]
  return i3538
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i3540 = root || request.c( 'TMPro.KerningTable' )
  var i3541 = data
  var i3543 = i3541[0]
  var i3542 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i3543.length; i += 1) {
    i3542.add(request.d('TMPro.KerningPair', i3543[i + 0]));
  }
  i3540.kerningPairs = i3542
  return i3540
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i3546 = root || request.c( 'TMPro.KerningPair' )
  var i3547 = data
  i3546.xOffset = i3547[0]
  i3546.m_FirstGlyph = i3547[1]
  i3546.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i3547[2], i3546.m_FirstGlyphAdjustments)
  i3546.m_SecondGlyph = i3547[3]
  i3546.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i3547[4], i3546.m_SecondGlyphAdjustments)
  i3546.m_IgnoreSpacingAdjustments = !!i3547[5]
  return i3546
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i3548 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i3549 = data
  i3548.m_FaceIndex = i3549[0]
  i3548.m_FamilyName = i3549[1]
  i3548.m_StyleName = i3549[2]
  i3548.m_PointSize = i3549[3]
  i3548.m_Scale = i3549[4]
  i3548.m_UnitsPerEM = i3549[5]
  i3548.m_LineHeight = i3549[6]
  i3548.m_AscentLine = i3549[7]
  i3548.m_CapLine = i3549[8]
  i3548.m_MeanLine = i3549[9]
  i3548.m_Baseline = i3549[10]
  i3548.m_DescentLine = i3549[11]
  i3548.m_SuperscriptOffset = i3549[12]
  i3548.m_SuperscriptSize = i3549[13]
  i3548.m_SubscriptOffset = i3549[14]
  i3548.m_SubscriptSize = i3549[15]
  i3548.m_UnderlineOffset = i3549[16]
  i3548.m_UnderlineThickness = i3549[17]
  i3548.m_StrikethroughOffset = i3549[18]
  i3548.m_StrikethroughThickness = i3549[19]
  i3548.m_TabWidth = i3549[20]
  return i3548
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i3550 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i3551 = data
  i3550.m_GlyphIndex = i3551[0]
  i3550.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i3551[1], i3550.m_GlyphValueRecord)
  return i3550
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i3552 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i3553 = data
  i3552.m_XPlacement = i3553[0]
  i3552.m_YPlacement = i3553[1]
  i3552.m_XAdvance = i3553[2]
  i3552.m_YAdvance = i3553[3]
  return i3552
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i3554 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i3555 = data
  i3554.m_XCoordinate = i3555[0]
  i3554.m_YCoordinate = i3555[1]
  return i3554
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i3556 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i3557 = data
  i3556.m_XPositionAdjustment = i3557[0]
  i3556.m_YPositionAdjustment = i3557[1]
  return i3556
}

Deserializers["Sandbox.Ragdoll.RagdollConfig"] = function (request, data, root) {
  var i3558 = root || request.c( 'Sandbox.Ragdoll.RagdollConfig' )
  var i3559 = data
  i3558.MaxBalanceGain = i3559[0]
  i3558.BalanceGainRamp = i3559[1]
  i3558.SleepTiltTolerance = i3559[2]
  i3558.SpawnLimbTorque = i3559[3]
  i3558.GravityScale = i3559[4]
  i3558.NeckAngleMin = i3559[5]
  i3558.NeckAngleMax = i3559[6]
  i3558.LegAngleLimit = i3559[7]
  return i3558
}

Deserializers["Sandbox.Character.CharacterImpactConfig"] = function (request, data, root) {
  var i3560 = root || request.c( 'Sandbox.Character.CharacterImpactConfig' )
  var i3561 = data
  i3560.MinTorsoImpulse = i3561[0]
  i3560.CooldownSeconds = i3561[1]
  return i3560
}

Deserializers["Sandbox.Character.CharacterRoster"] = function (request, data, root) {
  var i3562 = root || request.c( 'Sandbox.Character.CharacterRoster' )
  var i3563 = data
  var i3565 = i3563[0]
  var i3564 = new (System.Collections.Generic.List$1(Bridge.ns('Sandbox.Character.CharacterRoster+Entry')))
  for(var i = 0; i < i3565.length; i += 1) {
    i3564.add(request.d('Sandbox.Character.CharacterRoster+Entry', i3565[i + 0]));
  }
  i3562.Entries = i3564
  return i3562
}

Deserializers["Sandbox.Character.CharacterRoster+Entry"] = function (request, data, root) {
  var i3568 = root || request.c( 'Sandbox.Character.CharacterRoster+Entry' )
  var i3569 = data
  i3568.VariantId = i3569[0]
  request.r(i3569[1], i3569[2], 0, i3568, 'HumanPrefab')
  request.r(i3569[3], i3569[4], 0, i3568, 'ZombiePrefab')
  return i3568
}

Deserializers["_Project.Scripts.Tutorial.Config.TutorialConfig"] = function (request, data, root) {
  var i3570 = root || request.c( '_Project.Scripts.Tutorial.Config.TutorialConfig' )
  var i3571 = data
  i3570.tutorialId = i3571[0]
  i3570.savePolicy = i3571[1]
  request.r(i3571[2], i3571[3], 0, i3570, 'panelPrefab')
  i3570.canvasSortingOrder = i3571[4]
  i3570.shouldBlockInput = !!i3571[5]
  i3570.blockerColor = new pc.Color(i3571[6], i3571[7], i3571[8], i3571[9])
  request.r(i3571[10], i3571[11], 0, i3570, 'holeCircleSprite')
  i3570.dimColor = new pc.Color(i3571[12], i3571[13], i3571[14], i3571[15])
  var i3573 = i3571[16]
  var i3572 = new (System.Collections.Generic.List$1(Bridge.ns('_Project.Scripts.Tutorial.Config.TutorialStepConfig')))
  for(var i = 0; i < i3573.length; i += 1) {
    i3572.add(request.d('_Project.Scripts.Tutorial.Config.TutorialStepConfig', i3573[i + 0]));
  }
  i3570.steps = i3572
  return i3570
}

Deserializers["_Project.Scripts.Tutorial.Config.TutorialStepConfig"] = function (request, data, root) {
  var i3576 = root || request.c( '_Project.Scripts.Tutorial.Config.TutorialStepConfig' )
  var i3577 = data
  i3576.instructionText = i3577[0]
  i3576.handGesture = i3577[1]
  i3576.handDragOffset = new pc.Vec2( i3577[2], i3577[3] )
  i3576.holePadding = new pc.Vec2( i3577[4], i3577[5] )
  i3576.holeWorldSize = new pc.Vec2( i3577[6], i3577[7] )
  i3576.worldPoint = new pc.Vec2( i3577[8], i3577[9] )
  i3576.shouldDimBackground = !!i3577[10]
  i3576.isHoleCircular = !!i3577[11]
  i3576.analyticsId = i3577[12]
  return i3576
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i3578 = root || request.c( 'TMPro.TMP_Settings' )
  var i3579 = data
  i3578.assetVersion = i3579[0]
  i3578.m_TextWrappingMode = i3579[1]
  i3578.m_enableKerning = !!i3579[2]
  var i3581 = i3579[3]
  var i3580 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i3581.length; i += 1) {
    i3580.add(i3581[i + 0]);
  }
  i3578.m_ActiveFontFeatures = i3580
  i3578.m_enableExtraPadding = !!i3579[4]
  i3578.m_enableTintAllSprites = !!i3579[5]
  i3578.m_enableParseEscapeCharacters = !!i3579[6]
  i3578.m_EnableRaycastTarget = !!i3579[7]
  i3578.m_GetFontFeaturesAtRuntime = !!i3579[8]
  i3578.m_missingGlyphCharacter = i3579[9]
  i3578.m_ClearDynamicDataOnBuild = !!i3579[10]
  i3578.m_warningsDisabled = !!i3579[11]
  request.r(i3579[12], i3579[13], 0, i3578, 'm_defaultFontAsset')
  i3578.m_defaultFontAssetPath = i3579[14]
  i3578.m_defaultFontSize = i3579[15]
  i3578.m_defaultAutoSizeMinRatio = i3579[16]
  i3578.m_defaultAutoSizeMaxRatio = i3579[17]
  i3578.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i3579[18], i3579[19] )
  i3578.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i3579[20], i3579[21] )
  i3578.m_autoSizeTextContainer = !!i3579[22]
  i3578.m_IsTextObjectScaleStatic = !!i3579[23]
  var i3583 = i3579[24]
  var i3582 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i3583.length; i += 2) {
  request.r(i3583[i + 0], i3583[i + 1], 1, i3582, '')
  }
  i3578.m_fallbackFontAssets = i3582
  i3578.m_matchMaterialPreset = !!i3579[25]
  i3578.m_HideSubTextObjects = !!i3579[26]
  request.r(i3579[27], i3579[28], 0, i3578, 'm_defaultSpriteAsset')
  i3578.m_defaultSpriteAssetPath = i3579[29]
  i3578.m_enableEmojiSupport = !!i3579[30]
  i3578.m_MissingCharacterSpriteUnicode = i3579[31]
  var i3585 = i3579[32]
  var i3584 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i3585.length; i += 2) {
  request.r(i3585[i + 0], i3585[i + 1], 1, i3584, '')
  }
  i3578.m_EmojiFallbackTextAssets = i3584
  i3578.m_defaultColorGradientPresetsPath = i3579[33]
  request.r(i3579[34], i3579[35], 0, i3578, 'm_defaultStyleSheet')
  i3578.m_StyleSheetsResourcePath = i3579[36]
  request.r(i3579[37], i3579[38], 0, i3578, 'm_leadingCharacters')
  request.r(i3579[39], i3579[40], 0, i3578, 'm_followingCharacters')
  i3578.m_UseModernHangulLineBreakingRules = !!i3579[41]
  return i3578
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i3588 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i3589 = data
  request.r(i3589[0], i3589[1], 0, i3588, 'spriteSheet')
  var i3591 = i3589[2]
  var i3590 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i3591.length; i += 1) {
    i3590.add(request.d('TMPro.TMP_Sprite', i3591[i + 0]));
  }
  i3588.spriteInfoList = i3590
  var i3593 = i3589[3]
  var i3592 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i3593.length; i += 2) {
  request.r(i3593[i + 0], i3593[i + 1], 1, i3592, '')
  }
  i3588.fallbackSpriteAssets = i3592
  var i3595 = i3589[4]
  var i3594 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i3595.length; i += 1) {
    i3594.add(request.d('TMPro.TMP_SpriteCharacter', i3595[i + 0]));
  }
  i3588.m_SpriteCharacterTable = i3594
  var i3597 = i3589[5]
  var i3596 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i3597.length; i += 1) {
    i3596.add(request.d('TMPro.TMP_SpriteGlyph', i3597[i + 0]));
  }
  i3588.m_GlyphTable = i3596
  i3588.m_Version = i3589[6]
  i3588.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i3589[7], i3588.m_FaceInfo)
  request.r(i3589[8], i3589[9], 0, i3588, 'm_Material')
  return i3588
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i3600 = root || request.c( 'TMPro.TMP_Sprite' )
  var i3601 = data
  i3600.name = i3601[0]
  i3600.hashCode = i3601[1]
  i3600.unicode = i3601[2]
  i3600.pivot = new pc.Vec2( i3601[3], i3601[4] )
  request.r(i3601[5], i3601[6], 0, i3600, 'sprite')
  i3600.id = i3601[7]
  i3600.x = i3601[8]
  i3600.y = i3601[9]
  i3600.width = i3601[10]
  i3600.height = i3601[11]
  i3600.xOffset = i3601[12]
  i3600.yOffset = i3601[13]
  i3600.xAdvance = i3601[14]
  i3600.scale = i3601[15]
  return i3600
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i3606 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i3607 = data
  i3606.m_Name = i3607[0]
  i3606.m_ElementType = i3607[1]
  i3606.m_Unicode = i3607[2]
  i3606.m_GlyphIndex = i3607[3]
  i3606.m_Scale = i3607[4]
  return i3606
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i3610 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i3611 = data
  request.r(i3611[0], i3611[1], 0, i3610, 'sprite')
  i3610.m_Index = i3611[2]
  i3610.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i3611[3], i3610.m_Metrics)
  i3610.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i3611[4], i3610.m_GlyphRect)
  i3610.m_Scale = i3611[5]
  i3610.m_AtlasIndex = i3611[6]
  i3610.m_ClassDefinitionType = i3611[7]
  return i3610
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i3612 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i3613 = data
  var i3615 = i3613[0]
  var i3614 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i3615.length; i += 1) {
    i3614.add(request.d('TMPro.TMP_Style', i3615[i + 0]));
  }
  i3612.m_StyleList = i3614
  return i3612
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i3618 = root || request.c( 'TMPro.TMP_Style' )
  var i3619 = data
  i3618.m_Name = i3619[0]
  i3618.m_HashCode = i3619[1]
  i3618.m_OpeningDefinition = i3619[2]
  i3618.m_ClosingDefinition = i3619[3]
  i3618.m_OpeningTagArray = i3619[4]
  i3618.m_ClosingTagArray = i3619[5]
  return i3618
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i3620 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i3621 = data
  var i3623 = i3621[0]
  var i3622 = []
  for(var i = 0; i < i3623.length; i += 1) {
    i3622.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i3623[i + 0]) );
  }
  i3620.files = i3622
  i3620.componentToPrefabIds = i3621[1]
  return i3620
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i3626 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i3627 = data
  i3626.path = i3627[0]
  request.r(i3627[1], i3627[2], 0, i3626, 'unityObject')
  return i3626
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i3628 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i3629 = data
  var i3631 = i3629[0]
  var i3630 = []
  for(var i = 0; i < i3631.length; i += 1) {
    i3630.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i3631[i + 0]) );
  }
  i3628.scriptsExecutionOrder = i3630
  var i3633 = i3629[1]
  var i3632 = []
  for(var i = 0; i < i3633.length; i += 1) {
    i3632.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i3633[i + 0]) );
  }
  i3628.sortingLayers = i3632
  var i3635 = i3629[2]
  var i3634 = []
  for(var i = 0; i < i3635.length; i += 1) {
    i3634.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i3635[i + 0]) );
  }
  i3628.cullingLayers = i3634
  i3628.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i3629[3], i3628.timeSettings)
  i3628.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i3629[4], i3628.physicsSettings)
  i3628.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i3629[5], i3628.physics2DSettings)
  i3628.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i3629[6], i3628.qualitySettings)
  i3628.enableRealtimeShadows = !!i3629[7]
  i3628.enableAutoInstancing = !!i3629[8]
  i3628.enableStaticBatching = !!i3629[9]
  i3628.enableDynamicBatching = !!i3629[10]
  i3628.usePreservativeDynamicBatching = !!i3629[11]
  i3628.lightmapEncodingQuality = i3629[12]
  i3628.desiredColorSpace = i3629[13]
  var i3637 = i3629[14]
  var i3636 = []
  for(var i = 0; i < i3637.length; i += 1) {
    i3636.push( i3637[i + 0] );
  }
  i3628.allTags = i3636
  return i3628
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i3640 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i3641 = data
  i3640.name = i3641[0]
  i3640.value = i3641[1]
  return i3640
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i3644 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i3645 = data
  i3644.id = i3645[0]
  i3644.name = i3645[1]
  i3644.value = i3645[2]
  return i3644
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i3648 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i3649 = data
  i3648.id = i3649[0]
  i3648.name = i3649[1]
  return i3648
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i3650 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i3651 = data
  i3650.fixedDeltaTime = i3651[0]
  i3650.maximumDeltaTime = i3651[1]
  i3650.timeScale = i3651[2]
  i3650.maximumParticleTimestep = i3651[3]
  return i3650
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i3652 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i3653 = data
  i3652.gravity = new pc.Vec3( i3653[0], i3653[1], i3653[2] )
  i3652.defaultSolverIterations = i3653[3]
  i3652.bounceThreshold = i3653[4]
  i3652.autoSyncTransforms = !!i3653[5]
  i3652.autoSimulation = !!i3653[6]
  var i3655 = i3653[7]
  var i3654 = []
  for(var i = 0; i < i3655.length; i += 1) {
    i3654.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i3655[i + 0]) );
  }
  i3652.collisionMatrix = i3654
  return i3652
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i3658 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i3659 = data
  i3658.enabled = !!i3659[0]
  i3658.layerId = i3659[1]
  i3658.otherLayerId = i3659[2]
  return i3658
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i3660 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i3661 = data
  request.r(i3661[0], i3661[1], 0, i3660, 'material')
  i3660.gravity = new pc.Vec2( i3661[2], i3661[3] )
  i3660.positionIterations = i3661[4]
  i3660.velocityIterations = i3661[5]
  i3660.velocityThreshold = i3661[6]
  i3660.maxLinearCorrection = i3661[7]
  i3660.maxAngularCorrection = i3661[8]
  i3660.maxTranslationSpeed = i3661[9]
  i3660.maxRotationSpeed = i3661[10]
  i3660.baumgarteScale = i3661[11]
  i3660.baumgarteTOIScale = i3661[12]
  i3660.timeToSleep = i3661[13]
  i3660.linearSleepTolerance = i3661[14]
  i3660.angularSleepTolerance = i3661[15]
  i3660.defaultContactOffset = i3661[16]
  i3660.autoSimulation = !!i3661[17]
  i3660.queriesHitTriggers = !!i3661[18]
  i3660.queriesStartInColliders = !!i3661[19]
  i3660.callbacksOnDisable = !!i3661[20]
  i3660.reuseCollisionCallbacks = !!i3661[21]
  i3660.autoSyncTransforms = !!i3661[22]
  var i3663 = i3661[23]
  var i3662 = []
  for(var i = 0; i < i3663.length; i += 1) {
    i3662.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i3663[i + 0]) );
  }
  i3660.collisionMatrix = i3662
  return i3660
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i3666 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i3667 = data
  i3666.enabled = !!i3667[0]
  i3666.layerId = i3667[1]
  i3666.otherLayerId = i3667[2]
  return i3666
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i3668 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i3669 = data
  var i3671 = i3669[0]
  var i3670 = []
  for(var i = 0; i < i3671.length; i += 1) {
    i3670.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i3671[i + 0]) );
  }
  i3668.qualityLevels = i3670
  var i3673 = i3669[1]
  var i3672 = []
  for(var i = 0; i < i3673.length; i += 1) {
    i3672.push( i3673[i + 0] );
  }
  i3668.names = i3672
  i3668.shadows = i3669[2]
  i3668.anisotropicFiltering = i3669[3]
  i3668.antiAliasing = i3669[4]
  i3668.lodBias = i3669[5]
  i3668.shadowCascades = i3669[6]
  i3668.shadowDistance = i3669[7]
  i3668.shadowmaskMode = i3669[8]
  i3668.shadowProjection = i3669[9]
  i3668.shadowResolution = i3669[10]
  i3668.softParticles = !!i3669[11]
  i3668.softVegetation = !!i3669[12]
  i3668.activeColorSpace = i3669[13]
  i3668.desiredColorSpace = i3669[14]
  i3668.masterTextureLimit = i3669[15]
  i3668.maxQueuedFrames = i3669[16]
  i3668.particleRaycastBudget = i3669[17]
  i3668.pixelLightCount = i3669[18]
  i3668.realtimeReflectionProbes = !!i3669[19]
  i3668.shadowCascade2Split = i3669[20]
  i3668.shadowCascade4Split = new pc.Vec3( i3669[21], i3669[22], i3669[23] )
  i3668.streamingMipmapsActive = !!i3669[24]
  i3668.vSyncCount = i3669[25]
  i3668.asyncUploadBufferSize = i3669[26]
  i3668.asyncUploadTimeSlice = i3669[27]
  i3668.billboardsFaceCameraPosition = !!i3669[28]
  i3668.shadowNearPlaneOffset = i3669[29]
  i3668.streamingMipmapsMemoryBudget = i3669[30]
  i3668.maximumLODLevel = i3669[31]
  i3668.streamingMipmapsAddAllCameras = !!i3669[32]
  i3668.streamingMipmapsMaxLevelReduction = i3669[33]
  i3668.streamingMipmapsRenderersPerFrame = i3669[34]
  i3668.resolutionScalingFixedDPIFactor = i3669[35]
  i3668.streamingMipmapsMaxFileIORequests = i3669[36]
  i3668.currentQualityLevel = i3669[37]
  return i3668
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i3676 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i3677 = data
  request.r(i3677[0], i3677[1], 0, i3676, 'm_ObjectArgument')
  i3676.m_ObjectArgumentAssemblyTypeName = i3677[2]
  i3676.m_IntArgument = i3677[3]
  i3676.m_FloatArgument = i3677[4]
  i3676.m_StringArgument = i3677[5]
  i3676.m_BoolArgument = !!i3677[6]
  return i3676
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i3678 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i3679 = data
  i3678.xPlacement = i3679[0]
  i3678.yPlacement = i3679[1]
  i3678.xAdvance = i3679[2]
  i3678.yAdvance = i3679[3]
  return i3678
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

Deserializers.runtimeAnalysisExcludedMethodsCount = "5352";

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

Deserializers.buildID = "f1c15a55-3663-4b69-892f-666fae6a6480";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["Sandbox","Core","CharacterTickSystem","CreateDriver"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","InputSystem","InputSystem","RunInitialUpdate"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","InputSystem","Plugins","InputForUI","InputSystemProvider","Bootstrap"],["UnityEngine","InputSystem","UI","InputSystemUIInputModule","ResetDefaultActions"],["UnityEngine","InputSystem","InputSystem","RunInitializeInPlayer"],["_Project","Scripts","Bomb","BombBlast","ResetStatics"],["_Project","Scripts","Weapon","WeaponBody","ResetStatics"],["_Project","Scripts","Weapon","MuzzleEffect","ResetStatics"],["_Project","Scripts","Interaction","CameraViewObstruction","ResetStatics"],["Sandbox","Zombie","ZombieInfector","ResetStatics"],["Sandbox","Core","CharacterTickSystem","ResetStatics"],["Sandbox","Ragdoll","Ragdoll","ResetStatics"],["_Project","Scripts","World","PlacedObjects","ResetStatics"],["_Project","Scripts","Bomb","BlastQueue","ResetStatics"],["_Project","Scripts","Weapon","BulletBody","ResetStatics"],["Sandbox","Monster","MonsterBrain","ResetStatics"],["_Project","Scripts","Bomb","BombBody","ResetStatics"],["Sandbox","Combat","BloodFx","ResetStatics"],["Sandbox","Combat","Damage","ResetStatics"],["_Project","Scripts","Ricochet","RicochetSystem","ResetStatics"],["Sandbox","Character","CharacterSorting","ResetStatics"],["Sandbox","Character","CharacterSystem","ResetStatics"],["_Project","Scripts","Bomb","CameraShake","ResetStatics"],["Sandbox","Equipment","EquipmentBody","ResetStatics"],["_Project","Scripts","Weapon","WeaponSystem","ResetStatics"],["_Project","Scripts","Rope","RopeTool","ResetStatics"],["_Project","Scripts","Breakable","BreakablePiece","ResetStatics"],["_Project","Scripts","Rope","RopeLink","ResetStatics"],["Sandbox","Character","CharacterConverter","ResetStatics"],["Sandbox","Interaction","TwoFingerPinch","ResetStatics"],["Sandbox","Interaction","DragController","ResetLiveControllers"],["Sandbox","Zombie","ZombieTargeting","ResetStatics"],["Sandbox","Monster","MonsterAttackEvents","ResetStatics"],["Sandbox","Monster","MonsterSounds","ResetStatics"],["_Project","Scripts","Breakable","BreakableBody","ResetStatics"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

