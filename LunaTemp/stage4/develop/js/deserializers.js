var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i3618 = root || request.c( 'UnityEngine.JointSpring' )
  var i3619 = data
  i3618.spring = i3619[0]
  i3618.damper = i3619[1]
  i3618.targetPosition = i3619[2]
  return i3618
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i3620 = root || request.c( 'UnityEngine.JointMotor' )
  var i3621 = data
  i3620.m_TargetVelocity = i3621[0]
  i3620.m_Force = i3621[1]
  i3620.m_FreeSpin = i3621[2]
  return i3620
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i3622 = root || request.c( 'UnityEngine.JointLimits' )
  var i3623 = data
  i3622.m_Min = i3623[0]
  i3622.m_Max = i3623[1]
  i3622.m_Bounciness = i3623[2]
  i3622.m_BounceMinVelocity = i3623[3]
  i3622.m_ContactDistance = i3623[4]
  i3622.minBounce = i3623[5]
  i3622.maxBounce = i3623[6]
  return i3622
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i3624 = root || request.c( 'UnityEngine.JointDrive' )
  var i3625 = data
  i3624.m_PositionSpring = i3625[0]
  i3624.m_PositionDamper = i3625[1]
  i3624.m_MaximumForce = i3625[2]
  i3624.m_UseAcceleration = i3625[3]
  return i3624
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i3626 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i3627 = data
  i3626.m_Spring = i3627[0]
  i3626.m_Damper = i3627[1]
  return i3626
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i3628 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i3629 = data
  i3628.m_Limit = i3629[0]
  i3628.m_Bounciness = i3629[1]
  i3628.m_ContactDistance = i3629[2]
  return i3628
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i3630 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i3631 = data
  i3630.m_ExtremumSlip = i3631[0]
  i3630.m_ExtremumValue = i3631[1]
  i3630.m_AsymptoteSlip = i3631[2]
  i3630.m_AsymptoteValue = i3631[3]
  i3630.m_Stiffness = i3631[4]
  return i3630
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i3632 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i3633 = data
  i3632.m_LowerAngle = i3633[0]
  i3632.m_UpperAngle = i3633[1]
  return i3632
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i3634 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i3635 = data
  i3634.m_MotorSpeed = i3635[0]
  i3634.m_MaximumMotorTorque = i3635[1]
  return i3634
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i3636 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i3637 = data
  i3636.m_DampingRatio = i3637[0]
  i3636.m_Frequency = i3637[1]
  i3636.m_Angle = i3637[2]
  return i3636
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i3638 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i3639 = data
  i3638.m_LowerTranslation = i3639[0]
  i3638.m_UpperTranslation = i3639[1]
  return i3638
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i3640 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i3641 = data
  i3640.position = new pc.Vec3( i3641[0], i3641[1], i3641[2] )
  i3640.scale = new pc.Vec3( i3641[3], i3641[4], i3641[5] )
  i3640.rotation = new pc.Quat(i3641[6], i3641[7], i3641[8], i3641[9])
  return i3640
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i3642 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i3643 = data
  i3642.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i3643[0], i3642.main)
  i3642.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i3643[1], i3642.colorBySpeed)
  i3642.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i3643[2], i3642.colorOverLifetime)
  i3642.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i3643[3], i3642.emission)
  i3642.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i3643[4], i3642.rotationBySpeed)
  i3642.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i3643[5], i3642.rotationOverLifetime)
  i3642.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i3643[6], i3642.shape)
  i3642.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i3643[7], i3642.sizeBySpeed)
  i3642.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i3643[8], i3642.sizeOverLifetime)
  i3642.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i3643[9], i3642.textureSheetAnimation)
  i3642.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i3643[10], i3642.velocityOverLifetime)
  i3642.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i3643[11], i3642.noise)
  i3642.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i3643[12], i3642.inheritVelocity)
  i3642.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i3643[13], i3642.forceOverLifetime)
  i3642.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i3643[14], i3642.limitVelocityOverLifetime)
  i3642.useAutoRandomSeed = !!i3643[15]
  i3642.randomSeed = i3643[16]
  return i3642
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i3644 = root || new pc.ParticleSystemMain()
  var i3645 = data
  i3644.duration = i3645[0]
  i3644.loop = !!i3645[1]
  i3644.prewarm = !!i3645[2]
  i3644.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3645[3], i3644.startDelay)
  i3644.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3645[4], i3644.startLifetime)
  i3644.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3645[5], i3644.startSpeed)
  i3644.startSize3D = !!i3645[6]
  i3644.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3645[7], i3644.startSizeX)
  i3644.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3645[8], i3644.startSizeY)
  i3644.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3645[9], i3644.startSizeZ)
  i3644.startRotation3D = !!i3645[10]
  i3644.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3645[11], i3644.startRotationX)
  i3644.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3645[12], i3644.startRotationY)
  i3644.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3645[13], i3644.startRotationZ)
  i3644.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i3645[14], i3644.startColor)
  i3644.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3645[15], i3644.gravityModifier)
  i3644.simulationSpace = i3645[16]
  request.r(i3645[17], i3645[18], 0, i3644, 'customSimulationSpace')
  i3644.simulationSpeed = i3645[19]
  i3644.useUnscaledTime = !!i3645[20]
  i3644.scalingMode = i3645[21]
  i3644.playOnAwake = !!i3645[22]
  i3644.maxParticles = i3645[23]
  i3644.emitterVelocityMode = i3645[24]
  i3644.stopAction = i3645[25]
  return i3644
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i3646 = root || new pc.MinMaxCurve()
  var i3647 = data
  i3646.mode = i3647[0]
  i3646.curveMin = new pc.AnimationCurve( { keys_flow: i3647[1] } )
  i3646.curveMax = new pc.AnimationCurve( { keys_flow: i3647[2] } )
  i3646.curveMultiplier = i3647[3]
  i3646.constantMin = i3647[4]
  i3646.constantMax = i3647[5]
  return i3646
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i3648 = root || new pc.MinMaxGradient()
  var i3649 = data
  i3648.mode = i3649[0]
  i3648.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i3649[1], i3648.gradientMin)
  i3648.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i3649[2], i3648.gradientMax)
  i3648.colorMin = new pc.Color(i3649[3], i3649[4], i3649[5], i3649[6])
  i3648.colorMax = new pc.Color(i3649[7], i3649[8], i3649[9], i3649[10])
  return i3648
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i3650 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i3651 = data
  i3650.mode = i3651[0]
  var i3653 = i3651[1]
  var i3652 = []
  for(var i = 0; i < i3653.length; i += 1) {
    i3652.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i3653[i + 0]) );
  }
  i3650.colorKeys = i3652
  var i3655 = i3651[2]
  var i3654 = []
  for(var i = 0; i < i3655.length; i += 1) {
    i3654.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i3655[i + 0]) );
  }
  i3650.alphaKeys = i3654
  return i3650
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i3656 = root || new pc.ParticleSystemColorBySpeed()
  var i3657 = data
  i3656.enabled = !!i3657[0]
  i3656.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i3657[1], i3656.color)
  i3656.range = new pc.Vec2( i3657[2], i3657[3] )
  return i3656
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i3660 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i3661 = data
  i3660.color = new pc.Color(i3661[0], i3661[1], i3661[2], i3661[3])
  i3660.time = i3661[4]
  return i3660
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i3664 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i3665 = data
  i3664.alpha = i3665[0]
  i3664.time = i3665[1]
  return i3664
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i3666 = root || new pc.ParticleSystemColorOverLifetime()
  var i3667 = data
  i3666.enabled = !!i3667[0]
  i3666.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i3667[1], i3666.color)
  return i3666
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i3668 = root || new pc.ParticleSystemEmitter()
  var i3669 = data
  i3668.enabled = !!i3669[0]
  i3668.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3669[1], i3668.rateOverTime)
  i3668.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3669[2], i3668.rateOverDistance)
  var i3671 = i3669[3]
  var i3670 = []
  for(var i = 0; i < i3671.length; i += 1) {
    i3670.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i3671[i + 0]) );
  }
  i3668.bursts = i3670
  return i3668
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i3674 = root || new pc.ParticleSystemBurst()
  var i3675 = data
  i3674.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3675[0], i3674.count)
  i3674.cycleCount = i3675[1]
  i3674.minCount = i3675[2]
  i3674.maxCount = i3675[3]
  i3674.repeatInterval = i3675[4]
  i3674.time = i3675[5]
  return i3674
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i3676 = root || new pc.ParticleSystemRotationBySpeed()
  var i3677 = data
  i3676.enabled = !!i3677[0]
  i3676.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3677[1], i3676.x)
  i3676.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3677[2], i3676.y)
  i3676.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3677[3], i3676.z)
  i3676.separateAxes = !!i3677[4]
  i3676.range = new pc.Vec2( i3677[5], i3677[6] )
  return i3676
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i3678 = root || new pc.ParticleSystemRotationOverLifetime()
  var i3679 = data
  i3678.enabled = !!i3679[0]
  i3678.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3679[1], i3678.x)
  i3678.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3679[2], i3678.y)
  i3678.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3679[3], i3678.z)
  i3678.separateAxes = !!i3679[4]
  return i3678
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i3680 = root || new pc.ParticleSystemShape()
  var i3681 = data
  i3680.enabled = !!i3681[0]
  i3680.shapeType = i3681[1]
  i3680.randomDirectionAmount = i3681[2]
  i3680.sphericalDirectionAmount = i3681[3]
  i3680.randomPositionAmount = i3681[4]
  i3680.alignToDirection = !!i3681[5]
  i3680.radius = i3681[6]
  i3680.radiusMode = i3681[7]
  i3680.radiusSpread = i3681[8]
  i3680.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3681[9], i3680.radiusSpeed)
  i3680.radiusThickness = i3681[10]
  i3680.angle = i3681[11]
  i3680.length = i3681[12]
  i3680.boxThickness = new pc.Vec3( i3681[13], i3681[14], i3681[15] )
  i3680.meshShapeType = i3681[16]
  request.r(i3681[17], i3681[18], 0, i3680, 'mesh')
  request.r(i3681[19], i3681[20], 0, i3680, 'meshRenderer')
  request.r(i3681[21], i3681[22], 0, i3680, 'skinnedMeshRenderer')
  i3680.useMeshMaterialIndex = !!i3681[23]
  i3680.meshMaterialIndex = i3681[24]
  i3680.useMeshColors = !!i3681[25]
  i3680.normalOffset = i3681[26]
  i3680.arc = i3681[27]
  i3680.arcMode = i3681[28]
  i3680.arcSpread = i3681[29]
  i3680.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3681[30], i3680.arcSpeed)
  i3680.donutRadius = i3681[31]
  i3680.position = new pc.Vec3( i3681[32], i3681[33], i3681[34] )
  i3680.rotation = new pc.Vec3( i3681[35], i3681[36], i3681[37] )
  i3680.scale = new pc.Vec3( i3681[38], i3681[39], i3681[40] )
  return i3680
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i3682 = root || new pc.ParticleSystemSizeBySpeed()
  var i3683 = data
  i3682.enabled = !!i3683[0]
  i3682.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3683[1], i3682.x)
  i3682.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3683[2], i3682.y)
  i3682.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3683[3], i3682.z)
  i3682.separateAxes = !!i3683[4]
  i3682.range = new pc.Vec2( i3683[5], i3683[6] )
  return i3682
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i3684 = root || new pc.ParticleSystemSizeOverLifetime()
  var i3685 = data
  i3684.enabled = !!i3685[0]
  i3684.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3685[1], i3684.x)
  i3684.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3685[2], i3684.y)
  i3684.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3685[3], i3684.z)
  i3684.separateAxes = !!i3685[4]
  return i3684
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i3686 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i3687 = data
  i3686.enabled = !!i3687[0]
  i3686.mode = i3687[1]
  i3686.animation = i3687[2]
  i3686.numTilesX = i3687[3]
  i3686.numTilesY = i3687[4]
  i3686.useRandomRow = !!i3687[5]
  i3686.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3687[6], i3686.frameOverTime)
  i3686.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3687[7], i3686.startFrame)
  i3686.cycleCount = i3687[8]
  i3686.rowIndex = i3687[9]
  i3686.flipU = i3687[10]
  i3686.flipV = i3687[11]
  i3686.spriteCount = i3687[12]
  var i3689 = i3687[13]
  var i3688 = []
  for(var i = 0; i < i3689.length; i += 2) {
  request.r(i3689[i + 0], i3689[i + 1], 2, i3688, '')
  }
  i3686.sprites = i3688
  return i3686
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i3692 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i3693 = data
  i3692.enabled = !!i3693[0]
  i3692.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3693[1], i3692.x)
  i3692.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3693[2], i3692.y)
  i3692.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3693[3], i3692.z)
  i3692.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3693[4], i3692.radial)
  i3692.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3693[5], i3692.speedModifier)
  i3692.space = i3693[6]
  i3692.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3693[7], i3692.orbitalX)
  i3692.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3693[8], i3692.orbitalY)
  i3692.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3693[9], i3692.orbitalZ)
  i3692.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3693[10], i3692.orbitalOffsetX)
  i3692.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3693[11], i3692.orbitalOffsetY)
  i3692.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3693[12], i3692.orbitalOffsetZ)
  return i3692
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i3694 = root || new pc.ParticleSystemNoise()
  var i3695 = data
  i3694.enabled = !!i3695[0]
  i3694.separateAxes = !!i3695[1]
  i3694.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3695[2], i3694.strengthX)
  i3694.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3695[3], i3694.strengthY)
  i3694.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3695[4], i3694.strengthZ)
  i3694.frequency = i3695[5]
  i3694.damping = !!i3695[6]
  i3694.octaveCount = i3695[7]
  i3694.octaveMultiplier = i3695[8]
  i3694.octaveScale = i3695[9]
  i3694.quality = i3695[10]
  i3694.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3695[11], i3694.scrollSpeed)
  i3694.scrollSpeedMultiplier = i3695[12]
  i3694.remapEnabled = !!i3695[13]
  i3694.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3695[14], i3694.remapX)
  i3694.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3695[15], i3694.remapY)
  i3694.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3695[16], i3694.remapZ)
  i3694.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3695[17], i3694.positionAmount)
  i3694.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3695[18], i3694.rotationAmount)
  i3694.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3695[19], i3694.sizeAmount)
  return i3694
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i3696 = root || new pc.ParticleSystemInheritVelocity()
  var i3697 = data
  i3696.enabled = !!i3697[0]
  i3696.mode = i3697[1]
  i3696.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3697[2], i3696.curve)
  return i3696
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i3698 = root || new pc.ParticleSystemForceOverLifetime()
  var i3699 = data
  i3698.enabled = !!i3699[0]
  i3698.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3699[1], i3698.x)
  i3698.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3699[2], i3698.y)
  i3698.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3699[3], i3698.z)
  i3698.space = i3699[4]
  i3698.randomized = !!i3699[5]
  return i3698
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i3700 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i3701 = data
  i3700.enabled = !!i3701[0]
  i3700.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3701[1], i3700.limit)
  i3700.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3701[2], i3700.limitX)
  i3700.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3701[3], i3700.limitY)
  i3700.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3701[4], i3700.limitZ)
  i3700.dampen = i3701[5]
  i3700.separateAxes = !!i3701[6]
  i3700.space = i3701[7]
  i3700.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3701[8], i3700.drag)
  i3700.multiplyDragByParticleSize = !!i3701[9]
  i3700.multiplyDragByParticleVelocity = !!i3701[10]
  return i3700
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i3702 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i3703 = data
  request.r(i3703[0], i3703[1], 0, i3702, 'mesh')
  i3702.meshCount = i3703[2]
  i3702.activeVertexStreamsCount = i3703[3]
  i3702.alignment = i3703[4]
  i3702.renderMode = i3703[5]
  i3702.sortMode = i3703[6]
  i3702.lengthScale = i3703[7]
  i3702.velocityScale = i3703[8]
  i3702.cameraVelocityScale = i3703[9]
  i3702.normalDirection = i3703[10]
  i3702.sortingFudge = i3703[11]
  i3702.minParticleSize = i3703[12]
  i3702.maxParticleSize = i3703[13]
  i3702.pivot = new pc.Vec3( i3703[14], i3703[15], i3703[16] )
  request.r(i3703[17], i3703[18], 0, i3702, 'trailMaterial')
  i3702.applyActiveColorSpace = !!i3703[19]
  i3702.enabled = !!i3703[20]
  request.r(i3703[21], i3703[22], 0, i3702, 'sharedMaterial')
  var i3705 = i3703[23]
  var i3704 = []
  for(var i = 0; i < i3705.length; i += 2) {
  request.r(i3705[i + 0], i3705[i + 1], 2, i3704, '')
  }
  i3702.sharedMaterials = i3704
  i3702.receiveShadows = !!i3703[24]
  i3702.shadowCastingMode = i3703[25]
  i3702.sortingLayerID = i3703[26]
  i3702.sortingOrder = i3703[27]
  i3702.lightmapIndex = i3703[28]
  i3702.lightmapSceneIndex = i3703[29]
  i3702.lightmapScaleOffset = new pc.Vec4( i3703[30], i3703[31], i3703[32], i3703[33] )
  i3702.lightProbeUsage = i3703[34]
  i3702.reflectionProbeUsage = i3703[35]
  return i3702
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i3708 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i3709 = data
  i3708.name = i3709[0]
  i3708.tagId = i3709[1]
  i3708.enabled = !!i3709[2]
  i3708.isStatic = !!i3709[3]
  i3708.layer = i3709[4]
  return i3708
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i3710 = root || new pc.UnityMaterial()
  var i3711 = data
  i3710.name = i3711[0]
  request.r(i3711[1], i3711[2], 0, i3710, 'shader')
  i3710.renderQueue = i3711[3]
  i3710.enableInstancing = !!i3711[4]
  var i3713 = i3711[5]
  var i3712 = []
  for(var i = 0; i < i3713.length; i += 1) {
    i3712.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i3713[i + 0]) );
  }
  i3710.floatParameters = i3712
  var i3715 = i3711[6]
  var i3714 = []
  for(var i = 0; i < i3715.length; i += 1) {
    i3714.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i3715[i + 0]) );
  }
  i3710.colorParameters = i3714
  var i3717 = i3711[7]
  var i3716 = []
  for(var i = 0; i < i3717.length; i += 1) {
    i3716.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i3717[i + 0]) );
  }
  i3710.vectorParameters = i3716
  var i3719 = i3711[8]
  var i3718 = []
  for(var i = 0; i < i3719.length; i += 1) {
    i3718.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i3719[i + 0]) );
  }
  i3710.textureParameters = i3718
  var i3721 = i3711[9]
  var i3720 = []
  for(var i = 0; i < i3721.length; i += 1) {
    i3720.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i3721[i + 0]) );
  }
  i3710.materialFlags = i3720
  return i3710
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i3724 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i3725 = data
  i3724.name = i3725[0]
  i3724.value = i3725[1]
  return i3724
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i3728 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i3729 = data
  i3728.name = i3729[0]
  i3728.value = new pc.Color(i3729[1], i3729[2], i3729[3], i3729[4])
  return i3728
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i3732 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i3733 = data
  i3732.name = i3733[0]
  i3732.value = new pc.Vec4( i3733[1], i3733[2], i3733[3], i3733[4] )
  return i3732
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i3736 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i3737 = data
  i3736.name = i3737[0]
  request.r(i3737[1], i3737[2], 0, i3736, 'value')
  return i3736
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i3740 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i3741 = data
  i3740.name = i3741[0]
  i3740.enabled = !!i3741[1]
  return i3740
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i3742 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i3743 = data
  i3742.name = i3743[0]
  i3742.width = i3743[1]
  i3742.height = i3743[2]
  i3742.mipmapCount = i3743[3]
  i3742.anisoLevel = i3743[4]
  i3742.filterMode = i3743[5]
  i3742.hdr = !!i3743[6]
  i3742.format = i3743[7]
  i3742.wrapMode = i3743[8]
  i3742.alphaIsTransparency = !!i3743[9]
  i3742.alphaSource = i3743[10]
  i3742.graphicsFormat = i3743[11]
  i3742.sRGBTexture = !!i3743[12]
  i3742.desiredColorSpace = i3743[13]
  i3742.wrapU = i3743[14]
  i3742.wrapV = i3743[15]
  return i3742
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SortingGroup"] = function (request, data, root) {
  var i3744 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SortingGroup' )
  var i3745 = data
  i3744.sortingLayerIndex = i3745[0]
  i3744.sortingOrder = i3745[1]
  i3744.sortingLayerName = i3745[2]
  i3744.enabled = !!i3745[3]
  return i3744
}

Deserializers["Sandbox.Ragdoll.Ragdoll"] = function (request, data, root) {
  var i3746 = root || request.c( 'Sandbox.Ragdoll.Ragdoll' )
  var i3747 = data
  request.r(i3747[0], i3747[1], 0, i3746, 'Config')
  return i3746
}

Deserializers["Sandbox.Character.CharacterIdentity"] = function (request, data, root) {
  var i3748 = root || request.c( 'Sandbox.Character.CharacterIdentity' )
  var i3749 = data
  i3748.Faction = i3749[0]
  i3748.VariantId = i3749[1]
  i3748.analyticsId = i3749[2]
  return i3748
}

Deserializers["Sandbox.Character.CharacterHandle"] = function (request, data, root) {
  var i3750 = root || request.c( 'Sandbox.Character.CharacterHandle' )
  var i3751 = data
  return i3750
}

Deserializers["Sandbox.Character.CharacterImpactSensor"] = function (request, data, root) {
  var i3752 = root || request.c( 'Sandbox.Character.CharacterImpactSensor' )
  var i3753 = data
  request.r(i3753[0], i3753[1], 0, i3752, 'config')
  return i3752
}

Deserializers["Sandbox.Combat.CharacterLife"] = function (request, data, root) {
  var i3754 = root || request.c( 'Sandbox.Combat.CharacterLife' )
  var i3755 = data
  return i3754
}

Deserializers["Sandbox.Zombie.HumanInfection"] = function (request, data, root) {
  var i3756 = root || request.c( 'Sandbox.Zombie.HumanInfection' )
  var i3757 = data
  request.r(i3757[0], i3757[1], 0, i3756, 'Roster')
  return i3756
}

Deserializers["_Project.Scripts.Ice.CharacterIce"] = function (request, data, root) {
  var i3758 = root || request.c( '_Project.Scripts.Ice.CharacterIce' )
  var i3759 = data
  return i3758
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i3760 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i3761 = data
  i3760.color = new pc.Color(i3761[0], i3761[1], i3761[2], i3761[3])
  request.r(i3761[4], i3761[5], 0, i3760, 'sprite')
  i3760.flipX = !!i3761[6]
  i3760.flipY = !!i3761[7]
  i3760.drawMode = i3761[8]
  i3760.size = new pc.Vec2( i3761[9], i3761[10] )
  i3760.tileMode = i3761[11]
  i3760.adaptiveModeThreshold = i3761[12]
  i3760.maskInteraction = i3761[13]
  i3760.spriteSortPoint = i3761[14]
  i3760.enabled = !!i3761[15]
  request.r(i3761[16], i3761[17], 0, i3760, 'sharedMaterial')
  var i3763 = i3761[18]
  var i3762 = []
  for(var i = 0; i < i3763.length; i += 2) {
  request.r(i3763[i + 0], i3763[i + 1], 2, i3762, '')
  }
  i3760.sharedMaterials = i3762
  i3760.receiveShadows = !!i3761[19]
  i3760.shadowCastingMode = i3761[20]
  i3760.sortingLayerID = i3761[21]
  i3760.sortingOrder = i3761[22]
  i3760.lightmapIndex = i3761[23]
  i3760.lightmapSceneIndex = i3761[24]
  i3760.lightmapScaleOffset = new pc.Vec4( i3761[25], i3761[26], i3761[27], i3761[28] )
  i3760.lightProbeUsage = i3761[29]
  i3760.reflectionProbeUsage = i3761[30]
  return i3760
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D"] = function (request, data, root) {
  var i3764 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D' )
  var i3765 = data
  i3764.bodyType = i3765[0]
  request.r(i3765[1], i3765[2], 0, i3764, 'material')
  i3764.simulated = !!i3765[3]
  i3764.useAutoMass = !!i3765[4]
  i3764.mass = i3765[5]
  i3764.drag = i3765[6]
  i3764.angularDrag = i3765[7]
  i3764.gravityScale = i3765[8]
  i3764.collisionDetectionMode = i3765[9]
  i3764.sleepMode = i3765[10]
  i3764.constraints = i3765[11]
  return i3764
}

Deserializers["Sandbox.Ragdoll.RagdollPart"] = function (request, data, root) {
  var i3766 = root || request.c( 'Sandbox.Ragdoll.RagdollPart' )
  var i3767 = data
  i3766.Kind = i3767[0]
  request.r(i3767[1], i3767[2], 0, i3766, 'Owner')
  request.r(i3767[3], i3767[4], 0, i3766, 'Rigidbody')
  request.r(i3767[5], i3767[6], 0, i3766, 'HingeJoint')
  i3766.equipmentAnchor = new pc.Vec2( i3767[7], i3767[8] )
  return i3766
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.PolygonCollider2D"] = function (request, data, root) {
  var i3768 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.PolygonCollider2D' )
  var i3769 = data
  i3768.usedByComposite = !!i3769[0]
  i3768.autoTiling = !!i3769[1]
  var i3771 = i3769[2]
  var i3770 = []
  for(var i = 0; i < i3771.length; i += 1) {
  var i3773 = i3771[i + 0]
  var i3772 = []
  for(var i = 0; i < i3773.length; i += 2) {
    i3772.push( new pc.Vec2( i3773[i + 0], i3773[i + 1] ) );
  }
    i3770.push( i3772 );
  }
  i3768.points = i3770
  i3768.enabled = !!i3769[3]
  i3768.isTrigger = !!i3769[4]
  i3768.usedByEffector = !!i3769[5]
  i3768.density = i3769[6]
  i3768.offset = new pc.Vec2( i3769[7], i3769[8] )
  request.r(i3769[9], i3769[10], 0, i3768, 'material')
  return i3768
}

Deserializers["Sandbox.Combat.PartHealth"] = function (request, data, root) {
  var i3780 = root || request.c( 'Sandbox.Combat.PartHealth' )
  var i3781 = data
  i3780.MaxHp = i3781[0]
  i3780.Protection = i3781[1]
  return i3780
}

Deserializers["Sandbox.Zombie.InfectionCounter"] = function (request, data, root) {
  var i3782 = root || request.c( 'Sandbox.Zombie.InfectionCounter' )
  var i3783 = data
  i3782.MaxLife = i3783[0]
  return i3782
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D"] = function (request, data, root) {
  var i3784 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D' )
  var i3785 = data
  i3784.useLimits = !!i3785[0]
  i3784.limits = request.d('UnityEngine.JointAngleLimits2D', i3785[1], i3784.limits)
  i3784.useMotor = !!i3785[2]
  i3784.motor = request.d('UnityEngine.JointMotor2D', i3785[3], i3784.motor)
  i3784.anchor = new pc.Vec2( i3785[4], i3785[5] )
  i3784.connectedAnchor = new pc.Vec2( i3785[6], i3785[7] )
  i3784.autoConfigureConnectedAnchor = !!i3785[8]
  request.r(i3785[9], i3785[10], 0, i3784, 'connectedBody')
  i3784.breakForce = i3785[11]
  i3784.breakTorque = i3785[12]
  i3784.enableCollision = !!i3785[13]
  i3784.enabled = !!i3785[14]
  return i3784
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D"] = function (request, data, root) {
  var i3786 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D' )
  var i3787 = data
  i3786.usedByComposite = !!i3787[0]
  i3786.autoTiling = !!i3787[1]
  i3786.size = new pc.Vec2( i3787[2], i3787[3] )
  i3786.edgeRadius = i3787[4]
  i3786.enabled = !!i3787[5]
  i3786.isTrigger = !!i3787[6]
  i3786.usedByEffector = !!i3787[7]
  i3786.density = i3787[8]
  i3786.offset = new pc.Vec2( i3787[9], i3787[10] )
  request.r(i3787[11], i3787[12], 0, i3786, 'material')
  return i3786
}

Deserializers["Sandbox.Zombie.ZombieChaseAgent"] = function (request, data, root) {
  var i3788 = root || request.c( 'Sandbox.Zombie.ZombieChaseAgent' )
  var i3789 = data
  i3788.TargetLayerMask = UnityEngine.LayerMask.FromIntegerValue( i3789[0] )
  i3788.DetectionRange = i3789[1]
  i3788.AttackHalfPeriod = i3789[2]
  i3788.AttackSwing = i3789[3]
  i3788.HandAimGain = i3789[4]
  i3788.HeadShoveForce = i3789[5]
  i3788.GlideForce = i3789[6]
  i3788.JumpImpulse = i3789[7]
  i3788.JumpCooldown = i3789[8]
  i3788.JumpSurfaceMask = UnityEngine.LayerMask.FromIntegerValue( i3789[9] )
  return i3788
}

Deserializers["Sandbox.Zombie.ZombieInfector"] = function (request, data, root) {
  var i3790 = root || request.c( 'Sandbox.Zombie.ZombieInfector' )
  var i3791 = data
  return i3790
}

Deserializers["Sandbox.Zombie.ZombiePartContact"] = function (request, data, root) {
  var i3792 = root || request.c( 'Sandbox.Zombie.ZombiePartContact' )
  var i3793 = data
  return i3792
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i3794 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i3795 = data
  request.r(i3795[0], i3795[1], 0, i3794, 'animatorController')
  request.r(i3795[2], i3795[3], 0, i3794, 'avatar')
  i3794.updateMode = i3795[4]
  i3794.hasTransformHierarchy = !!i3795[5]
  i3794.applyRootMotion = !!i3795[6]
  var i3797 = i3795[7]
  var i3796 = []
  for(var i = 0; i < i3797.length; i += 2) {
  request.r(i3797[i + 0], i3797[i + 1], 2, i3796, '')
  }
  i3794.humanBones = i3796
  i3794.enabled = !!i3795[8]
  return i3794
}

Deserializers["Sandbox.Monster.MonsterStance"] = function (request, data, root) {
  var i3800 = root || request.c( 'Sandbox.Monster.MonsterStance' )
  var i3801 = data
  request.r(i3801[0], i3801[1], 0, i3800, 'torso')
  request.r(i3801[2], i3801[3], 0, i3800, 'neck')
  var i3803 = i3801[4]
  var i3802 = []
  for(var i = 0; i < i3803.length; i += 2) {
  request.r(i3803[i + 0], i3803[i + 1], 2, i3802, '')
  }
  i3800.feet = i3802
  request.r(i3801[5], i3801[6], 0, i3800, 'animator')
  i3800.groundMask = UnityEngine.LayerMask.FromIntegerValue( i3801[7] )
  i3800.distance = i3801[8]
  i3800.height = i3801[9]
  i3800.nearFootGrounded = !!i3801[10]
  i3800.farFootGrounded = !!i3801[11]
  i3800.follow = request.d('Sandbox.Monster.MonsterFollowSettings', i3801[12], i3800.follow)
  i3800.muscleSettings = request.d('Sandbox.Monster.MonsterMuscleSettings', i3801[13], i3800.muscleSettings)
  i3800.footSettings = request.d('Sandbox.Monster.MonsterFootSettings', i3801[14], i3800.footSettings)
  i3800.pelvisSettings = request.d('Sandbox.Monster.MonsterPelvisSettings', i3801[15], i3800.pelvisSettings)
  i3800.ragdollSettings = request.d('Sandbox.Monster.MonsterRagdollSettings', i3801[16], i3800.ragdollSettings)
  i3800.getUpSettings = request.d('Sandbox.Monster.MonsterGetUpSettings', i3801[17], i3800.getUpSettings)
  i3800.attackSettings = request.d('Sandbox.Monster.MonsterAttackSettings', i3801[18], i3800.attackSettings)
  return i3800
}

Deserializers["Sandbox.Monster.MonsterFollowSettings"] = function (request, data, root) {
  var i3806 = root || request.c( 'Sandbox.Monster.MonsterFollowSettings' )
  var i3807 = data
  i3806.followStrength = i3807[0]
  i3806.pinStiffness = i3807[1]
  i3806.pinDamping = i3807[2]
  i3806.maxPinAccel = i3807[3]
  i3806.standPinScale = i3807[4]
  i3806.alignStiffness = i3807[5]
  i3806.alignDamping = i3807[6]
  i3806.maxAlignAccel = i3807[7]
  return i3806
}

Deserializers["Sandbox.Monster.MonsterMuscleSettings"] = function (request, data, root) {
  var i3808 = root || request.c( 'Sandbox.Monster.MonsterMuscleSettings' )
  var i3809 = data
  i3808.boneKp = i3809[0]
  i3808.boneMaxTorque = i3809[1]
  i3808.boneFeedforward = i3809[2]
  return i3808
}

Deserializers["Sandbox.Monster.MonsterFootSettings"] = function (request, data, root) {
  var i3810 = root || request.c( 'Sandbox.Monster.MonsterFootSettings' )
  var i3811 = data
  i3810.footGroundBlend = i3811[0]
  i3810.groundedFriction = i3811[1]
  i3810.groundReach = !!i3811[2]
  i3810.groundReachUp = i3811[3]
  i3810.groundReachDown = i3811[4]
  i3810.groundReachRampIn = i3811[5]
  i3810.groundReachRampOut = i3811[6]
  i3810.groundReachWeight = i3811[7]
  return i3810
}

Deserializers["Sandbox.Monster.MonsterPelvisSettings"] = function (request, data, root) {
  var i3812 = root || request.c( 'Sandbox.Monster.MonsterPelvisSettings' )
  var i3813 = data
  i3812.trackBlendSeconds = i3813[0]
  i3812.liftReleaseFactor = i3813[1]
  i3812.facing = i3813[2]
  return i3812
}

Deserializers["Sandbox.Monster.MonsterRagdollSettings"] = function (request, data, root) {
  var i3814 = root || request.c( 'Sandbox.Monster.MonsterRagdollSettings' )
  var i3815 = data
  i3814.maxPinDrift = i3815[0]
  i3814.maxPinTilt = i3815[1]
  i3814.pinDriftSeconds = i3815[2]
  i3814.settleSpeed = i3815[3]
  i3814.settleSeconds = i3815[4]
  return i3814
}

Deserializers["Sandbox.Monster.MonsterGetUpSettings"] = function (request, data, root) {
  var i3816 = root || request.c( 'Sandbox.Monster.MonsterGetUpSettings' )
  var i3817 = data
  i3816.getUpAfterFall = !!i3817[0]
  i3816.fallenTiltAngle = i3817[1]
  i3816.fallenSettleSeconds = i3817[2]
  i3816.getUpBlendSeconds = i3817[3]
  i3816.getUpTorqueScale = i3817[4]
  return i3816
}

Deserializers["Sandbox.Monster.MonsterAttackSettings"] = function (request, data, root) {
  var i3818 = root || request.c( 'Sandbox.Monster.MonsterAttackSettings' )
  var i3819 = data
  i3818.attackRange = i3819[0]
  i3818.damage = i3819[1]
  i3818.windupSeconds = i3819[2]
  i3818.strikeSeconds = i3819[3]
  i3818.holdSeconds = i3819[4]
  i3818.cooldownSeconds = i3819[5]
  i3818.raiseHeight = i3819[6]
  i3818.strikeDepth = i3819[7]
  i3818.unaimedPoint = new pc.Vec2( i3819[8], i3819[9] )
  i3818.torsoLean = new pc.Vec2( i3819[10], i3819[11] )
  i3818.headGaze = i3819[12]
  i3818.guardPose = new pc.Vec2( i3819[13], i3819[14] )
  i3818.recoverySeconds = i3819[15]
  i3818.recoveryElbowFold = i3819[16]
  i3818.windupTorqueScale = i3819[17]
  i3818.strikeTorqueScale = i3819[18]
  i3818.strikeShoulderTorqueScale = i3819[19]
  i3818.hitImpulse = i3819[20]
  i3818.victimMask = UnityEngine.LayerMask.FromIntegerValue( i3819[21] )
  i3818.fightsOneArmed = !!i3819[22]
  i3818.isTwoHanded = !!i3819[23]
  i3818.secondFistOffset = new pc.Vec2( i3819[24], i3819[25] )
  i3818.overheadPoint = new pc.Vec2( i3819[26], i3819[27] )
  i3818.isUppercut = !!i3819[28]
  i3818.squatDepth = i3819[29]
  i3818.uppercutLow = new pc.Vec2( i3819[30], i3819[31] )
  i3818.uppercutHigh = new pc.Vec2( i3819[32], i3819[33] )
  i3818.isSweep = !!i3819[34]
  i3818.sweepAngles = new pc.Vec2( i3819[35], i3819[36] )
  i3818.sweepClearance = i3819[37]
  i3818.sweepStretch = i3819[38]
  i3818.launchAngle = i3819[39]
  i3818.knockDownSeconds = i3819[40]
  i3818.wallProbeDistance = i3819[41]
  i3818.wallMask = UnityEngine.LayerMask.FromIntegerValue( i3819[42] )
  i3818.isGroundPound = !!i3819[43]
  i3818.poundAhead = new pc.Vec2( i3819[44], i3819[45] )
  i3818.poundArmDrive = i3819[46]
  i3818.poundWindupArmDrive = i3819[47]
  i3818.poundClearance = i3819[48]
  i3818.shockwaveRadius = i3819[49]
  i3818.shockwaveSpeed = i3819[50]
  i3818.shockwaveTipSpin = i3819[51]
  i3818.shockwaveDamage = i3819[52]
  return i3818
}

Deserializers["Sandbox.Monster.MonsterBrain"] = function (request, data, root) {
  var i3820 = root || request.c( 'Sandbox.Monster.MonsterBrain' )
  var i3821 = data
  i3820.targetLayers = UnityEngine.LayerMask.FromIntegerValue( i3821[0] )
  i3820.detectionRange = i3821[1]
  i3820.extraTargetLayers = UnityEngine.LayerMask.FromIntegerValue( i3821[2] )
  i3820.reach = i3821[3]
  i3820.minReach = i3821[4]
  i3820.turnSlack = i3821[5]
  i3820.turnCooldown = i3821[6]
  i3820.activeOnSpawn = !!i3821[7]
  return i3820
}

Deserializers["Sandbox.Monster.MonsterHealth"] = function (request, data, root) {
  var i3822 = root || request.c( 'Sandbox.Monster.MonsterHealth' )
  var i3823 = data
  return i3822
}

Deserializers["Sandbox.Monster.MonsterFistSprites"] = function (request, data, root) {
  var i3824 = root || request.c( 'Sandbox.Monster.MonsterFistSprites' )
  var i3825 = data
  var i3827 = i3825[0]
  var i3826 = []
  for(var i = 0; i < i3827.length; i += 2) {
  request.r(i3827[i + 0], i3827[i + 1], 2, i3826, '')
  }
  i3824.forearms = i3826
  var i3829 = i3825[1]
  var i3828 = []
  for(var i = 0; i < i3829.length; i += 2) {
  request.r(i3829[i + 0], i3829[i + 1], 2, i3828, '')
  }
  i3824.fists = i3828
  return i3824
}

Deserializers["Sandbox.Monster.MonsterSounds"] = function (request, data, root) {
  var i3832 = root || request.c( 'Sandbox.Monster.MonsterSounds' )
  var i3833 = data
  request.r(i3833[0], i3833[1], 0, i3832, 'attackStart')
  i3832.attackStartVolume = i3833[2]
  request.r(i3833[3], i3833[4], 0, i3832, 'swing')
  i3832.swingVolume = i3833[5]
  request.r(i3833[6], i3833[7], 0, i3832, 'attackHit')
  i3832.attackHitVolume = i3833[8]
  request.r(i3833[9], i3833[10], 0, i3832, 'stomp')
  request.r(i3833[11], i3833[12], 0, i3832, 'kick')
  request.r(i3833[13], i3833[14], 0, i3832, 'tailWhip')
  i3832.blowVolume = i3833[15]
  return i3832
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider2D"] = function (request, data, root) {
  var i3834 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider2D' )
  var i3835 = data
  i3834.size = new pc.Vec2( i3835[0], i3835[1] )
  i3834.direction = i3835[2]
  i3834.enabled = !!i3835[3]
  i3834.isTrigger = !!i3835[4]
  i3834.usedByEffector = !!i3835[5]
  i3834.density = i3835[6]
  i3834.offset = new pc.Vec2( i3835[7], i3835[8] )
  request.r(i3835[9], i3835[10], 0, i3834, 'material')
  return i3834
}

Deserializers["Sandbox.Monster.MonsterPart"] = function (request, data, root) {
  var i3836 = root || request.c( 'Sandbox.Monster.MonsterPart' )
  var i3837 = data
  i3836.restRotation = i3837[0]
  i3836.isHead = !!i3837[1]
  i3836.isLoose = !!i3837[2]
  request.r(i3837[3], i3837[4], 0, i3836, 'lead')
  i3836.isVital = !!i3837[5]
  i3836.isOutOfReach = !!i3837[6]
  return i3836
}

Deserializers["Sandbox.Monster.MonsterPartHealth"] = function (request, data, root) {
  var i3838 = root || request.c( 'Sandbox.Monster.MonsterPartHealth' )
  var i3839 = data
  i3838.maxHealth = i3839[0]
  return i3838
}

Deserializers["Sandbox.Monster.MonsterSweepEffects"] = function (request, data, root) {
  var i3840 = root || request.c( 'Sandbox.Monster.MonsterSweepEffects' )
  var i3841 = data
  request.r(i3841[0], i3841[1], 0, i3840, 'stance')
  var i3843 = i3841[2]
  var i3842 = []
  for(var i = 0; i < i3843.length; i += 2) {
  request.r(i3843[i + 0], i3843[i + 1], 2, i3842, '')
  }
  i3840.smears = i3842
  var i3845 = i3841[3]
  var i3844 = []
  for(var i = 0; i < i3845.length; i += 2) {
  request.r(i3845[i + 0], i3845[i + 1], 2, i3844, '')
  }
  i3840.smearBodies = i3844
  i3840.smearSpeed = i3841[4]
  request.r(i3841[5], i3841[6], 0, i3840, 'dust')
  request.r(i3841[7], i3841[8], 0, i3840, 'flash')
  request.r(i3841[9], i3841[10], 0, i3840, 'sparks')
  request.r(i3841[11], i3841[12], 0, i3840, 'streaks')
  return i3840
}

Deserializers["Sandbox.Monster.MonsterArmStretch"] = function (request, data, root) {
  var i3848 = root || request.c( 'Sandbox.Monster.MonsterArmStretch' )
  var i3849 = data
  var i3851 = i3849[0]
  var i3850 = []
  for(var i = 0; i < i3851.length; i += 2) {
  request.r(i3851[i + 0], i3851[i + 1], 2, i3850, '')
  }
  i3848.sliding = i3850
  var i3853 = i3849[1]
  var i3852 = []
  for(var i = 0; i < i3853.length; i += 2) {
  request.r(i3853[i + 0], i3853[i + 1], 2, i3852, '')
  }
  i3848.fillers = i3852
  request.r(i3849[2], i3849[3], 0, i3848, 'reach')
  i3848.gapTop = i3849[4]
  return i3848
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.TrailRenderer"] = function (request, data, root) {
  var i3854 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.TrailRenderer' )
  var i3855 = data
  var i3857 = i3855[0]
  var i3856 = []
  for(var i = 0; i < i3857.length; i += 3) {
    i3856.push( new pc.Vec3( i3857[i + 0], i3857[i + 1], i3857[i + 2] ) );
  }
  i3854.positions = i3856
  i3854.positionCount = i3855[1]
  i3854.time = i3855[2]
  i3854.startWidth = i3855[3]
  i3854.endWidth = i3855[4]
  i3854.widthMultiplier = i3855[5]
  i3854.autodestruct = !!i3855[6]
  i3854.emitting = !!i3855[7]
  i3854.numCornerVertices = i3855[8]
  i3854.numCapVertices = i3855[9]
  i3854.minVertexDistance = i3855[10]
  i3854.colorGradient = i3855[11] ? new pc.ColorGradient(i3855[11][0], i3855[11][1], i3855[11][2]) : null
  i3854.startColor = new pc.Color(i3855[12], i3855[13], i3855[14], i3855[15])
  i3854.endColor = new pc.Color(i3855[16], i3855[17], i3855[18], i3855[19])
  i3854.generateLightingData = !!i3855[20]
  i3854.textureMode = i3855[21]
  i3854.alignment = i3855[22]
  i3854.widthCurve = new pc.AnimationCurve( { keys_flow: i3855[23] } )
  i3854.enabled = !!i3855[24]
  request.r(i3855[25], i3855[26], 0, i3854, 'sharedMaterial')
  var i3859 = i3855[27]
  var i3858 = []
  for(var i = 0; i < i3859.length; i += 2) {
  request.r(i3859[i + 0], i3859[i + 1], 2, i3858, '')
  }
  i3854.sharedMaterials = i3858
  i3854.receiveShadows = !!i3855[28]
  i3854.shadowCastingMode = i3855[29]
  i3854.sortingLayerID = i3855[30]
  i3854.sortingOrder = i3855[31]
  i3854.lightmapIndex = i3855[32]
  i3854.lightmapSceneIndex = i3855[33]
  i3854.lightmapScaleOffset = new pc.Vec4( i3855[34], i3855[35], i3855[36], i3855[37] )
  i3854.lightProbeUsage = i3855[38]
  i3854.reflectionProbeUsage = i3855[39]
  return i3854
}

Deserializers["Sandbox.Monster.MonsterPoundEffects"] = function (request, data, root) {
  var i3862 = root || request.c( 'Sandbox.Monster.MonsterPoundEffects' )
  var i3863 = data
  request.r(i3863[0], i3863[1], 0, i3862, 'stance')
  var i3865 = i3863[2]
  var i3864 = []
  for(var i = 0; i < i3865.length; i += 2) {
  request.r(i3865[i + 0], i3865[i + 1], 2, i3864, '')
  }
  i3862.smears = i3864
  var i3867 = i3863[3]
  var i3866 = []
  for(var i = 0; i < i3867.length; i += 2) {
  request.r(i3867[i + 0], i3867[i + 1], 2, i3866, '')
  }
  i3862.smearBodies = i3866
  i3862.smearSpeed = i3863[4]
  request.r(i3863[5], i3863[6], 0, i3862, 'flash')
  request.r(i3863[7], i3863[8], 0, i3862, 'rings')
  request.r(i3863[9], i3863[10], 0, i3862, 'dust')
  request.r(i3863[11], i3863[12], 0, i3862, 'sparks')
  request.r(i3863[13], i3863[14], 0, i3862, 'debris')
  request.r(i3863[15], i3863[16], 0, i3862, 'cracks')
  i3862.shakes = new pc.Vec2( i3863[17], i3863[18] )
  return i3862
}

Deserializers["Sandbox.Monster.CatnapStance"] = function (request, data, root) {
  var i3868 = root || request.c( 'Sandbox.Monster.CatnapStance' )
  var i3869 = data
  request.r(i3869[0], i3869[1], 0, i3868, 'hindquarters')
  request.r(i3869[2], i3869[3], 0, i3868, 'chest')
  request.r(i3869[4], i3869[5], 0, i3868, 'head')
  var i3871 = i3869[6]
  var i3870 = []
  for(var i = 0; i < i3871.length; i += 1) {
    i3870.push( request.d('Sandbox.Monster.CatnapLeg', i3871[i + 0]) );
  }
  i3868.legs = i3870
  i3868.groundMask = UnityEngine.LayerMask.FromIntegerValue( i3869[7] )
  i3868.bodySettings = request.d('Sandbox.Monster.CatnapBodySettings', i3869[8], i3868.bodySettings)
  i3868.gaitSettings = request.d('Sandbox.Monster.CatnapGaitSettings', i3869[9], i3868.gaitSettings)
  i3868.attackSettings = request.d('Sandbox.Monster.CatnapAttackSettings', i3869[10], i3868.attackSettings)
  i3868.recoverySettings = request.d('Sandbox.Monster.PrototypeRecoverySettings', i3869[11], i3868.recoverySettings)
  return i3868
}

Deserializers["Sandbox.Monster.CatnapLeg"] = function (request, data, root) {
  var i3874 = root || request.c( 'Sandbox.Monster.CatnapLeg' )
  var i3875 = data
  request.r(i3875[0], i3875[1], 0, i3874, 'upper')
  request.r(i3875[2], i3875[3], 0, i3874, 'lower')
  request.r(i3875[4], i3875[5], 0, i3874, 'paw')
  i3874.isFront = !!i3875[6]
  i3874.phase = i3875[7]
  return i3874
}

Deserializers["Sandbox.Monster.CatnapBodySettings"] = function (request, data, root) {
  var i3876 = root || request.c( 'Sandbox.Monster.CatnapBodySettings' )
  var i3877 = data
  i3876.walkSpeed = i3877[0]
  i3876.chaseSpeed = i3877[1]
  i3876.chaseDistance = i3877[2]
  i3876.limpSpeedShare = i3877[3]
  i3876.inputRate = i3877[4]
  i3876.rideDrop = i3877[5]
  i3876.standRiseRate = i3877[6]
  i3876.chestDip = i3877[7]
  i3876.suspensionStiffness = i3877[8]
  i3876.suspensionDamping = i3877[9]
  i3876.suspensionIntegral = i3877[10]
  i3876.maxSuspensionIntegral = i3877[11]
  i3876.maxSuspensionAccel = i3877[12]
  i3876.tractionGain = i3877[13]
  i3876.maxTraction = i3877[14]
  i3876.standGain = i3877[15]
  i3876.standRecapture = i3877[16]
  i3876.yieldSpeed = i3877[17]
  i3876.yieldFadeEnd = i3877[18]
  i3876.probeRangeFactor = i3877[19]
  i3876.postureGain = i3877[20]
  i3876.postureMaxSpeed = i3877[21]
  i3876.waistTorquePerKilogram = i3877[22]
  i3876.neckTorquePerKilogram = i3877[23]
  i3876.spineSway = i3877[24]
  i3876.headStabilization = i3877[25]
  i3876.heldSwingDamping = i3877[26]
  i3876.supportSlack = i3877[27]
  i3876.supportLead = i3877[28]
  i3876.rightingStiffness = i3877[29]
  i3876.rightingDamping = i3877[30]
  i3876.maxRightingAccel = i3877[31]
  i3876.rollClearance = i3877[32]
  return i3876
}

Deserializers["Sandbox.Monster.CatnapGaitSettings"] = function (request, data, root) {
  var i3878 = root || request.c( 'Sandbox.Monster.CatnapGaitSettings' )
  var i3879 = data
  i3878.walkDuty = i3879[0]
  i3878.chaseDuty = i3879[1]
  i3878.stride = i3879[2]
  i3878.chaseStride = i3879[3]
  i3878.minCadence = i3879[4]
  i3878.maxCadence = i3879[5]
  i3878.liftHeight = i3879[6]
  i3878.swingFold = i3879[7]
  i3878.restSlack = i3879[8]
  i3878.overreach = i3879[9]
  i3878.maxStepHeight = i3879[10]
  i3878.legGain = i3879[11]
  i3878.legMaxSpeed = i3879[12]
  i3878.legAcceleration = i3879[13]
  return i3878
}

Deserializers["Sandbox.Monster.CatnapAttackSettings"] = function (request, data, root) {
  var i3880 = root || request.c( 'Sandbox.Monster.CatnapAttackSettings' )
  var i3881 = data
  i3880.stompRange = i3881[0]
  i3880.rearSeconds = i3881[1]
  i3880.rearTopSeconds = i3881[2]
  i3880.slamSeconds = i3881[3]
  i3880.stompRecoverSeconds = i3881[4]
  i3880.rearPitch = i3881[5]
  i3880.slamPitch = i3881[6]
  i3880.lunge = i3881[7]
  i3880.slamReach = new pc.Vec2( i3881[8], i3881[9] )
  i3880.foreTuck = new pc.Vec2( i3881[10], i3881[11] )
  i3880.tuckPawAngle = i3881[12]
  i3880.rearDrops = new pc.Vec2( i3881[13], i3881[14] )
  i3880.stompDamage = i3881[15]
  i3880.stompHitLinger = i3881[16]
  i3880.shockwaveRadius = i3881[17]
  i3880.shockwaveSpeed = i3881[18]
  i3880.knockTipSpin = i3881[19]
  i3880.maxRearSpin = i3881[20]
  i3880.kickRange = i3881[21]
  i3880.chamberSeconds = i3881[22]
  i3880.chamberHoldSeconds = i3881[23]
  i3880.kickSeconds = i3881[24]
  i3880.kickFollowSeconds = i3881[25]
  i3880.kickRecoverSeconds = i3881[26]
  i3880.chamberOffset = new pc.Vec2( i3881[27], i3881[28] )
  i3880.kickCrouch = i3881[29]
  i3880.kickAimRise = i3881[30]
  i3880.kickPawAngles = new pc.Vec2( i3881[31], i3881[32] )
  i3880.kickDamage = i3881[33]
  i3880.kickHitLinger = i3881[34]
  i3880.kickLaunchSpeed = i3881[35]
  i3880.kickLaunchAngle = i3881[36]
  i3880.whipRange = i3881[37]
  i3880.whipWindupSeconds = i3881[38]
  i3880.whipTopSeconds = i3881[39]
  i3880.whipStrikeSeconds = i3881[40]
  i3880.whipImpactSeconds = i3881[41]
  i3880.whipRecoverSeconds = i3881[42]
  i3880.whipDrops = new pc.Vec2( i3881[43], i3881[44] )
  i3880.whipWindupArc = new pc.Vec2( i3881[45], i3881[46] )
  i3880.whipMaxMiss = i3881[47]
  i3880.spadeRadius = i3881[48]
  i3880.whipDamage = i3881[49]
  i3880.whipLaunchSpeed = i3881[50]
  i3880.whipLaunchAngle = i3881[51]
  i3880.cooldownSeconds = i3881[52]
  i3880.knockDownSeconds = i3881[53]
  i3880.attackLegBoost = i3881[54]
  i3880.victimMask = UnityEngine.LayerMask.FromIntegerValue( i3881[55] )
  return i3880
}

Deserializers["Sandbox.Monster.PrototypeRecoverySettings"] = function (request, data, root) {
  var i3882 = root || request.c( 'Sandbox.Monster.PrototypeRecoverySettings' )
  var i3883 = data
  i3882.knockdownSeconds = i3883[0]
  i3882.restSpeed = i3883[1]
  i3882.restSpin = i3883[2]
  i3882.rollOverDelay = i3883[3]
  i3882.rollSpin = i3883[4]
  i3882.rollHop = i3883[5]
  i3882.assistStiffness = i3883[6]
  i3882.assistDamping = i3883[7]
  i3882.maxAssistAccel = i3883[8]
  i3882.overturnedAngle = i3883[9]
  return i3882
}

Deserializers["Sandbox.Monster.CatnapTail"] = function (request, data, root) {
  var i3884 = root || request.c( 'Sandbox.Monster.CatnapTail' )
  var i3885 = data
  var i3887 = i3885[0]
  var i3886 = []
  for(var i = 0; i < i3887.length; i += 2) {
  request.r(i3887[i + 0], i3887[i + 1], 2, i3886, '')
  }
  i3884.segments = i3886
  request.r(i3885[1], i3885[2], 0, i3884, 'hindquarters')
  request.r(i3885[3], i3885[4], 0, i3884, 'stance')
  i3884.tipLocal = new pc.Vec2( i3885[5], i3885[6] )
  i3884.rootSway = i3885[7]
  i3884.jointSway = i3885[8]
  i3884.swayHertz = i3885[9]
  i3884.waveLag = i3885[10]
  i3884.trail = i3885[11]
  i3884.maxTrail = i3885[12]
  i3884.rootDelay = i3885[13]
  i3884.tipDelay = i3885[14]
  return i3884
}

Deserializers["Sandbox.Monster.CatnapTailStrip"] = function (request, data, root) {
  var i3888 = root || request.c( 'Sandbox.Monster.CatnapTailStrip' )
  var i3889 = data
  request.r(i3889[0], i3889[1], 0, i3888, 'body')
  var i3891 = i3889[2]
  var i3890 = []
  for(var i = 0; i < i3891.length; i += 2) {
  request.r(i3891[i + 0], i3891[i + 1], 2, i3890, '')
  }
  i3888.bones = i3890
  request.r(i3889[3], i3889[4], 0, i3888, 'strip')
  request.r(i3889[5], i3889[6], 0, i3888, 'cap')
  request.r(i3889[7], i3889[8], 0, i3888, 'spade')
  var i3893 = i3889[9]
  var i3892 = []
  for(var i = 0; i < i3893.length; i += 1) {
    i3892.push( request.d('Sandbox.Monster.CatnapTailStrip+Point', i3893[i + 0]) );
  }
  i3888.stripPoints = i3892
  var i3895 = i3889[10]
  var i3894 = []
  for(var i = 0; i < i3895.length; i += 1) {
    i3894.push( request.d('Sandbox.Monster.CatnapTailStrip+Point', i3895[i + 0]) );
  }
  i3888.capPoints = i3894
  return i3888
}

Deserializers["Sandbox.Monster.CatnapTailStrip+Point"] = function (request, data, root) {
  var i3898 = root || request.c( 'Sandbox.Monster.CatnapTailStrip+Point' )
  var i3899 = data
  i3898.parent = i3899[0]
  i3898.child = i3899[1]
  i3898.parentLocal = new pc.Vec2( i3899[2], i3899[3] )
  i3898.childLocal = new pc.Vec2( i3899[4], i3899[5] )
  i3898.blend = i3899[6]
  i3898.halfWidth = i3899[7]
  i3898.along = i3899[8]
  return i3898
}

Deserializers["Sandbox.Monster.CatnapAttackEffects"] = function (request, data, root) {
  var i3900 = root || request.c( 'Sandbox.Monster.CatnapAttackEffects' )
  var i3901 = data
  request.r(i3901[0], i3901[1], 0, i3900, 'stance')
  var i3903 = i3901[2]
  var i3902 = []
  for(var i = 0; i < i3903.length; i += 2) {
  request.r(i3903[i + 0], i3903[i + 1], 2, i3902, '')
  }
  i3900.streaks = i3902
  var i3905 = i3901[3]
  var i3904 = []
  for(var i = 0; i < i3905.length; i += 2) {
  request.r(i3905[i + 0], i3905[i + 1], 2, i3904, '')
  }
  i3900.streakBodies = i3904
  i3900.streakSpeed = i3901[4]
  request.r(i3901[5], i3901[6], 0, i3900, 'rings')
  request.r(i3901[7], i3901[8], 0, i3900, 'dust')
  request.r(i3901[9], i3901[10], 0, i3900, 'flash')
  request.r(i3901[11], i3901[12], 0, i3900, 'sparks')
  i3900.shakes = new pc.Vec3( i3901[13], i3901[14], i3901[15] )
  return i3900
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CircleCollider2D"] = function (request, data, root) {
  var i3906 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CircleCollider2D' )
  var i3907 = data
  i3906.radius = i3907[0]
  i3906.enabled = !!i3907[1]
  i3906.isTrigger = !!i3907[2]
  i3906.usedByEffector = !!i3907[3]
  i3906.density = i3907[4]
  i3906.offset = new pc.Vec2( i3907[5], i3907[6] )
  request.r(i3907[7], i3907[8], 0, i3906, 'material')
  return i3906
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshFilter"] = function (request, data, root) {
  var i3908 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshFilter' )
  var i3909 = data
  request.r(i3909[0], i3909[1], 0, i3908, 'sharedMesh')
  return i3908
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshRenderer"] = function (request, data, root) {
  var i3910 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshRenderer' )
  var i3911 = data
  request.r(i3911[0], i3911[1], 0, i3910, 'additionalVertexStreams')
  i3910.enabled = !!i3911[2]
  request.r(i3911[3], i3911[4], 0, i3910, 'sharedMaterial')
  var i3913 = i3911[5]
  var i3912 = []
  for(var i = 0; i < i3913.length; i += 2) {
  request.r(i3913[i + 0], i3913[i + 1], 2, i3912, '')
  }
  i3910.sharedMaterials = i3912
  i3910.receiveShadows = !!i3911[6]
  i3910.shadowCastingMode = i3911[7]
  i3910.sortingLayerID = i3911[8]
  i3910.sortingOrder = i3911[9]
  i3910.lightmapIndex = i3911[10]
  i3910.lightmapSceneIndex = i3911[11]
  i3910.lightmapScaleOffset = new pc.Vec4( i3911[12], i3911[13], i3911[14], i3911[15] )
  i3910.lightProbeUsage = i3911[16]
  i3910.reflectionProbeUsage = i3911[17]
  return i3910
}

Deserializers["_Project.Scripts.Weapon.RangedWeapon"] = function (request, data, root) {
  var i3914 = root || request.c( '_Project.Scripts.Weapon.RangedWeapon' )
  var i3915 = data
  request.r(i3915[0], i3915[1], 0, i3914, 'bulletPrefab')
  request.r(i3915[2], i3915[3], 0, i3914, 'payload')
  request.r(i3915[4], i3915[5], 0, i3914, 'muzzle')
  i3914.pelletsMin = i3915[6]
  i3914.pelletsMax = i3915[7]
  i3914.spreadDegrees = i3915[8]
  i3914.manualCooldownMin = i3915[9]
  i3914.manualCooldownMax = i3915[10]
  i3914.autoCooldownMin = i3915[11]
  i3914.autoCooldownMax = i3915[12]
  i3914.manualRecoilTorque = i3915[13]
  i3914.autoHandRecoilImpulse = i3915[14]
  request.r(i3915[15], i3915[16], 0, i3914, 'muzzleEffect')
  var i3917 = i3915[17]
  var i3916 = []
  for(var i = 0; i < i3917.length; i += 2) {
  request.r(i3917[i + 0], i3917[i + 1], 2, i3916, '')
  }
  i3914.fireClips = i3916
  i3914.fireVolume = i3915[18]
  i3914.damage = i3915[19]
  request.r(i3915[20], i3915[21], 0, i3914, 'handHeldAnchor')
  i3914.aimRange = i3915[22]
  i3914.analyticsId = i3915[23]
  var i3919 = i3915[24]
  var i3918 = []
  for(var i = 0; i < i3919.length; i += 2) {
  request.r(i3919[i + 0], i3919[i + 1], 2, i3918, '')
  }
  i3914.equipClips = i3918
  i3914.equipVolume = i3915[25]
  return i3914
}

Deserializers["_Project.Scripts.Weapon.MuzzleEffect"] = function (request, data, root) {
  var i3922 = root || request.c( '_Project.Scripts.Weapon.MuzzleEffect' )
  var i3923 = data
  request.r(i3923[0], i3923[1], 0, i3922, 'particles')
  return i3922
}

Deserializers["_Project.Scripts.Weapon.BulletBody"] = function (request, data, root) {
  var i3924 = root || request.c( '_Project.Scripts.Weapon.BulletBody' )
  var i3925 = data
  i3924.speed = i3925[0]
  i3924.lifetimeSeconds = i3925[1]
  i3924.tipOffset = i3925[2]
  request.r(i3925[3], i3925[4], 0, i3924, 'body')
  request.r(i3925[5], i3925[6], 0, i3924, 'bulletCollider')
  request.r(i3925[7], i3925[8], 0, i3924, 'bulletRenderer')
  request.r(i3925[9], i3925[10], 0, i3924, 'hitBehaviour')
  return i3924
}

Deserializers["_Project.Scripts.Weapon.MeleeWeapon"] = function (request, data, root) {
  var i3926 = root || request.c( '_Project.Scripts.Weapon.MeleeWeapon' )
  var i3927 = data
  i3926.attackRange = i3927[0]
  i3926.looseHitSpeed = i3927[1]
  i3926.heldHitAngularSpeed = i3927[2]
  i3926.looseHitImpulse = i3927[3]
  i3926.heldHitImpulse = i3927[4]
  var i3929 = i3927[5]
  var i3928 = []
  for(var i = 0; i < i3929.length; i += 2) {
  request.r(i3929[i + 0], i3929[i + 1], 2, i3928, '')
  }
  i3926.hitClips = i3928
  i3926.hitVolume = i3927[6]
  i3926.damage = i3927[7]
  request.r(i3927[8], i3927[9], 0, i3926, 'handHeldAnchor')
  i3926.aimRange = i3927[10]
  i3926.analyticsId = i3927[11]
  var i3931 = i3927[12]
  var i3930 = []
  for(var i = 0; i < i3931.length; i += 2) {
  request.r(i3931[i + 0], i3931[i + 1], 2, i3930, '')
  }
  i3926.equipClips = i3930
  i3926.equipVolume = i3927[13]
  return i3926
}

Deserializers["_Project.Scripts.Ice.IceBulletHit"] = function (request, data, root) {
  var i3932 = root || request.c( '_Project.Scripts.Ice.IceBulletHit' )
  var i3933 = data
  i3932.freezeSeconds = i3933[0]
  return i3932
}

Deserializers["_Project.Scripts.Ricochet.RicochetPayload"] = function (request, data, root) {
  var i3934 = root || request.c( '_Project.Scripts.Ricochet.RicochetPayload' )
  var i3935 = data
  request.r(i3935[0], i3935[1], 0, i3934, 'roundPrefab')
  i3934.speed = i3935[2]
  i3934.lifetimeSeconds = i3935[3]
  i3934.bounceOffsetMinDegrees = i3935[4]
  i3934.bounceOffsetMaxDegrees = i3935[5]
  return i3934
}

Deserializers["_Project.Scripts.Ricochet.RicochetRound"] = function (request, data, root) {
  var i3936 = root || request.c( '_Project.Scripts.Ricochet.RicochetRound' )
  var i3937 = data
  i3936.radius = i3937[0]
  var i3939 = i3937[1]
  var i3938 = []
  for(var i = 0; i < i3939.length; i += 2) {
  request.r(i3939[i + 0], i3939[i + 1], 2, i3938, '')
  }
  i3936.trails = i3938
  return i3936
}

Deserializers["_Project.Scripts.Bomb.BombBody"] = function (request, data, root) {
  var i3940 = root || request.c( '_Project.Scripts.Bomb.BombBody' )
  var i3941 = data
  i3940.motionKind = i3941[0]
  i3940.launchDelaySeconds = i3941[1]
  i3940.launchSpeed = i3941[2]
  i3940.launchDirection = new pc.Vec2( i3941[3], i3941[4] )
  i3940.arcMinAngleDegrees = i3941[5]
  i3940.arcMaxAngleDegrees = i3941[6]
  i3940.arcSpeedJitter = i3941[7]
  i3940.arcCurveAcceleration = i3941[8]
  i3940.spawnSpinDegrees = i3941[9]
  i3940.graphicForwardOffsetDegrees = i3941[10]
  i3940.detonationMode = i3941[11]
  i3940.triggers = i3941[12]
  i3940.canExplode = !!i3941[13]
  i3940.impactSurfaces = UnityEngine.LayerMask.FromIntegerValue( i3941[14] )
  i3940.armingSurfaces = UnityEngine.LayerMask.FromIntegerValue( i3941[15] )
  i3940.impactImpulse = i3941[16]
  i3940.detonateWhileHeld = !!i3941[17]
  i3940.selfDetonateSeconds = i3941[18]
  i3940.maximumFuseSeconds = i3941[19]
  i3940.maxHp = i3941[20]
  i3940.acceptsProjectileDamage = !!i3941[21]
  i3940.acceptsExplosionDamage = !!i3941[22]
  i3940.vanishesWhenChained = !!i3941[23]
  i3940.acceptsMeleeDamage = !!i3941[24]
  i3940.acceptsAtomicDamage = !!i3941[25]
  i3940.collidesWithRicochet = !!i3941[26]
  i3940.isAtomic = !!i3941[27]
  i3940.fuseSeconds = i3941[28]
  i3940.blastRadius = i3941[29]
  i3940.actorBlastRadius = i3941[30]
  i3940.damage = i3941[31]
  i3940.damageArea = new pc.Vec2( i3941[32], i3941[33] )
  i3940.damagesTiles = !!i3941[34]
  i3940.damagesActors = !!i3941[35]
  i3940.affectsBreakables = !!i3941[36]
  i3940.damageLayers = UnityEngine.LayerMask.FromIntegerValue( i3941[37] )
  i3940.knockbackImpulse = i3941[38]
  request.r(i3941[39], i3941[40], 0, i3940, 'explosionVfx')
  i3940.vfxLifetime = i3941[41]
  var i3943 = i3941[42]
  var i3942 = []
  for(var i = 0; i < i3943.length; i += 2) {
  request.r(i3943[i + 0], i3943[i + 1], 2, i3942, '')
  }
  i3940.explodeClips = i3942
  i3940.explodeVolume = i3941[43]
  request.r(i3941[44], i3941[45], 0, i3940, 'startClip')
  i3940.startVolume = i3941[46]
  request.r(i3941[47], i3941[48], 0, i3940, 'fuseStartClip')
  i3940.fuseStartVolume = i3941[49]
  request.r(i3941[50], i3941[51], 0, i3940, 'graphic')
  i3940.cameraShakeMagnitude = i3941[52]
  i3940.analyticsId = i3941[53]
  return i3940
}

Deserializers["_Project.Scripts.Bomb.BombFrameBlink"] = function (request, data, root) {
  var i3944 = root || request.c( '_Project.Scripts.Bomb.BombFrameBlink' )
  var i3945 = data
  request.r(i3945[0], i3945[1], 0, i3944, 'target')
  request.r(i3945[2], i3945[3], 0, i3944, 'restFrame')
  request.r(i3945[4], i3945[5], 0, i3944, 'blinkFrame')
  i3944.intervalSeconds = i3945[6]
  return i3944
}

Deserializers["_Project.Scripts.Bomb.BombTriggeredFrame"] = function (request, data, root) {
  var i3946 = root || request.c( '_Project.Scripts.Bomb.BombTriggeredFrame' )
  var i3947 = data
  request.r(i3947[0], i3947[1], 0, i3946, 'target')
  request.r(i3947[2], i3947[3], 0, i3946, 'triggeredFrame')
  return i3946
}

Deserializers["_Project.Scripts.Breakable.BreakableBody"] = function (request, data, root) {
  var i3948 = root || request.c( '_Project.Scripts.Breakable.BreakableBody' )
  var i3949 = data
  i3948.immunity = i3949[0]
  request.r(i3949[1], i3949[2], 0, i3948, 'breakSound')
  i3948.breakVolume = i3949[3]
  return i3948
}

Deserializers["_Project.Scripts.Breakable.BreakablePiece"] = function (request, data, root) {
  var i3950 = root || request.c( '_Project.Scripts.Breakable.BreakablePiece' )
  var i3951 = data
  i3950.copyIndex = i3951[0]
  return i3950
}

Deserializers["Sandbox.Equipment.EquipmentBody"] = function (request, data, root) {
  var i3952 = root || request.c( 'Sandbox.Equipment.EquipmentBody' )
  var i3953 = data
  i3952.slot = i3953[0]
  i3952.protection = i3953[1]
  i3952.sortingOffset = i3953[2]
  var i3955 = i3953[3]
  var i3954 = []
  for(var i = 0; i < i3955.length; i += 2) {
  request.r(i3955[i + 0], i3955[i + 1], 2, i3954, '')
  }
  i3952.equipClips = i3954
  i3952.equipVolume = i3953[4]
  i3952.analyticsId = i3953[5]
  return i3952
}

Deserializers["_Project.Scripts.World.PlacedTile"] = function (request, data, root) {
  var i3956 = root || request.c( '_Project.Scripts.World.PlacedTile' )
  var i3957 = data
  return i3956
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i3958 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i3959 = data
  i3958.pivot = new pc.Vec2( i3959[0], i3959[1] )
  i3958.anchorMin = new pc.Vec2( i3959[2], i3959[3] )
  i3958.anchorMax = new pc.Vec2( i3959[4], i3959[5] )
  i3958.sizeDelta = new pc.Vec2( i3959[6], i3959[7] )
  i3958.anchoredPosition3D = new pc.Vec3( i3959[8], i3959[9], i3959[10] )
  i3958.rotation = new pc.Quat(i3959[11], i3959[12], i3959[13], i3959[14])
  i3958.scale = new pc.Vec3( i3959[15], i3959[16], i3959[17] )
  return i3958
}

Deserializers["_Project.Scripts.Tutorial.TutorialPanelView"] = function (request, data, root) {
  var i3960 = root || request.c( '_Project.Scripts.Tutorial.TutorialPanelView' )
  var i3961 = data
  request.r(i3961[0], i3961[1], 0, i3960, 'target')
  request.r(i3961[2], i3961[3], 0, i3960, 'content')
  request.r(i3961[4], i3961[5], 0, i3960, 'handPointer')
  i3960.handTipOffset = new pc.Vec2( i3961[6], i3961[7] )
  i3960.tapPulseSeconds = i3961[8]
  i3960.tapPulseScale = i3961[9]
  i3960.holdDragFadeSeconds = i3961[10]
  i3960.holdDragPressSeconds = i3961[11]
  i3960.holdDragHoldSeconds = i3961[12]
  i3960.holdDragMoveSeconds = i3961[13]
  i3960.holdDragPauseSeconds = i3961[14]
  i3960.holdDragPressScale = i3961[15]
  i3960.easeCurve = new pc.AnimationCurve( { keys_flow: i3961[16] } )
  i3960.portraitNotchOffset = i3961[17]
  return i3960
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i3962 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i3963 = data
  i3962.cullTransparentMesh = !!i3963[0]
  return i3962
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i3964 = root || request.c( 'UnityEngine.UI.Image' )
  var i3965 = data
  request.r(i3965[0], i3965[1], 0, i3964, 'm_Sprite')
  i3964.m_Type = i3965[2]
  i3964.m_PreserveAspect = !!i3965[3]
  i3964.m_FillCenter = !!i3965[4]
  i3964.m_FillMethod = i3965[5]
  i3964.m_FillAmount = i3965[6]
  i3964.m_FillClockwise = !!i3965[7]
  i3964.m_FillOrigin = i3965[8]
  i3964.m_UseSpriteMesh = !!i3965[9]
  i3964.m_PixelsPerUnitMultiplier = i3965[10]
  request.r(i3965[11], i3965[12], 0, i3964, 'm_Material')
  i3964.m_Maskable = !!i3965[13]
  i3964.m_Color = new pc.Color(i3965[14], i3965[15], i3965[16], i3965[17])
  i3964.m_RaycastTarget = !!i3965[18]
  i3964.m_RaycastPadding = new pc.Vec4( i3965[19], i3965[20], i3965[21], i3965[22] )
  return i3964
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i3966 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i3967 = data
  i3966.m_hasFontAssetChanged = !!i3967[0]
  request.r(i3967[1], i3967[2], 0, i3966, 'm_baseMaterial')
  i3966.m_maskOffset = new pc.Vec4( i3967[3], i3967[4], i3967[5], i3967[6] )
  i3966.m_text = i3967[7]
  i3966.m_isRightToLeft = !!i3967[8]
  request.r(i3967[9], i3967[10], 0, i3966, 'm_fontAsset')
  request.r(i3967[11], i3967[12], 0, i3966, 'm_sharedMaterial')
  var i3969 = i3967[13]
  var i3968 = []
  for(var i = 0; i < i3969.length; i += 2) {
  request.r(i3969[i + 0], i3969[i + 1], 2, i3968, '')
  }
  i3966.m_fontSharedMaterials = i3968
  request.r(i3967[14], i3967[15], 0, i3966, 'm_fontMaterial')
  var i3971 = i3967[16]
  var i3970 = []
  for(var i = 0; i < i3971.length; i += 2) {
  request.r(i3971[i + 0], i3971[i + 1], 2, i3970, '')
  }
  i3966.m_fontMaterials = i3970
  i3966.m_fontColor32 = UnityEngine.Color32.ConstructColor(i3967[17], i3967[18], i3967[19], i3967[20])
  i3966.m_fontColor = new pc.Color(i3967[21], i3967[22], i3967[23], i3967[24])
  i3966.m_enableVertexGradient = !!i3967[25]
  i3966.m_colorMode = i3967[26]
  i3966.m_fontColorGradient = request.d('TMPro.VertexGradient', i3967[27], i3966.m_fontColorGradient)
  request.r(i3967[28], i3967[29], 0, i3966, 'm_fontColorGradientPreset')
  request.r(i3967[30], i3967[31], 0, i3966, 'm_spriteAsset')
  i3966.m_tintAllSprites = !!i3967[32]
  request.r(i3967[33], i3967[34], 0, i3966, 'm_StyleSheet')
  i3966.m_TextStyleHashCode = i3967[35]
  i3966.m_overrideHtmlColors = !!i3967[36]
  i3966.m_faceColor = UnityEngine.Color32.ConstructColor(i3967[37], i3967[38], i3967[39], i3967[40])
  i3966.m_fontSize = i3967[41]
  i3966.m_fontSizeBase = i3967[42]
  i3966.m_fontWeight = i3967[43]
  i3966.m_enableAutoSizing = !!i3967[44]
  i3966.m_fontSizeMin = i3967[45]
  i3966.m_fontSizeMax = i3967[46]
  i3966.m_fontStyle = i3967[47]
  i3966.m_HorizontalAlignment = i3967[48]
  i3966.m_VerticalAlignment = i3967[49]
  i3966.m_textAlignment = i3967[50]
  i3966.m_characterSpacing = i3967[51]
  i3966.m_wordSpacing = i3967[52]
  i3966.m_lineSpacing = i3967[53]
  i3966.m_lineSpacingMax = i3967[54]
  i3966.m_paragraphSpacing = i3967[55]
  i3966.m_charWidthMaxAdj = i3967[56]
  i3966.m_TextWrappingMode = i3967[57]
  i3966.m_wordWrappingRatios = i3967[58]
  i3966.m_overflowMode = i3967[59]
  request.r(i3967[60], i3967[61], 0, i3966, 'm_linkedTextComponent')
  request.r(i3967[62], i3967[63], 0, i3966, 'parentLinkedComponent')
  i3966.m_enableKerning = !!i3967[64]
  var i3973 = i3967[65]
  var i3972 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i3973.length; i += 1) {
    i3972.add(i3973[i + 0]);
  }
  i3966.m_ActiveFontFeatures = i3972
  i3966.m_enableExtraPadding = !!i3967[66]
  i3966.checkPaddingRequired = !!i3967[67]
  i3966.m_isRichText = !!i3967[68]
  i3966.m_parseCtrlCharacters = !!i3967[69]
  i3966.m_isOrthographic = !!i3967[70]
  i3966.m_isCullingEnabled = !!i3967[71]
  i3966.m_horizontalMapping = i3967[72]
  i3966.m_verticalMapping = i3967[73]
  i3966.m_uvLineOffset = i3967[74]
  i3966.m_geometrySortingOrder = i3967[75]
  i3966.m_IsTextObjectScaleStatic = !!i3967[76]
  i3966.m_VertexBufferAutoSizeReduction = !!i3967[77]
  i3966.m_useMaxVisibleDescender = !!i3967[78]
  i3966.m_pageToDisplay = i3967[79]
  i3966.m_margin = new pc.Vec4( i3967[80], i3967[81], i3967[82], i3967[83] )
  i3966.m_isUsingLegacyAnimationComponent = !!i3967[84]
  i3966.m_isVolumetricText = !!i3967[85]
  request.r(i3967[86], i3967[87], 0, i3966, 'm_Material')
  i3966.m_EmojiFallbackSupport = !!i3967[88]
  i3966.m_Maskable = !!i3967[89]
  i3966.m_Color = new pc.Color(i3967[90], i3967[91], i3967[92], i3967[93])
  i3966.m_RaycastTarget = !!i3967[94]
  i3966.m_RaycastPadding = new pc.Vec4( i3967[95], i3967[96], i3967[97], i3967[98] )
  return i3966
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i3974 = root || request.c( 'TMPro.VertexGradient' )
  var i3975 = data
  i3974.topLeft = new pc.Color(i3975[0], i3975[1], i3975[2], i3975[3])
  i3974.topRight = new pc.Color(i3975[4], i3975[5], i3975[6], i3975[7])
  i3974.bottomLeft = new pc.Color(i3975[8], i3975[9], i3975[10], i3975[11])
  i3974.bottomRight = new pc.Color(i3975[12], i3975[13], i3975[14], i3975[15])
  return i3974
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i3978 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i3979 = data
  i3978.name = i3979[0]
  i3978.index = i3979[1]
  i3978.startup = !!i3979[2]
  return i3978
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i3980 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i3981 = data
  i3980.aspect = i3981[0]
  i3980.orthographic = !!i3981[1]
  i3980.orthographicSize = i3981[2]
  i3980.backgroundColor = new pc.Color(i3981[3], i3981[4], i3981[5], i3981[6])
  i3980.nearClipPlane = i3981[7]
  i3980.farClipPlane = i3981[8]
  i3980.fieldOfView = i3981[9]
  i3980.depth = i3981[10]
  i3980.clearFlags = i3981[11]
  i3980.cullingMask = i3981[12]
  i3980.rect = i3981[13]
  request.r(i3981[14], i3981[15], 0, i3980, 'targetTexture')
  i3980.usePhysicalProperties = !!i3981[16]
  i3980.focalLength = i3981[17]
  i3980.sensorSize = new pc.Vec2( i3981[18], i3981[19] )
  i3980.lensShift = new pc.Vec2( i3981[20], i3981[21] )
  i3980.gateFit = i3981[22]
  i3980.commandBufferCount = i3981[23]
  i3980.cameraType = i3981[24]
  i3980.enabled = !!i3981[25]
  return i3980
}

Deserializers["_Project.Scripts.Bomb.CameraShake"] = function (request, data, root) {
  var i3982 = root || request.c( '_Project.Scripts.Bomb.CameraShake' )
  var i3983 = data
  return i3982
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i3984 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i3985 = data
  request.r(i3985[0], i3985[1], 0, i3984, 'm_FirstSelected')
  i3984.m_sendNavigationEvents = !!i3985[2]
  i3984.m_DragThreshold = i3985[3]
  return i3984
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i3986 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i3987 = data
  i3986.m_HorizontalAxis = i3987[0]
  i3986.m_VerticalAxis = i3987[1]
  i3986.m_SubmitButton = i3987[2]
  i3986.m_CancelButton = i3987[3]
  i3986.m_InputActionsPerSecond = i3987[4]
  i3986.m_RepeatDelay = i3987[5]
  i3986.m_ForceModuleActive = !!i3987[6]
  i3986.m_SendPointerHoverToParent = !!i3987[7]
  return i3986
}

Deserializers["Sandbox.Core.CharacterTickSystem"] = function (request, data, root) {
  var i3988 = root || request.c( 'Sandbox.Core.CharacterTickSystem' )
  var i3989 = data
  return i3988
}

Deserializers["_Project.Scripts.Bomb.BlastQueueRunner"] = function (request, data, root) {
  var i3990 = root || request.c( '_Project.Scripts.Bomb.BlastQueueRunner' )
  var i3991 = data
  return i3990
}

Deserializers["Sandbox.Combat.BloodFx"] = function (request, data, root) {
  var i3992 = root || request.c( 'Sandbox.Combat.BloodFx' )
  var i3993 = data
  request.r(i3993[0], i3993[1], 0, i3992, 'prefab')
  i3992.capacity = i3993[2]
  i3992.lifetime = i3993[3]
  return i3992
}

Deserializers["_Project.Scripts.World.PlacedTileGrid"] = function (request, data, root) {
  var i3994 = root || request.c( '_Project.Scripts.World.PlacedTileGrid' )
  var i3995 = data
  request.r(i3995[0], i3995[1], 0, i3994, 'placement')
  request.r(i3995[2], i3995[3], 0, i3994, 'eraseTool')
  request.r(i3995[4], i3995[5], 0, i3994, 'tileRoot')
  return i3994
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i3996 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i3997 = data
  request.r(i3997[0], i3997[1], 0, i3996, 'clip')
  request.r(i3997[2], i3997[3], 0, i3996, 'outputAudioMixerGroup')
  i3996.playOnAwake = !!i3997[4]
  i3996.loop = !!i3997[5]
  i3996.time = i3997[6]
  i3996.volume = i3997[7]
  i3996.pitch = i3997[8]
  i3996.enabled = !!i3997[9]
  return i3996
}

Deserializers["Sandbox.Interaction.PointerGestureInput"] = function (request, data, root) {
  var i3998 = root || request.c( 'Sandbox.Interaction.PointerGestureInput' )
  var i3999 = data
  i3998.holdSeconds = i3999[0]
  i3998.dragThreshold = i3999[1]
  return i3998
}

Deserializers["Sandbox.Interaction.DragController"] = function (request, data, root) {
  var i4000 = root || request.c( 'Sandbox.Interaction.DragController' )
  var i4001 = data
  request.r(i4001[0], i4001[1], 0, i4000, 'cam')
  i4000.proxyMass = i4001[2]
  i4000.throwSpeedDivisor = i4001[3]
  i4000.referenceOrthographicSize = i4001[4]
  return i4000
}

Deserializers["_Project.Scripts.Interaction.CameraPanController"] = function (request, data, root) {
  var i4002 = root || request.c( '_Project.Scripts.Interaction.CameraPanController' )
  var i4003 = data
  request.r(i4003[0], i4003[1], 0, i4002, 'cam')
  request.r(i4003[2], i4003[3], 0, i4002, 'panTransform')
  i4002.panMin = new pc.Vec2( i4003[4], i4003[5] )
  i4002.panMax = new pc.Vec2( i4003[6], i4003[7] )
  i4002.smoothTime = i4003[8]
  return i4002
}

Deserializers["Sandbox.Character.CharacterPlacementController"] = function (request, data, root) {
  var i4004 = root || request.c( 'Sandbox.Character.CharacterPlacementController' )
  var i4005 = data
  request.r(i4005[0], i4005[1], 0, i4004, 'cam')
  request.r(i4005[2], i4005[3], 0, i4004, 'armedPrefab')
  i4004.armedKind = i4005[4]
  request.r(i4005[5], i4005[6], 0, i4004, 'placeSound')
  i4004.placeVolume = i4005[7]
  request.r(i4005[8], i4005[9], 0, i4004, 'audioSource')
  request.r(i4005[10], i4005[11], 0, i4004, 'spawnEffectPrefab')
  i4004.spawnEffectLifetime = i4005[12]
  request.r(i4005[13], i4005[14], 0, i4004, 'characterRoot')
  request.r(i4005[15], i4005[16], 0, i4004, 'itemRoot')
  request.r(i4005[17], i4005[18], 0, i4004, 'eraseTool')
  request.r(i4005[19], i4005[20], 0, i4004, 'ropeTool')
  return i4004
}

Deserializers["_Project.Scripts.World.EraseTool"] = function (request, data, root) {
  var i4006 = root || request.c( '_Project.Scripts.World.EraseTool' )
  var i4007 = data
  request.r(i4007[0], i4007[1], 0, i4006, 'drag')
  return i4006
}

Deserializers["_Project.Scripts.Rope.RopeTool"] = function (request, data, root) {
  var i4008 = root || request.c( '_Project.Scripts.Rope.RopeTool' )
  var i4009 = data
  request.r(i4009[0], i4009[1], 0, i4008, 'ropeSprite')
  request.r(i4009[2], i4009[3], 0, i4008, 'anchorSprite')
  request.r(i4009[4], i4009[5], 0, i4008, 'spriteMaterial')
  request.r(i4009[6], i4009[7], 0, i4008, 'root')
  return i4008
}

Deserializers["_Project.Scripts.CameraRig.CameraZoomController"] = function (request, data, root) {
  var i4010 = root || request.c( '_Project.Scripts.CameraRig.CameraZoomController' )
  var i4011 = data
  i4010.minOrthographicSize = i4011[0]
  i4010.maxOrthographicSize = i4011[1]
  request.r(i4011[2], i4011[3], 0, i4010, 'targetCamera')
  request.r(i4011[4], i4011[5], 0, i4010, 'zoomInput')
  return i4010
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i4012 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i4013 = data
  i4012.planeDistance = i4013[0]
  i4012.referencePixelsPerUnit = i4013[1]
  i4012.isFallbackOverlay = !!i4013[2]
  i4012.renderMode = i4013[3]
  i4012.renderOrder = i4013[4]
  i4012.sortingLayerName = i4013[5]
  i4012.sortingOrder = i4013[6]
  i4012.scaleFactor = i4013[7]
  request.r(i4013[8], i4013[9], 0, i4012, 'worldCamera')
  i4012.overrideSorting = !!i4013[10]
  i4012.pixelPerfect = !!i4013[11]
  i4012.targetDisplay = i4013[12]
  i4012.overridePixelPerfect = !!i4013[13]
  i4012.enabled = !!i4013[14]
  return i4012
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i4014 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i4015 = data
  i4014.m_UiScaleMode = i4015[0]
  i4014.m_ReferencePixelsPerUnit = i4015[1]
  i4014.m_ScaleFactor = i4015[2]
  i4014.m_ReferenceResolution = new pc.Vec2( i4015[3], i4015[4] )
  i4014.m_ScreenMatchMode = i4015[5]
  i4014.m_MatchWidthOrHeight = i4015[6]
  i4014.m_PhysicalUnit = i4015[7]
  i4014.m_FallbackScreenDPI = i4015[8]
  i4014.m_DefaultSpriteDPI = i4015[9]
  i4014.m_DynamicPixelsPerUnit = i4015[10]
  i4014.m_PresetInfoIsWorld = !!i4015[11]
  return i4014
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i4016 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i4017 = data
  i4016.m_IgnoreReversedGraphics = !!i4017[0]
  i4016.m_BlockingObjects = i4017[1]
  i4016.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i4017[2] )
  return i4016
}

Deserializers["N99.Playable.N99Layout"] = function (request, data, root) {
  var i4018 = root || request.c( 'N99.Playable.N99Layout' )
  var i4019 = data
  request.r(i4019[0], i4019[1], 0, i4018, 'scaler')
  request.r(i4019[2], i4019[3], 0, i4018, 'worldCamera')
  request.r(i4019[4], i4019[5], 0, i4018, 'paletteRoot')
  request.r(i4019[6], i4019[7], 0, i4018, 'categoryPane')
  request.r(i4019[8], i4019[9], 0, i4018, 'categoryContent')
  request.r(i4019[10], i4019[11], 0, i4018, 'itemPane')
  request.r(i4019[12], i4019[13], 0, i4018, 'itemViewport')
  request.r(i4019[14], i4019[15], 0, i4018, 'itemScroll')
  request.r(i4019[16], i4019[17], 0, i4018, 'itemContent')
  request.r(i4019[18], i4019[19], 0, i4018, 'scrollbar')
  request.r(i4019[20], i4019[21], 0, i4018, 'buttonColumn')
  request.r(i4019[22], i4019[23], 0, i4018, 'grid')
  request.r(i4019[24], i4019[25], 0, i4018, 'palette')
  request.r(i4019[26], i4019[27], 0, i4018, 'zoomSlider')
  request.r(i4019[28], i4019[29], 0, i4018, 'safeArea')
  i4018.portraitPanelHeight = i4019[30]
  i4018.portraitToolRow = i4019[31]
  i4018.portraitTabRow = i4019[32]
  i4018.portraitTopInset = i4019[33]
  i4018.portraitTopButtonsDrop = i4019[34]
  i4018.cell = i4019[35]
  i4018.spacing = i4019[36]
  i4018.padding = new pc.Vec4( i4019[37], i4019[38], i4019[39], i4019[40] )
  return i4018
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i4020 = root || request.c( 'UnityEngine.UI.Slider' )
  var i4021 = data
  request.r(i4021[0], i4021[1], 0, i4020, 'm_FillRect')
  request.r(i4021[2], i4021[3], 0, i4020, 'm_HandleRect')
  i4020.m_Direction = i4021[4]
  i4020.m_MinValue = i4021[5]
  i4020.m_MaxValue = i4021[6]
  i4020.m_WholeNumbers = !!i4021[7]
  i4020.m_Value = i4021[8]
  i4020.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i4021[9], i4020.m_OnValueChanged)
  i4020.m_Navigation = request.d('UnityEngine.UI.Navigation', i4021[10], i4020.m_Navigation)
  i4020.m_Transition = i4021[11]
  i4020.m_Colors = request.d('UnityEngine.UI.ColorBlock', i4021[12], i4020.m_Colors)
  i4020.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i4021[13], i4020.m_SpriteState)
  i4020.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i4021[14], i4020.m_AnimationTriggers)
  i4020.m_Interactable = !!i4021[15]
  request.r(i4021[16], i4021[17], 0, i4020, 'm_TargetGraphic')
  return i4020
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i4022 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i4023 = data
  i4022.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i4023[0], i4022.m_PersistentCalls)
  return i4022
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i4024 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i4025 = data
  var i4027 = i4025[0]
  var i4026 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i4027.length; i += 1) {
    i4026.add(request.d('UnityEngine.Events.PersistentCall', i4027[i + 0]));
  }
  i4024.m_Calls = i4026
  return i4024
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i4030 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i4031 = data
  request.r(i4031[0], i4031[1], 0, i4030, 'm_Target')
  i4030.m_TargetAssemblyTypeName = i4031[2]
  i4030.m_MethodName = i4031[3]
  i4030.m_Mode = i4031[4]
  i4030.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i4031[5], i4030.m_Arguments)
  i4030.m_CallState = i4031[6]
  return i4030
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i4032 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i4033 = data
  i4032.m_Mode = i4033[0]
  i4032.m_WrapAround = !!i4033[1]
  request.r(i4033[2], i4033[3], 0, i4032, 'm_SelectOnUp')
  request.r(i4033[4], i4033[5], 0, i4032, 'm_SelectOnDown')
  request.r(i4033[6], i4033[7], 0, i4032, 'm_SelectOnLeft')
  request.r(i4033[8], i4033[9], 0, i4032, 'm_SelectOnRight')
  return i4032
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i4034 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i4035 = data
  i4034.m_NormalColor = new pc.Color(i4035[0], i4035[1], i4035[2], i4035[3])
  i4034.m_HighlightedColor = new pc.Color(i4035[4], i4035[5], i4035[6], i4035[7])
  i4034.m_PressedColor = new pc.Color(i4035[8], i4035[9], i4035[10], i4035[11])
  i4034.m_SelectedColor = new pc.Color(i4035[12], i4035[13], i4035[14], i4035[15])
  i4034.m_DisabledColor = new pc.Color(i4035[16], i4035[17], i4035[18], i4035[19])
  i4034.m_ColorMultiplier = i4035[20]
  i4034.m_FadeDuration = i4035[21]
  return i4034
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i4036 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i4037 = data
  request.r(i4037[0], i4037[1], 0, i4036, 'm_HighlightedSprite')
  request.r(i4037[2], i4037[3], 0, i4036, 'm_PressedSprite')
  request.r(i4037[4], i4037[5], 0, i4036, 'm_SelectedSprite')
  request.r(i4037[6], i4037[7], 0, i4036, 'm_DisabledSprite')
  return i4036
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i4038 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i4039 = data
  i4038.m_NormalTrigger = i4039[0]
  i4038.m_HighlightedTrigger = i4039[1]
  i4038.m_PressedTrigger = i4039[2]
  i4038.m_SelectedTrigger = i4039[3]
  i4038.m_DisabledTrigger = i4039[4]
  return i4038
}

Deserializers["_Project.Scripts.CameraRig.UI.ZoomSliderInput"] = function (request, data, root) {
  var i4040 = root || request.c( '_Project.Scripts.CameraRig.UI.ZoomSliderInput' )
  var i4041 = data
  request.r(i4041[0], i4041[1], 0, i4040, 'slider')
  i4040.zoomSmoothFactor = i4041[2]
  return i4040
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i4042 = root || request.c( 'UnityEngine.UI.Button' )
  var i4043 = data
  i4042.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i4043[0], i4042.m_OnClick)
  i4042.m_Navigation = request.d('UnityEngine.UI.Navigation', i4043[1], i4042.m_Navigation)
  i4042.m_Transition = i4043[2]
  i4042.m_Colors = request.d('UnityEngine.UI.ColorBlock', i4043[3], i4042.m_Colors)
  i4042.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i4043[4], i4042.m_SpriteState)
  i4042.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i4043[5], i4042.m_AnimationTriggers)
  i4042.m_Interactable = !!i4043[6]
  request.r(i4043[7], i4043[8], 0, i4042, 'm_TargetGraphic')
  return i4042
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i4044 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i4045 = data
  i4044.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i4045[0], i4044.m_PersistentCalls)
  return i4044
}

Deserializers["N99.Playable.ButtonPressEffect"] = function (request, data, root) {
  var i4046 = root || request.c( 'N99.Playable.ButtonPressEffect' )
  var i4047 = data
  request.r(i4047[0], i4047[1], 0, i4046, 'target')
  i4046.pressedScale = i4047[2]
  i4046.pressDuration = i4047[3]
  i4046.releaseDuration = i4047[4]
  return i4046
}

Deserializers["_Project.Scripts.Palette.UI.PalettePanelController"] = function (request, data, root) {
  var i4048 = root || request.c( '_Project.Scripts.Palette.UI.PalettePanelController' )
  var i4049 = data
  request.r(i4049[0], i4049[1], 0, i4048, 'placement')
  var i4051 = i4049[2]
  var i4050 = new (System.Collections.Generic.List$1(Bridge.ns('_Project.Scripts.Palette.UI.PaletteTab')))
  for(var i = 0; i < i4051.length; i += 1) {
    i4050.add(request.d('_Project.Scripts.Palette.UI.PaletteTab', i4051[i + 0]));
  }
  i4048.tabs = i4050
  request.r(i4049[3], i4049[4], 0, i4048, 'grid')
  i4048.activeTab = i4049[5]
  return i4048
}

Deserializers["_Project.Scripts.Palette.UI.PaletteTab"] = function (request, data, root) {
  var i4054 = root || request.c( '_Project.Scripts.Palette.UI.PaletteTab' )
  var i4055 = data
  i4054.categoryId = i4055[0]
  request.r(i4055[1], i4055[2], 0, i4054, 'tabButton')
  request.r(i4055[3], i4055[4], 0, i4054, 'selectionOutline')
  var i4057 = i4055[5]
  var i4056 = new (System.Collections.Generic.List$1(Bridge.ns('_Project.Scripts.Palette.UI.PaletteCell')))
  for(var i = 0; i < i4057.length; i += 1) {
    i4056.add(request.d('_Project.Scripts.Palette.UI.PaletteCell', i4057[i + 0]));
  }
  i4054.cells = i4056
  return i4054
}

Deserializers["_Project.Scripts.Palette.UI.PaletteCell"] = function (request, data, root) {
  var i4060 = root || request.c( '_Project.Scripts.Palette.UI.PaletteCell' )
  var i4061 = data
  i4060.displayName = i4061[0]
  i4060.kind = i4061[1]
  request.r(i4061[2], i4061[3], 0, i4060, 'prefab')
  request.r(i4061[4], i4061[5], 0, i4060, 'icon')
  request.r(i4061[6], i4061[7], 0, i4060, 'button')
  request.r(i4061[8], i4061[9], 0, i4060, 'selectedOutline')
  request.r(i4061[10], i4061[11], 0, i4060, 'rect')
  return i4060
}

Deserializers["N99.Playable.N99PaletteTools"] = function (request, data, root) {
  var i4062 = root || request.c( 'N99.Playable.N99PaletteTools' )
  var i4063 = data
  request.r(i4063[0], i4063[1], 0, i4062, 'palette')
  request.r(i4063[2], i4063[3], 0, i4062, 'placement')
  request.r(i4063[4], i4063[5], 0, i4062, 'layout')
  request.r(i4063[6], i4063[7], 0, i4062, 'slidingRoot')
  request.r(i4063[8], i4063[9], 0, i4062, 'paletteRoot')
  request.r(i4063[10], i4063[11], 0, i4062, 'toggleButton')
  request.r(i4063[12], i4063[13], 0, i4062, 'modeButton')
  request.r(i4063[14], i4063[15], 0, i4062, 'modeFill')
  var i4065 = i4063[16]
  var i4064 = []
  for(var i = 0; i < i4065.length; i += 2) {
  request.r(i4065[i + 0], i4065[i + 1], 2, i4064, '')
  }
  i4062.inertButtons = i4064
  i4062.slideSeconds = i4063[17]
  i4062.activeFill = new pc.Color(i4063[18], i4063[19], i4063[20], i4063[21])
  request.r(i4063[22], i4063[23], 0, i4062, 'eraseTool')
  request.r(i4063[24], i4063[25], 0, i4062, 'eraseButton')
  request.r(i4063[26], i4063[27], 0, i4062, 'eraseFill')
  request.r(i4063[28], i4063[29], 0, i4062, 'resetButton')
  request.r(i4063[30], i4063[31], 0, i4062, 'ropeTool')
  request.r(i4063[32], i4063[33], 0, i4062, 'ropeButton')
  request.r(i4063[34], i4063[35], 0, i4062, 'ropeFill')
  return i4062
}

Deserializers["UnityEngine.UI.ScrollRect"] = function (request, data, root) {
  var i4068 = root || request.c( 'UnityEngine.UI.ScrollRect' )
  var i4069 = data
  request.r(i4069[0], i4069[1], 0, i4068, 'm_Content')
  i4068.m_Horizontal = !!i4069[2]
  i4068.m_Vertical = !!i4069[3]
  i4068.m_MovementType = i4069[4]
  i4068.m_Elasticity = i4069[5]
  i4068.m_Inertia = !!i4069[6]
  i4068.m_DecelerationRate = i4069[7]
  i4068.m_ScrollSensitivity = i4069[8]
  request.r(i4069[9], i4069[10], 0, i4068, 'm_Viewport')
  request.r(i4069[11], i4069[12], 0, i4068, 'm_HorizontalScrollbar')
  request.r(i4069[13], i4069[14], 0, i4068, 'm_VerticalScrollbar')
  i4068.m_HorizontalScrollbarVisibility = i4069[15]
  i4068.m_VerticalScrollbarVisibility = i4069[16]
  i4068.m_HorizontalScrollbarSpacing = i4069[17]
  i4068.m_VerticalScrollbarSpacing = i4069[18]
  i4068.m_OnValueChanged = request.d('UnityEngine.UI.ScrollRect+ScrollRectEvent', i4069[19], i4068.m_OnValueChanged)
  return i4068
}

Deserializers["UnityEngine.UI.ScrollRect+ScrollRectEvent"] = function (request, data, root) {
  var i4070 = root || request.c( 'UnityEngine.UI.ScrollRect+ScrollRectEvent' )
  var i4071 = data
  i4070.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i4071[0], i4070.m_PersistentCalls)
  return i4070
}

Deserializers["UnityEngine.UI.RectMask2D"] = function (request, data, root) {
  var i4072 = root || request.c( 'UnityEngine.UI.RectMask2D' )
  var i4073 = data
  i4072.m_Padding = new pc.Vec4( i4073[0], i4073[1], i4073[2], i4073[3] )
  i4072.m_Softness = new pc.Vec2( i4073[4], i4073[5] )
  return i4072
}

Deserializers["UnityEngine.UI.VerticalLayoutGroup"] = function (request, data, root) {
  var i4074 = root || request.c( 'UnityEngine.UI.VerticalLayoutGroup' )
  var i4075 = data
  i4074.m_Spacing = i4075[0]
  i4074.m_ChildForceExpandWidth = !!i4075[1]
  i4074.m_ChildForceExpandHeight = !!i4075[2]
  i4074.m_ChildControlWidth = !!i4075[3]
  i4074.m_ChildControlHeight = !!i4075[4]
  i4074.m_ChildScaleWidth = !!i4075[5]
  i4074.m_ChildScaleHeight = !!i4075[6]
  i4074.m_ReverseArrangement = !!i4075[7]
  i4074.m_Padding = UnityEngine.RectOffset.FromPaddings(i4075[8], i4075[9], i4075[10], i4075[11])
  i4074.m_ChildAlignment = i4075[12]
  return i4074
}

Deserializers["UnityEngine.UI.ContentSizeFitter"] = function (request, data, root) {
  var i4076 = root || request.c( 'UnityEngine.UI.ContentSizeFitter' )
  var i4077 = data
  i4076.m_HorizontalFit = i4077[0]
  i4076.m_VerticalFit = i4077[1]
  return i4076
}

Deserializers["UnityEngine.UI.LayoutElement"] = function (request, data, root) {
  var i4078 = root || request.c( 'UnityEngine.UI.LayoutElement' )
  var i4079 = data
  i4078.m_IgnoreLayout = !!i4079[0]
  i4078.m_MinWidth = i4079[1]
  i4078.m_MinHeight = i4079[2]
  i4078.m_PreferredWidth = i4079[3]
  i4078.m_PreferredHeight = i4079[4]
  i4078.m_FlexibleWidth = i4079[5]
  i4078.m_FlexibleHeight = i4079[6]
  i4078.m_LayoutPriority = i4079[7]
  return i4078
}

Deserializers["_Project.Scripts.Interaction.CameraViewObstruction"] = function (request, data, root) {
  var i4080 = root || request.c( '_Project.Scripts.Interaction.CameraViewObstruction' )
  var i4081 = data
  i4080.edge = i4081[0]
  return i4080
}

Deserializers["UnityEngine.UI.Scrollbar"] = function (request, data, root) {
  var i4082 = root || request.c( 'UnityEngine.UI.Scrollbar' )
  var i4083 = data
  request.r(i4083[0], i4083[1], 0, i4082, 'm_HandleRect')
  i4082.m_Direction = i4083[2]
  i4082.m_Value = i4083[3]
  i4082.m_Size = i4083[4]
  i4082.m_NumberOfSteps = i4083[5]
  i4082.m_OnValueChanged = request.d('UnityEngine.UI.Scrollbar+ScrollEvent', i4083[6], i4082.m_OnValueChanged)
  i4082.m_Navigation = request.d('UnityEngine.UI.Navigation', i4083[7], i4082.m_Navigation)
  i4082.m_Transition = i4083[8]
  i4082.m_Colors = request.d('UnityEngine.UI.ColorBlock', i4083[9], i4082.m_Colors)
  i4082.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i4083[10], i4082.m_SpriteState)
  i4082.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i4083[11], i4082.m_AnimationTriggers)
  i4082.m_Interactable = !!i4083[12]
  request.r(i4083[13], i4083[14], 0, i4082, 'm_TargetGraphic')
  return i4082
}

Deserializers["UnityEngine.UI.Scrollbar+ScrollEvent"] = function (request, data, root) {
  var i4084 = root || request.c( 'UnityEngine.UI.Scrollbar+ScrollEvent' )
  var i4085 = data
  i4084.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i4085[0], i4084.m_PersistentCalls)
  return i4084
}

Deserializers["_Project.Scripts.Palette.UI.PaletteItemGridAdapter"] = function (request, data, root) {
  var i4086 = root || request.c( '_Project.Scripts.Palette.UI.PaletteItemGridAdapter' )
  var i4087 = data
  request.r(i4087[0], i4087[1], 0, i4086, 'scroll')
  var i4089 = i4087[2]
  var i4088 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.RectTransform')))
  for(var i = 0; i < i4089.length; i += 2) {
  request.r(i4089[i + 0], i4089[i + 1], 1, i4088, '')
  }
  i4086.cells = i4088
  return i4086
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i4092 = root || request.c( 'UnityEngine.UI.Mask' )
  var i4093 = data
  i4092.m_ShowMaskGraphic = !!i4093[0]
  return i4092
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i4094 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i4095 = data
  i4094.m_Alpha = i4095[0]
  i4094.m_Interactable = !!i4095[1]
  i4094.m_BlocksRaycasts = !!i4095[2]
  i4094.m_IgnoreParentGroups = !!i4095[3]
  i4094.enabled = !!i4095[4]
  return i4094
}

Deserializers["N99.Playable.N99TutorialRunner"] = function (request, data, root) {
  var i4096 = root || request.c( 'N99.Playable.N99TutorialRunner' )
  var i4097 = data
  request.r(i4097[0], i4097[1], 0, i4096, 'onboardingConfig')
  request.r(i4097[2], i4097[3], 0, i4096, 'referenceCanvas')
  request.r(i4097[4], i4097[5], 0, i4096, 'worldCamera')
  request.r(i4097[6], i4097[7], 0, i4096, 'palettePanel')
  request.r(i4097[8], i4097[9], 0, i4096, 'paletteGrid')
  request.r(i4097[10], i4097[11], 0, i4096, 'characterPlacement')
  request.r(i4097[12], i4097[13], 0, i4096, 'pointerGesture')
  request.r(i4097[14], i4097[15], 0, i4096, 'cameraPan')
  return i4096
}

Deserializers["N99.Playable.N99EndgameView"] = function (request, data, root) {
  var i4098 = root || request.c( 'N99.Playable.N99EndgameView' )
  var i4099 = data
  request.r(i4099[0], i4099[1], 0, i4098, 'root')
  request.r(i4099[2], i4099[3], 0, i4098, 'playNowButton')
  request.r(i4099[4], i4099[5], 0, i4098, 'pulseTarget')
  request.r(i4099[6], i4099[7], 0, i4098, 'group')
  request.r(i4099[8], i4099[9], 0, i4098, 'scaler')
  return i4098
}

Deserializers["N99.Playable.N99Playable"] = function (request, data, root) {
  var i4100 = root || request.c( 'N99.Playable.N99Playable' )
  var i4101 = data
  i4100.EndMode = i4101[0]
  i4100.ClickCount = i4101[1]
  i4100.TimeLimit = i4101[2]
  i4100.ShowEndgame = !!i4101[3]
  i4100.EndgameAutoStore = i4101[4]
  request.r(i4101[5], i4101[6], 0, i4100, 'BGM')
  request.r(i4101[7], i4101[8], 0, i4100, 'Background')
  request.r(i4101[9], i4101[10], 0, i4100, 'tutorial')
  request.r(i4101[11], i4101[12], 0, i4100, 'palette')
  request.r(i4101[13], i4101[14], 0, i4100, 'placement')
  request.r(i4101[15], i4101[16], 0, i4100, 'drag')
  request.r(i4101[17], i4101[18], 0, i4100, 'gesture')
  request.r(i4101[19], i4101[20], 0, i4100, 'endgame')
  request.r(i4101[21], i4101[22], 0, i4100, 'backgroundRenderer')
  request.r(i4101[23], i4101[24], 0, i4100, 'sfxSource')
  request.r(i4101[25], i4101[26], 0, i4100, 'musicSource')
  request.r(i4101[27], i4101[28], 0, i4100, 'clickSound')
  i4100.clickVolume = i4101[29]
  request.r(i4101[30], i4101[31], 0, i4100, 'impactSound')
  i4100.impactVolume = i4101[32]
  return i4100
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i4102 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i4103 = data
  i4102.ambientIntensity = i4103[0]
  i4102.reflectionIntensity = i4103[1]
  i4102.ambientMode = i4103[2]
  i4102.ambientLight = new pc.Color(i4103[3], i4103[4], i4103[5], i4103[6])
  i4102.ambientSkyColor = new pc.Color(i4103[7], i4103[8], i4103[9], i4103[10])
  i4102.ambientGroundColor = new pc.Color(i4103[11], i4103[12], i4103[13], i4103[14])
  i4102.ambientEquatorColor = new pc.Color(i4103[15], i4103[16], i4103[17], i4103[18])
  i4102.fogColor = new pc.Color(i4103[19], i4103[20], i4103[21], i4103[22])
  i4102.fogEndDistance = i4103[23]
  i4102.fogStartDistance = i4103[24]
  i4102.fogDensity = i4103[25]
  i4102.fog = !!i4103[26]
  request.r(i4103[27], i4103[28], 0, i4102, 'skybox')
  i4102.fogMode = i4103[29]
  var i4105 = i4103[30]
  var i4104 = []
  for(var i = 0; i < i4105.length; i += 1) {
    i4104.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i4105[i + 0]) );
  }
  i4102.lightmaps = i4104
  i4102.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i4103[31], i4102.lightProbes)
  i4102.lightmapsMode = i4103[32]
  i4102.mixedBakeMode = i4103[33]
  i4102.environmentLightingMode = i4103[34]
  i4102.ambientProbe = new pc.SphericalHarmonicsL2(i4103[35])
  request.r(i4103[36], i4103[37], 0, i4102, 'customReflection')
  request.r(i4103[38], i4103[39], 0, i4102, 'defaultReflection')
  i4102.defaultReflectionMode = i4103[40]
  i4102.defaultReflectionResolution = i4103[41]
  i4102.sunLightObjectId = i4103[42]
  i4102.pixelLightCount = i4103[43]
  i4102.defaultReflectionHDR = !!i4103[44]
  i4102.hasLightDataAsset = !!i4103[45]
  i4102.hasManualGenerate = !!i4103[46]
  return i4102
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i4108 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i4109 = data
  request.r(i4109[0], i4109[1], 0, i4108, 'lightmapColor')
  request.r(i4109[2], i4109[3], 0, i4108, 'lightmapDirection')
  request.r(i4109[4], i4109[5], 0, i4108, 'shadowMask')
  return i4108
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i4110 = root || new UnityEngine.LightProbes()
  var i4111 = data
  return i4110
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.PhysicsMaterial2D"] = function (request, data, root) {
  var i4116 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.PhysicsMaterial2D' )
  var i4117 = data
  i4116.name = i4117[0]
  i4116.bounciness = i4117[1]
  i4116.friction = i4117[2]
  return i4116
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i4118 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i4119 = data
  var i4121 = i4119[0]
  var i4120 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i4121.length; i += 1) {
    i4120.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i4121[i + 0]));
  }
  i4118.ShaderCompilationErrors = i4120
  i4118.name = i4119[1]
  i4118.guid = i4119[2]
  var i4123 = i4119[3]
  var i4122 = []
  for(var i = 0; i < i4123.length; i += 1) {
    i4122.push( i4123[i + 0] );
  }
  i4118.shaderDefinedKeywords = i4122
  var i4125 = i4119[4]
  var i4124 = []
  for(var i = 0; i < i4125.length; i += 1) {
    i4124.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i4125[i + 0]) );
  }
  i4118.passes = i4124
  var i4127 = i4119[5]
  var i4126 = []
  for(var i = 0; i < i4127.length; i += 1) {
    i4126.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i4127[i + 0]) );
  }
  i4118.usePasses = i4126
  var i4129 = i4119[6]
  var i4128 = []
  for(var i = 0; i < i4129.length; i += 1) {
    i4128.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i4129[i + 0]) );
  }
  i4118.defaultParameterValues = i4128
  request.r(i4119[7], i4119[8], 0, i4118, 'unityFallbackShader')
  i4118.readDepth = !!i4119[9]
  i4118.hasDepthOnlyPass = !!i4119[10]
  i4118.isCreatedByShaderGraph = !!i4119[11]
  i4118.disableBatching = !!i4119[12]
  i4118.compiled = !!i4119[13]
  return i4118
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i4132 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i4133 = data
  i4132.shaderName = i4133[0]
  i4132.errorMessage = i4133[1]
  return i4132
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i4138 = root || new pc.UnityShaderPass()
  var i4139 = data
  i4138.id = i4139[0]
  i4138.subShaderIndex = i4139[1]
  i4138.name = i4139[2]
  i4138.passType = i4139[3]
  i4138.grabPassTextureName = i4139[4]
  i4138.usePass = !!i4139[5]
  i4138.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i4139[6], i4138.zTest)
  i4138.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i4139[7], i4138.zWrite)
  i4138.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i4139[8], i4138.culling)
  i4138.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i4139[9], i4138.blending)
  i4138.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i4139[10], i4138.alphaBlending)
  i4138.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i4139[11], i4138.colorWriteMask)
  i4138.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i4139[12], i4138.offsetUnits)
  i4138.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i4139[13], i4138.offsetFactor)
  i4138.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i4139[14], i4138.stencilRef)
  i4138.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i4139[15], i4138.stencilReadMask)
  i4138.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i4139[16], i4138.stencilWriteMask)
  i4138.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i4139[17], i4138.stencilOp)
  i4138.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i4139[18], i4138.stencilOpFront)
  i4138.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i4139[19], i4138.stencilOpBack)
  var i4141 = i4139[20]
  var i4140 = []
  for(var i = 0; i < i4141.length; i += 1) {
    i4140.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i4141[i + 0]) );
  }
  i4138.tags = i4140
  var i4143 = i4139[21]
  var i4142 = []
  for(var i = 0; i < i4143.length; i += 1) {
    i4142.push( i4143[i + 0] );
  }
  i4138.passDefinedKeywords = i4142
  var i4145 = i4139[22]
  var i4144 = []
  for(var i = 0; i < i4145.length; i += 1) {
    i4144.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i4145[i + 0]) );
  }
  i4138.passDefinedKeywordGroups = i4144
  var i4147 = i4139[23]
  var i4146 = []
  for(var i = 0; i < i4147.length; i += 1) {
    i4146.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i4147[i + 0]) );
  }
  i4138.variants = i4146
  var i4149 = i4139[24]
  var i4148 = []
  for(var i = 0; i < i4149.length; i += 1) {
    i4148.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i4149[i + 0]) );
  }
  i4138.excludedVariants = i4148
  i4138.hasDepthReader = !!i4139[25]
  return i4138
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i4150 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i4151 = data
  i4150.val = i4151[0]
  i4150.name = i4151[1]
  return i4150
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i4152 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i4153 = data
  i4152.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i4153[0], i4152.src)
  i4152.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i4153[1], i4152.dst)
  i4152.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i4153[2], i4152.op)
  return i4152
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i4154 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i4155 = data
  i4154.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i4155[0], i4154.pass)
  i4154.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i4155[1], i4154.fail)
  i4154.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i4155[2], i4154.zFail)
  i4154.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i4155[3], i4154.comp)
  return i4154
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i4158 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i4159 = data
  i4158.name = i4159[0]
  i4158.value = i4159[1]
  return i4158
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i4162 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i4163 = data
  var i4165 = i4163[0]
  var i4164 = []
  for(var i = 0; i < i4165.length; i += 1) {
    i4164.push( i4165[i + 0] );
  }
  i4162.keywords = i4164
  i4162.hasDiscard = !!i4163[1]
  return i4162
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i4168 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i4169 = data
  i4168.passId = i4169[0]
  i4168.subShaderIndex = i4169[1]
  var i4171 = i4169[2]
  var i4170 = []
  for(var i = 0; i < i4171.length; i += 1) {
    i4170.push( i4171[i + 0] );
  }
  i4168.keywords = i4170
  i4168.vertexProgram = i4169[3]
  i4168.fragmentProgram = i4169[4]
  i4168.exportedForWebGl2 = !!i4169[5]
  i4168.readDepth = !!i4169[6]
  return i4168
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i4174 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i4175 = data
  request.r(i4175[0], i4175[1], 0, i4174, 'shader')
  i4174.pass = i4175[2]
  return i4174
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i4178 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i4179 = data
  i4178.name = i4179[0]
  i4178.type = i4179[1]
  i4178.value = new pc.Vec4( i4179[2], i4179[3], i4179[4], i4179[5] )
  i4178.textureValue = i4179[6]
  i4178.shaderPropertyFlag = i4179[7]
  return i4178
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i4180 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i4181 = data
  i4180.name = i4181[0]
  request.r(i4181[1], i4181[2], 0, i4180, 'texture')
  i4180.aabb = i4181[3]
  i4180.vertices = i4181[4]
  i4180.triangles = i4181[5]
  i4180.textureRect = UnityEngine.Rect.MinMaxRect(i4181[6], i4181[7], i4181[8], i4181[9])
  i4180.packedRect = UnityEngine.Rect.MinMaxRect(i4181[10], i4181[11], i4181[12], i4181[13])
  i4180.border = new pc.Vec4( i4181[14], i4181[15], i4181[16], i4181[17] )
  i4180.transparency = i4181[18]
  i4180.bounds = i4181[19]
  i4180.pixelsPerUnit = i4181[20]
  i4180.textureWidth = i4181[21]
  i4180.textureHeight = i4181[22]
  i4180.nativeSize = new pc.Vec2( i4181[23], i4181[24] )
  i4180.pivot = new pc.Vec2( i4181[25], i4181[26] )
  i4180.textureRectOffset = new pc.Vec2( i4181[27], i4181[28] )
  return i4180
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i4182 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i4183 = data
  i4182.name = i4183[0]
  return i4182
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i4184 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i4185 = data
  i4184.name = i4185[0]
  i4184.wrapMode = i4185[1]
  i4184.isLooping = !!i4185[2]
  i4184.length = i4185[3]
  var i4187 = i4185[4]
  var i4186 = []
  for(var i = 0; i < i4187.length; i += 1) {
    i4186.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i4187[i + 0]) );
  }
  i4184.curves = i4186
  var i4189 = i4185[5]
  var i4188 = []
  for(var i = 0; i < i4189.length; i += 1) {
    i4188.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i4189[i + 0]) );
  }
  i4184.events = i4188
  i4184.halfPrecision = !!i4185[6]
  i4184._frameRate = i4185[7]
  i4184.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i4185[8], i4184.localBounds)
  i4184.hasMuscleCurves = !!i4185[9]
  var i4191 = i4185[10]
  var i4190 = []
  for(var i = 0; i < i4191.length; i += 1) {
    i4190.push( i4191[i + 0] );
  }
  i4184.clipMuscleConstant = i4190
  i4184.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i4185[11], i4184.clipBindingConstant)
  return i4184
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i4194 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i4195 = data
  i4194.path = i4195[0]
  i4194.hash = i4195[1]
  i4194.componentType = i4195[2]
  i4194.property = i4195[3]
  i4194.keys = i4195[4]
  var i4197 = i4195[5]
  var i4196 = []
  for(var i = 0; i < i4197.length; i += 1) {
    i4196.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i4197[i + 0]) );
  }
  i4194.objectReferenceKeys = i4196
  return i4194
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i4200 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i4201 = data
  i4200.time = i4201[0]
  request.r(i4201[1], i4201[2], 0, i4200, 'value')
  return i4200
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i4204 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i4205 = data
  i4204.functionName = i4205[0]
  i4204.floatParameter = i4205[1]
  i4204.intParameter = i4205[2]
  i4204.stringParameter = i4205[3]
  request.r(i4205[4], i4205[5], 0, i4204, 'objectReferenceParameter')
  i4204.time = i4205[6]
  return i4204
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i4206 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i4207 = data
  i4206.center = new pc.Vec3( i4207[0], i4207[1], i4207[2] )
  i4206.extends = new pc.Vec3( i4207[3], i4207[4], i4207[5] )
  return i4206
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i4210 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i4211 = data
  var i4213 = i4211[0]
  var i4212 = []
  for(var i = 0; i < i4213.length; i += 1) {
    i4212.push( i4213[i + 0] );
  }
  i4210.genericBindings = i4212
  var i4215 = i4211[1]
  var i4214 = []
  for(var i = 0; i < i4215.length; i += 1) {
    i4214.push( i4215[i + 0] );
  }
  i4210.pptrCurveMapping = i4214
  return i4210
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i4216 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i4217 = data
  i4216.name = i4217[0]
  i4216.ascent = i4217[1]
  i4216.originalLineHeight = i4217[2]
  i4216.fontSize = i4217[3]
  var i4219 = i4217[4]
  var i4218 = []
  for(var i = 0; i < i4219.length; i += 1) {
    i4218.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i4219[i + 0]) );
  }
  i4216.characterInfo = i4218
  request.r(i4217[5], i4217[6], 0, i4216, 'texture')
  i4216.originalFontSize = i4217[7]
  return i4216
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i4222 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i4223 = data
  i4222.index = i4223[0]
  i4222.advance = i4223[1]
  i4222.bearing = i4223[2]
  i4222.glyphWidth = i4223[3]
  i4222.glyphHeight = i4223[4]
  i4222.minX = i4223[5]
  i4222.maxX = i4223[6]
  i4222.minY = i4223[7]
  i4222.maxY = i4223[8]
  i4222.uvBottomLeftX = i4223[9]
  i4222.uvBottomLeftY = i4223[10]
  i4222.uvBottomRightX = i4223[11]
  i4222.uvBottomRightY = i4223[12]
  i4222.uvTopLeftX = i4223[13]
  i4222.uvTopLeftY = i4223[14]
  i4222.uvTopRightX = i4223[15]
  i4222.uvTopRightY = i4223[16]
  return i4222
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i4224 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i4225 = data
  i4224.name = i4225[0]
  var i4227 = i4225[1]
  var i4226 = []
  for(var i = 0; i < i4227.length; i += 1) {
    i4226.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i4227[i + 0]) );
  }
  i4224.layers = i4226
  var i4229 = i4225[2]
  var i4228 = []
  for(var i = 0; i < i4229.length; i += 1) {
    i4228.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i4229[i + 0]) );
  }
  i4224.parameters = i4228
  i4224.animationClips = i4225[3]
  i4224.avatarUnsupported = i4225[4]
  return i4224
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i4232 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i4233 = data
  i4232.name = i4233[0]
  i4232.defaultWeight = i4233[1]
  i4232.blendingMode = i4233[2]
  i4232.avatarMask = i4233[3]
  i4232.syncedLayerIndex = i4233[4]
  i4232.syncedLayerAffectsTiming = !!i4233[5]
  i4232.syncedLayers = i4233[6]
  i4232.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i4233[7], i4232.stateMachine)
  return i4232
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i4234 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i4235 = data
  i4234.id = i4235[0]
  i4234.name = i4235[1]
  i4234.path = i4235[2]
  var i4237 = i4235[3]
  var i4236 = []
  for(var i = 0; i < i4237.length; i += 1) {
    i4236.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i4237[i + 0]) );
  }
  i4234.states = i4236
  var i4239 = i4235[4]
  var i4238 = []
  for(var i = 0; i < i4239.length; i += 1) {
    i4238.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i4239[i + 0]) );
  }
  i4234.machines = i4238
  var i4241 = i4235[5]
  var i4240 = []
  for(var i = 0; i < i4241.length; i += 1) {
    i4240.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i4241[i + 0]) );
  }
  i4234.entryStateTransitions = i4240
  var i4243 = i4235[6]
  var i4242 = []
  for(var i = 0; i < i4243.length; i += 1) {
    i4242.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i4243[i + 0]) );
  }
  i4234.exitStateTransitions = i4242
  var i4245 = i4235[7]
  var i4244 = []
  for(var i = 0; i < i4245.length; i += 1) {
    i4244.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i4245[i + 0]) );
  }
  i4234.anyStateTransitions = i4244
  i4234.defaultStateId = i4235[8]
  return i4234
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i4248 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i4249 = data
  i4248.id = i4249[0]
  i4248.name = i4249[1]
  i4248.cycleOffset = i4249[2]
  i4248.cycleOffsetParameter = i4249[3]
  i4248.cycleOffsetParameterActive = !!i4249[4]
  i4248.mirror = !!i4249[5]
  i4248.mirrorParameter = i4249[6]
  i4248.mirrorParameterActive = !!i4249[7]
  i4248.motionId = i4249[8]
  i4248.nameHash = i4249[9]
  i4248.fullPathHash = i4249[10]
  i4248.speed = i4249[11]
  i4248.speedParameter = i4249[12]
  i4248.speedParameterActive = !!i4249[13]
  i4248.tag = i4249[14]
  i4248.tagHash = i4249[15]
  i4248.writeDefaultValues = !!i4249[16]
  var i4251 = i4249[17]
  var i4250 = []
  for(var i = 0; i < i4251.length; i += 2) {
  request.r(i4251[i + 0], i4251[i + 1], 2, i4250, '')
  }
  i4248.behaviours = i4250
  var i4253 = i4249[18]
  var i4252 = []
  for(var i = 0; i < i4253.length; i += 1) {
    i4252.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i4253[i + 0]) );
  }
  i4248.transitions = i4252
  return i4248
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i4258 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i4259 = data
  i4258.fullPath = i4259[0]
  i4258.canTransitionToSelf = !!i4259[1]
  i4258.duration = i4259[2]
  i4258.exitTime = i4259[3]
  i4258.hasExitTime = !!i4259[4]
  i4258.hasFixedDuration = !!i4259[5]
  i4258.interruptionSource = i4259[6]
  i4258.offset = i4259[7]
  i4258.orderedInterruption = !!i4259[8]
  i4258.destinationStateId = i4259[9]
  i4258.isExit = !!i4259[10]
  i4258.mute = !!i4259[11]
  i4258.solo = !!i4259[12]
  var i4261 = i4259[13]
  var i4260 = []
  for(var i = 0; i < i4261.length; i += 1) {
    i4260.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i4261[i + 0]) );
  }
  i4258.conditions = i4260
  return i4258
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i4264 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i4265 = data
  i4264.mode = i4265[0]
  i4264.parameter = i4265[1]
  i4264.threshold = i4265[2]
  return i4264
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i4270 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i4271 = data
  i4270.destinationStateId = i4271[0]
  i4270.isExit = !!i4271[1]
  i4270.mute = !!i4271[2]
  i4270.solo = !!i4271[3]
  var i4273 = i4271[4]
  var i4272 = []
  for(var i = 0; i < i4273.length; i += 1) {
    i4272.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i4273[i + 0]) );
  }
  i4270.conditions = i4272
  return i4270
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i4276 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i4277 = data
  i4276.defaultBool = !!i4277[0]
  i4276.defaultFloat = i4277[1]
  i4276.defaultInt = i4277[2]
  i4276.name = i4277[3]
  i4276.nameHash = i4277[4]
  i4276.type = i4277[5]
  return i4276
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i4278 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i4279 = data
  i4278.name = i4279[0]
  i4278.bytes64 = i4279[1]
  i4278.data = i4279[2]
  return i4278
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i4280 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i4281 = data
  i4280.normalStyle = i4281[0]
  i4280.normalSpacingOffset = i4281[1]
  i4280.boldStyle = i4281[2]
  i4280.boldSpacing = i4281[3]
  i4280.italicStyle = i4281[4]
  i4280.tabSize = i4281[5]
  request.r(i4281[6], i4281[7], 0, i4280, 'atlas')
  i4280.m_SourceFontFileGUID = i4281[8]
  i4280.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i4281[9], i4280.m_CreationSettings)
  request.r(i4281[10], i4281[11], 0, i4280, 'm_SourceFontFile')
  i4280.m_SourceFontFilePath = i4281[12]
  i4280.m_AtlasPopulationMode = i4281[13]
  i4280.InternalDynamicOS = !!i4281[14]
  var i4283 = i4281[15]
  var i4282 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i4283.length; i += 1) {
    i4282.add(request.d('UnityEngine.TextCore.Glyph', i4283[i + 0]));
  }
  i4280.m_GlyphTable = i4282
  var i4285 = i4281[16]
  var i4284 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i4285.length; i += 1) {
    i4284.add(request.d('TMPro.TMP_Character', i4285[i + 0]));
  }
  i4280.m_CharacterTable = i4284
  var i4287 = i4281[17]
  var i4286 = []
  for(var i = 0; i < i4287.length; i += 2) {
  request.r(i4287[i + 0], i4287[i + 1], 2, i4286, '')
  }
  i4280.m_AtlasTextures = i4286
  i4280.m_AtlasTextureIndex = i4281[18]
  i4280.m_IsMultiAtlasTexturesEnabled = !!i4281[19]
  i4280.m_GetFontFeatures = !!i4281[20]
  i4280.m_ClearDynamicDataOnBuild = !!i4281[21]
  i4280.m_AtlasWidth = i4281[22]
  i4280.m_AtlasHeight = i4281[23]
  i4280.m_AtlasPadding = i4281[24]
  i4280.m_AtlasRenderMode = i4281[25]
  var i4289 = i4281[26]
  var i4288 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i4289.length; i += 1) {
    i4288.add(request.d('UnityEngine.TextCore.GlyphRect', i4289[i + 0]));
  }
  i4280.m_UsedGlyphRects = i4288
  var i4291 = i4281[27]
  var i4290 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i4291.length; i += 1) {
    i4290.add(request.d('UnityEngine.TextCore.GlyphRect', i4291[i + 0]));
  }
  i4280.m_FreeGlyphRects = i4290
  i4280.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i4281[28], i4280.m_FontFeatureTable)
  i4280.m_ShouldReimportFontFeatures = !!i4281[29]
  var i4293 = i4281[30]
  var i4292 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i4293.length; i += 2) {
  request.r(i4293[i + 0], i4293[i + 1], 1, i4292, '')
  }
  i4280.m_FallbackFontAssetTable = i4292
  var i4295 = i4281[31]
  var i4294 = []
  for(var i = 0; i < i4295.length; i += 1) {
    i4294.push( request.d('TMPro.TMP_FontWeightPair', i4295[i + 0]) );
  }
  i4280.m_FontWeightTable = i4294
  var i4297 = i4281[32]
  var i4296 = []
  for(var i = 0; i < i4297.length; i += 1) {
    i4296.push( request.d('TMPro.TMP_FontWeightPair', i4297[i + 0]) );
  }
  i4280.fontWeights = i4296
  i4280.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i4281[33], i4280.m_fontInfo)
  var i4299 = i4281[34]
  var i4298 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i4299.length; i += 1) {
    i4298.add(request.d('TMPro.TMP_Glyph', i4299[i + 0]));
  }
  i4280.m_glyphInfoList = i4298
  i4280.m_KerningTable = request.d('TMPro.KerningTable', i4281[35], i4280.m_KerningTable)
  var i4301 = i4281[36]
  var i4300 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i4301.length; i += 2) {
  request.r(i4301[i + 0], i4301[i + 1], 1, i4300, '')
  }
  i4280.fallbackFontAssets = i4300
  i4280.m_Version = i4281[37]
  i4280.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i4281[38], i4280.m_FaceInfo)
  request.r(i4281[39], i4281[40], 0, i4280, 'm_Material')
  return i4280
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i4302 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i4303 = data
  i4302.sourceFontFileName = i4303[0]
  i4302.sourceFontFileGUID = i4303[1]
  i4302.faceIndex = i4303[2]
  i4302.pointSizeSamplingMode = i4303[3]
  i4302.pointSize = i4303[4]
  i4302.padding = i4303[5]
  i4302.paddingMode = i4303[6]
  i4302.packingMode = i4303[7]
  i4302.atlasWidth = i4303[8]
  i4302.atlasHeight = i4303[9]
  i4302.characterSetSelectionMode = i4303[10]
  i4302.characterSequence = i4303[11]
  i4302.referencedFontAssetGUID = i4303[12]
  i4302.referencedTextAssetGUID = i4303[13]
  i4302.fontStyle = i4303[14]
  i4302.fontStyleModifier = i4303[15]
  i4302.renderMode = i4303[16]
  i4302.includeFontFeatures = !!i4303[17]
  return i4302
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i4306 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i4307 = data
  i4306.m_Index = i4307[0]
  i4306.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i4307[1], i4306.m_Metrics)
  i4306.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i4307[2], i4306.m_GlyphRect)
  i4306.m_Scale = i4307[3]
  i4306.m_AtlasIndex = i4307[4]
  i4306.m_ClassDefinitionType = i4307[5]
  return i4306
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i4308 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i4309 = data
  i4308.m_Width = i4309[0]
  i4308.m_Height = i4309[1]
  i4308.m_HorizontalBearingX = i4309[2]
  i4308.m_HorizontalBearingY = i4309[3]
  i4308.m_HorizontalAdvance = i4309[4]
  return i4308
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i4310 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i4311 = data
  i4310.m_X = i4311[0]
  i4310.m_Y = i4311[1]
  i4310.m_Width = i4311[2]
  i4310.m_Height = i4311[3]
  return i4310
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i4314 = root || request.c( 'TMPro.TMP_Character' )
  var i4315 = data
  i4314.m_ElementType = i4315[0]
  i4314.m_Unicode = i4315[1]
  i4314.m_GlyphIndex = i4315[2]
  i4314.m_Scale = i4315[3]
  return i4314
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i4320 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i4321 = data
  var i4323 = i4321[0]
  var i4322 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i4323.length; i += 1) {
    i4322.add(request.d('TMPro.MultipleSubstitutionRecord', i4323[i + 0]));
  }
  i4320.m_MultipleSubstitutionRecords = i4322
  var i4325 = i4321[1]
  var i4324 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i4325.length; i += 1) {
    i4324.add(request.d('TMPro.LigatureSubstitutionRecord', i4325[i + 0]));
  }
  i4320.m_LigatureSubstitutionRecords = i4324
  var i4327 = i4321[2]
  var i4326 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i4327.length; i += 1) {
    i4326.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i4327[i + 0]));
  }
  i4320.m_GlyphPairAdjustmentRecords = i4326
  var i4329 = i4321[3]
  var i4328 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i4329.length; i += 1) {
    i4328.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i4329[i + 0]));
  }
  i4320.m_MarkToBaseAdjustmentRecords = i4328
  var i4331 = i4321[4]
  var i4330 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i4331.length; i += 1) {
    i4330.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i4331[i + 0]));
  }
  i4320.m_MarkToMarkAdjustmentRecords = i4330
  return i4320
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i4334 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i4335 = data
  i4334.m_TargetGlyphID = i4335[0]
  i4334.m_SubstituteGlyphIDs = i4335[1]
  return i4334
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i4338 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i4339 = data
  i4338.m_ComponentGlyphIDs = i4339[0]
  i4338.m_LigatureGlyphID = i4339[1]
  return i4338
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i4342 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i4343 = data
  i4342.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i4343[0], i4342.m_FirstAdjustmentRecord)
  i4342.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i4343[1], i4342.m_SecondAdjustmentRecord)
  i4342.m_FeatureLookupFlags = i4343[2]
  return i4342
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i4346 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i4347 = data
  i4346.m_BaseGlyphID = i4347[0]
  i4346.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i4347[1], i4346.m_BaseGlyphAnchorPoint)
  i4346.m_MarkGlyphID = i4347[2]
  i4346.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i4347[3], i4346.m_MarkPositionAdjustment)
  return i4346
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i4350 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i4351 = data
  i4350.m_BaseMarkGlyphID = i4351[0]
  i4350.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i4351[1], i4350.m_BaseMarkGlyphAnchorPoint)
  i4350.m_CombiningMarkGlyphID = i4351[2]
  i4350.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i4351[3], i4350.m_CombiningMarkPositionAdjustment)
  return i4350
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i4356 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i4357 = data
  request.r(i4357[0], i4357[1], 0, i4356, 'regularTypeface')
  request.r(i4357[2], i4357[3], 0, i4356, 'italicTypeface')
  return i4356
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i4358 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i4359 = data
  i4358.Name = i4359[0]
  i4358.PointSize = i4359[1]
  i4358.Scale = i4359[2]
  i4358.CharacterCount = i4359[3]
  i4358.LineHeight = i4359[4]
  i4358.Baseline = i4359[5]
  i4358.Ascender = i4359[6]
  i4358.CapHeight = i4359[7]
  i4358.Descender = i4359[8]
  i4358.CenterLine = i4359[9]
  i4358.SuperscriptOffset = i4359[10]
  i4358.SubscriptOffset = i4359[11]
  i4358.SubSize = i4359[12]
  i4358.Underline = i4359[13]
  i4358.UnderlineThickness = i4359[14]
  i4358.strikethrough = i4359[15]
  i4358.strikethroughThickness = i4359[16]
  i4358.TabWidth = i4359[17]
  i4358.Padding = i4359[18]
  i4358.AtlasWidth = i4359[19]
  i4358.AtlasHeight = i4359[20]
  return i4358
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i4362 = root || request.c( 'TMPro.TMP_Glyph' )
  var i4363 = data
  i4362.id = i4363[0]
  i4362.x = i4363[1]
  i4362.y = i4363[2]
  i4362.width = i4363[3]
  i4362.height = i4363[4]
  i4362.xOffset = i4363[5]
  i4362.yOffset = i4363[6]
  i4362.xAdvance = i4363[7]
  i4362.scale = i4363[8]
  return i4362
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i4364 = root || request.c( 'TMPro.KerningTable' )
  var i4365 = data
  var i4367 = i4365[0]
  var i4366 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i4367.length; i += 1) {
    i4366.add(request.d('TMPro.KerningPair', i4367[i + 0]));
  }
  i4364.kerningPairs = i4366
  return i4364
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i4370 = root || request.c( 'TMPro.KerningPair' )
  var i4371 = data
  i4370.xOffset = i4371[0]
  i4370.m_FirstGlyph = i4371[1]
  i4370.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i4371[2], i4370.m_FirstGlyphAdjustments)
  i4370.m_SecondGlyph = i4371[3]
  i4370.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i4371[4], i4370.m_SecondGlyphAdjustments)
  i4370.m_IgnoreSpacingAdjustments = !!i4371[5]
  return i4370
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i4372 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i4373 = data
  i4372.m_FaceIndex = i4373[0]
  i4372.m_FamilyName = i4373[1]
  i4372.m_StyleName = i4373[2]
  i4372.m_PointSize = i4373[3]
  i4372.m_Scale = i4373[4]
  i4372.m_UnitsPerEM = i4373[5]
  i4372.m_LineHeight = i4373[6]
  i4372.m_AscentLine = i4373[7]
  i4372.m_CapLine = i4373[8]
  i4372.m_MeanLine = i4373[9]
  i4372.m_Baseline = i4373[10]
  i4372.m_DescentLine = i4373[11]
  i4372.m_SuperscriptOffset = i4373[12]
  i4372.m_SuperscriptSize = i4373[13]
  i4372.m_SubscriptOffset = i4373[14]
  i4372.m_SubscriptSize = i4373[15]
  i4372.m_UnderlineOffset = i4373[16]
  i4372.m_UnderlineThickness = i4373[17]
  i4372.m_StrikethroughOffset = i4373[18]
  i4372.m_StrikethroughThickness = i4373[19]
  i4372.m_TabWidth = i4373[20]
  return i4372
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i4374 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i4375 = data
  i4374.m_GlyphIndex = i4375[0]
  i4374.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i4375[1], i4374.m_GlyphValueRecord)
  return i4374
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i4376 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i4377 = data
  i4376.m_XPlacement = i4377[0]
  i4376.m_YPlacement = i4377[1]
  i4376.m_XAdvance = i4377[2]
  i4376.m_YAdvance = i4377[3]
  return i4376
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i4378 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i4379 = data
  i4378.m_XCoordinate = i4379[0]
  i4378.m_YCoordinate = i4379[1]
  return i4378
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i4380 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i4381 = data
  i4380.m_XPositionAdjustment = i4381[0]
  i4380.m_YPositionAdjustment = i4381[1]
  return i4380
}

Deserializers["Sandbox.Ragdoll.RagdollConfig"] = function (request, data, root) {
  var i4382 = root || request.c( 'Sandbox.Ragdoll.RagdollConfig' )
  var i4383 = data
  i4382.MaxBalanceGain = i4383[0]
  i4382.BalanceGainRamp = i4383[1]
  i4382.SleepTiltTolerance = i4383[2]
  i4382.SpawnLimbTorque = i4383[3]
  i4382.GravityScale = i4383[4]
  i4382.NeckAngleMin = i4383[5]
  i4382.NeckAngleMax = i4383[6]
  i4382.LegAngleLimit = i4383[7]
  return i4382
}

Deserializers["Sandbox.Character.CharacterImpactConfig"] = function (request, data, root) {
  var i4384 = root || request.c( 'Sandbox.Character.CharacterImpactConfig' )
  var i4385 = data
  i4384.MinTorsoImpulse = i4385[0]
  i4384.CooldownSeconds = i4385[1]
  return i4384
}

Deserializers["Sandbox.Character.CharacterRoster"] = function (request, data, root) {
  var i4386 = root || request.c( 'Sandbox.Character.CharacterRoster' )
  var i4387 = data
  var i4389 = i4387[0]
  var i4388 = new (System.Collections.Generic.List$1(Bridge.ns('Sandbox.Character.CharacterRoster+Entry')))
  for(var i = 0; i < i4389.length; i += 1) {
    i4388.add(request.d('Sandbox.Character.CharacterRoster+Entry', i4389[i + 0]));
  }
  i4386.Entries = i4388
  return i4386
}

Deserializers["Sandbox.Character.CharacterRoster+Entry"] = function (request, data, root) {
  var i4392 = root || request.c( 'Sandbox.Character.CharacterRoster+Entry' )
  var i4393 = data
  i4392.VariantId = i4393[0]
  request.r(i4393[1], i4393[2], 0, i4392, 'HumanPrefab')
  request.r(i4393[3], i4393[4], 0, i4392, 'ZombiePrefab')
  return i4392
}

Deserializers["_Project.Scripts.Tutorial.Config.TutorialConfig"] = function (request, data, root) {
  var i4394 = root || request.c( '_Project.Scripts.Tutorial.Config.TutorialConfig' )
  var i4395 = data
  i4394.tutorialId = i4395[0]
  i4394.savePolicy = i4395[1]
  request.r(i4395[2], i4395[3], 0, i4394, 'panelPrefab')
  i4394.canvasSortingOrder = i4395[4]
  i4394.shouldBlockInput = !!i4395[5]
  i4394.blockerColor = new pc.Color(i4395[6], i4395[7], i4395[8], i4395[9])
  request.r(i4395[10], i4395[11], 0, i4394, 'holeCircleSprite')
  i4394.dimColor = new pc.Color(i4395[12], i4395[13], i4395[14], i4395[15])
  var i4397 = i4395[16]
  var i4396 = new (System.Collections.Generic.List$1(Bridge.ns('_Project.Scripts.Tutorial.Config.TutorialStepConfig')))
  for(var i = 0; i < i4397.length; i += 1) {
    i4396.add(request.d('_Project.Scripts.Tutorial.Config.TutorialStepConfig', i4397[i + 0]));
  }
  i4394.steps = i4396
  return i4394
}

Deserializers["_Project.Scripts.Tutorial.Config.TutorialStepConfig"] = function (request, data, root) {
  var i4400 = root || request.c( '_Project.Scripts.Tutorial.Config.TutorialStepConfig' )
  var i4401 = data
  i4400.instructionText = i4401[0]
  i4400.handGesture = i4401[1]
  i4400.handDragOffset = new pc.Vec2( i4401[2], i4401[3] )
  i4400.holePadding = new pc.Vec2( i4401[4], i4401[5] )
  i4400.holeWorldSize = new pc.Vec2( i4401[6], i4401[7] )
  i4400.worldPoint = new pc.Vec2( i4401[8], i4401[9] )
  i4400.shouldDimBackground = !!i4401[10]
  i4400.isHoleCircular = !!i4401[11]
  i4400.analyticsId = i4401[12]
  return i4400
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i4402 = root || request.c( 'TMPro.TMP_Settings' )
  var i4403 = data
  i4402.assetVersion = i4403[0]
  i4402.m_TextWrappingMode = i4403[1]
  i4402.m_enableKerning = !!i4403[2]
  var i4405 = i4403[3]
  var i4404 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i4405.length; i += 1) {
    i4404.add(i4405[i + 0]);
  }
  i4402.m_ActiveFontFeatures = i4404
  i4402.m_enableExtraPadding = !!i4403[4]
  i4402.m_enableTintAllSprites = !!i4403[5]
  i4402.m_enableParseEscapeCharacters = !!i4403[6]
  i4402.m_EnableRaycastTarget = !!i4403[7]
  i4402.m_GetFontFeaturesAtRuntime = !!i4403[8]
  i4402.m_missingGlyphCharacter = i4403[9]
  i4402.m_ClearDynamicDataOnBuild = !!i4403[10]
  i4402.m_warningsDisabled = !!i4403[11]
  request.r(i4403[12], i4403[13], 0, i4402, 'm_defaultFontAsset')
  i4402.m_defaultFontAssetPath = i4403[14]
  i4402.m_defaultFontSize = i4403[15]
  i4402.m_defaultAutoSizeMinRatio = i4403[16]
  i4402.m_defaultAutoSizeMaxRatio = i4403[17]
  i4402.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i4403[18], i4403[19] )
  i4402.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i4403[20], i4403[21] )
  i4402.m_autoSizeTextContainer = !!i4403[22]
  i4402.m_IsTextObjectScaleStatic = !!i4403[23]
  var i4407 = i4403[24]
  var i4406 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i4407.length; i += 2) {
  request.r(i4407[i + 0], i4407[i + 1], 1, i4406, '')
  }
  i4402.m_fallbackFontAssets = i4406
  i4402.m_matchMaterialPreset = !!i4403[25]
  i4402.m_HideSubTextObjects = !!i4403[26]
  request.r(i4403[27], i4403[28], 0, i4402, 'm_defaultSpriteAsset')
  i4402.m_defaultSpriteAssetPath = i4403[29]
  i4402.m_enableEmojiSupport = !!i4403[30]
  i4402.m_MissingCharacterSpriteUnicode = i4403[31]
  var i4409 = i4403[32]
  var i4408 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i4409.length; i += 2) {
  request.r(i4409[i + 0], i4409[i + 1], 1, i4408, '')
  }
  i4402.m_EmojiFallbackTextAssets = i4408
  i4402.m_defaultColorGradientPresetsPath = i4403[33]
  request.r(i4403[34], i4403[35], 0, i4402, 'm_defaultStyleSheet')
  i4402.m_StyleSheetsResourcePath = i4403[36]
  request.r(i4403[37], i4403[38], 0, i4402, 'm_leadingCharacters')
  request.r(i4403[39], i4403[40], 0, i4402, 'm_followingCharacters')
  i4402.m_UseModernHangulLineBreakingRules = !!i4403[41]
  return i4402
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i4412 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i4413 = data
  request.r(i4413[0], i4413[1], 0, i4412, 'spriteSheet')
  var i4415 = i4413[2]
  var i4414 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i4415.length; i += 1) {
    i4414.add(request.d('TMPro.TMP_Sprite', i4415[i + 0]));
  }
  i4412.spriteInfoList = i4414
  var i4417 = i4413[3]
  var i4416 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i4417.length; i += 2) {
  request.r(i4417[i + 0], i4417[i + 1], 1, i4416, '')
  }
  i4412.fallbackSpriteAssets = i4416
  var i4419 = i4413[4]
  var i4418 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i4419.length; i += 1) {
    i4418.add(request.d('TMPro.TMP_SpriteCharacter', i4419[i + 0]));
  }
  i4412.m_SpriteCharacterTable = i4418
  var i4421 = i4413[5]
  var i4420 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i4421.length; i += 1) {
    i4420.add(request.d('TMPro.TMP_SpriteGlyph', i4421[i + 0]));
  }
  i4412.m_GlyphTable = i4420
  i4412.m_Version = i4413[6]
  i4412.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i4413[7], i4412.m_FaceInfo)
  request.r(i4413[8], i4413[9], 0, i4412, 'm_Material')
  return i4412
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i4424 = root || request.c( 'TMPro.TMP_Sprite' )
  var i4425 = data
  i4424.name = i4425[0]
  i4424.hashCode = i4425[1]
  i4424.unicode = i4425[2]
  i4424.pivot = new pc.Vec2( i4425[3], i4425[4] )
  request.r(i4425[5], i4425[6], 0, i4424, 'sprite')
  i4424.id = i4425[7]
  i4424.x = i4425[8]
  i4424.y = i4425[9]
  i4424.width = i4425[10]
  i4424.height = i4425[11]
  i4424.xOffset = i4425[12]
  i4424.yOffset = i4425[13]
  i4424.xAdvance = i4425[14]
  i4424.scale = i4425[15]
  return i4424
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i4430 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i4431 = data
  i4430.m_Name = i4431[0]
  i4430.m_ElementType = i4431[1]
  i4430.m_Unicode = i4431[2]
  i4430.m_GlyphIndex = i4431[3]
  i4430.m_Scale = i4431[4]
  return i4430
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i4434 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i4435 = data
  request.r(i4435[0], i4435[1], 0, i4434, 'sprite')
  i4434.m_Index = i4435[2]
  i4434.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i4435[3], i4434.m_Metrics)
  i4434.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i4435[4], i4434.m_GlyphRect)
  i4434.m_Scale = i4435[5]
  i4434.m_AtlasIndex = i4435[6]
  i4434.m_ClassDefinitionType = i4435[7]
  return i4434
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i4436 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i4437 = data
  var i4439 = i4437[0]
  var i4438 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i4439.length; i += 1) {
    i4438.add(request.d('TMPro.TMP_Style', i4439[i + 0]));
  }
  i4436.m_StyleList = i4438
  return i4436
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i4442 = root || request.c( 'TMPro.TMP_Style' )
  var i4443 = data
  i4442.m_Name = i4443[0]
  i4442.m_HashCode = i4443[1]
  i4442.m_OpeningDefinition = i4443[2]
  i4442.m_ClosingDefinition = i4443[3]
  i4442.m_OpeningTagArray = i4443[4]
  i4442.m_ClosingTagArray = i4443[5]
  return i4442
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i4444 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i4445 = data
  var i4447 = i4445[0]
  var i4446 = []
  for(var i = 0; i < i4447.length; i += 1) {
    i4446.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i4447[i + 0]) );
  }
  i4444.files = i4446
  i4444.componentToPrefabIds = i4445[1]
  return i4444
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i4450 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i4451 = data
  i4450.path = i4451[0]
  request.r(i4451[1], i4451[2], 0, i4450, 'unityObject')
  return i4450
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i4452 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i4453 = data
  var i4455 = i4453[0]
  var i4454 = []
  for(var i = 0; i < i4455.length; i += 1) {
    i4454.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i4455[i + 0]) );
  }
  i4452.scriptsExecutionOrder = i4454
  var i4457 = i4453[1]
  var i4456 = []
  for(var i = 0; i < i4457.length; i += 1) {
    i4456.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i4457[i + 0]) );
  }
  i4452.sortingLayers = i4456
  var i4459 = i4453[2]
  var i4458 = []
  for(var i = 0; i < i4459.length; i += 1) {
    i4458.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i4459[i + 0]) );
  }
  i4452.cullingLayers = i4458
  i4452.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i4453[3], i4452.timeSettings)
  i4452.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i4453[4], i4452.physicsSettings)
  i4452.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i4453[5], i4452.physics2DSettings)
  i4452.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i4453[6], i4452.qualitySettings)
  i4452.enableRealtimeShadows = !!i4453[7]
  i4452.enableAutoInstancing = !!i4453[8]
  i4452.enableStaticBatching = !!i4453[9]
  i4452.enableDynamicBatching = !!i4453[10]
  i4452.usePreservativeDynamicBatching = !!i4453[11]
  i4452.lightmapEncodingQuality = i4453[12]
  i4452.desiredColorSpace = i4453[13]
  var i4461 = i4453[14]
  var i4460 = []
  for(var i = 0; i < i4461.length; i += 1) {
    i4460.push( i4461[i + 0] );
  }
  i4452.allTags = i4460
  return i4452
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i4464 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i4465 = data
  i4464.name = i4465[0]
  i4464.value = i4465[1]
  return i4464
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i4468 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i4469 = data
  i4468.id = i4469[0]
  i4468.name = i4469[1]
  i4468.value = i4469[2]
  return i4468
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i4472 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i4473 = data
  i4472.id = i4473[0]
  i4472.name = i4473[1]
  return i4472
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i4474 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i4475 = data
  i4474.fixedDeltaTime = i4475[0]
  i4474.maximumDeltaTime = i4475[1]
  i4474.timeScale = i4475[2]
  i4474.maximumParticleTimestep = i4475[3]
  return i4474
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i4476 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i4477 = data
  i4476.gravity = new pc.Vec3( i4477[0], i4477[1], i4477[2] )
  i4476.defaultSolverIterations = i4477[3]
  i4476.bounceThreshold = i4477[4]
  i4476.autoSyncTransforms = !!i4477[5]
  i4476.autoSimulation = !!i4477[6]
  var i4479 = i4477[7]
  var i4478 = []
  for(var i = 0; i < i4479.length; i += 1) {
    i4478.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i4479[i + 0]) );
  }
  i4476.collisionMatrix = i4478
  return i4476
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i4482 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i4483 = data
  i4482.enabled = !!i4483[0]
  i4482.layerId = i4483[1]
  i4482.otherLayerId = i4483[2]
  return i4482
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i4484 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i4485 = data
  request.r(i4485[0], i4485[1], 0, i4484, 'material')
  i4484.gravity = new pc.Vec2( i4485[2], i4485[3] )
  i4484.positionIterations = i4485[4]
  i4484.velocityIterations = i4485[5]
  i4484.velocityThreshold = i4485[6]
  i4484.maxLinearCorrection = i4485[7]
  i4484.maxAngularCorrection = i4485[8]
  i4484.maxTranslationSpeed = i4485[9]
  i4484.maxRotationSpeed = i4485[10]
  i4484.baumgarteScale = i4485[11]
  i4484.baumgarteTOIScale = i4485[12]
  i4484.timeToSleep = i4485[13]
  i4484.linearSleepTolerance = i4485[14]
  i4484.angularSleepTolerance = i4485[15]
  i4484.defaultContactOffset = i4485[16]
  i4484.autoSimulation = !!i4485[17]
  i4484.queriesHitTriggers = !!i4485[18]
  i4484.queriesStartInColliders = !!i4485[19]
  i4484.callbacksOnDisable = !!i4485[20]
  i4484.reuseCollisionCallbacks = !!i4485[21]
  i4484.autoSyncTransforms = !!i4485[22]
  var i4487 = i4485[23]
  var i4486 = []
  for(var i = 0; i < i4487.length; i += 1) {
    i4486.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i4487[i + 0]) );
  }
  i4484.collisionMatrix = i4486
  return i4484
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i4490 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i4491 = data
  i4490.enabled = !!i4491[0]
  i4490.layerId = i4491[1]
  i4490.otherLayerId = i4491[2]
  return i4490
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i4492 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i4493 = data
  var i4495 = i4493[0]
  var i4494 = []
  for(var i = 0; i < i4495.length; i += 1) {
    i4494.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i4495[i + 0]) );
  }
  i4492.qualityLevels = i4494
  var i4497 = i4493[1]
  var i4496 = []
  for(var i = 0; i < i4497.length; i += 1) {
    i4496.push( i4497[i + 0] );
  }
  i4492.names = i4496
  i4492.shadows = i4493[2]
  i4492.anisotropicFiltering = i4493[3]
  i4492.antiAliasing = i4493[4]
  i4492.lodBias = i4493[5]
  i4492.shadowCascades = i4493[6]
  i4492.shadowDistance = i4493[7]
  i4492.shadowmaskMode = i4493[8]
  i4492.shadowProjection = i4493[9]
  i4492.shadowResolution = i4493[10]
  i4492.softParticles = !!i4493[11]
  i4492.softVegetation = !!i4493[12]
  i4492.activeColorSpace = i4493[13]
  i4492.desiredColorSpace = i4493[14]
  i4492.masterTextureLimit = i4493[15]
  i4492.maxQueuedFrames = i4493[16]
  i4492.particleRaycastBudget = i4493[17]
  i4492.pixelLightCount = i4493[18]
  i4492.realtimeReflectionProbes = !!i4493[19]
  i4492.shadowCascade2Split = i4493[20]
  i4492.shadowCascade4Split = new pc.Vec3( i4493[21], i4493[22], i4493[23] )
  i4492.streamingMipmapsActive = !!i4493[24]
  i4492.vSyncCount = i4493[25]
  i4492.asyncUploadBufferSize = i4493[26]
  i4492.asyncUploadTimeSlice = i4493[27]
  i4492.billboardsFaceCameraPosition = !!i4493[28]
  i4492.shadowNearPlaneOffset = i4493[29]
  i4492.streamingMipmapsMemoryBudget = i4493[30]
  i4492.maximumLODLevel = i4493[31]
  i4492.streamingMipmapsAddAllCameras = !!i4493[32]
  i4492.streamingMipmapsMaxLevelReduction = i4493[33]
  i4492.streamingMipmapsRenderersPerFrame = i4493[34]
  i4492.resolutionScalingFixedDPIFactor = i4493[35]
  i4492.streamingMipmapsMaxFileIORequests = i4493[36]
  i4492.currentQualityLevel = i4493[37]
  return i4492
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i4500 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i4501 = data
  request.r(i4501[0], i4501[1], 0, i4500, 'm_ObjectArgument')
  i4500.m_ObjectArgumentAssemblyTypeName = i4501[2]
  i4500.m_IntArgument = i4501[3]
  i4500.m_FloatArgument = i4501[4]
  i4500.m_StringArgument = i4501[5]
  i4500.m_BoolArgument = !!i4501[6]
  return i4500
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i4502 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i4503 = data
  i4502.xPlacement = i4503[0]
  i4502.yPlacement = i4503[1]
  i4502.xAdvance = i4503[2]
  i4502.yAdvance = i4503[3]
  return i4502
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

Deserializers.buildID = "04199e89-fc86-4a92-a94b-035fa91c314e";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["Sandbox","Core","CharacterTickSystem","CreateDriver"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","InputSystem","InputSystem","RunInitialUpdate"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","InputSystem","Plugins","InputForUI","InputSystemProvider","Bootstrap"],["UnityEngine","InputSystem","UI","InputSystemUIInputModule","ResetDefaultActions"],["UnityEngine","InputSystem","InputSystem","RunInitializeInPlayer"],["_Project","Scripts","Ricochet","RicochetSystem","ResetStatics"],["_Project","Scripts","Bomb","CameraShake","ResetStatics"],["Sandbox","Equipment","EquipmentBody","ResetStatics"],["Sandbox","Monster","MonsterBrain","ResetStatics"],["Sandbox","Monster","MonsterSounds","ResetStatics"],["_Project","Scripts","Weapon","WeaponBody","ResetStatics"],["Sandbox","Interaction","DragController","ResetLiveControllers"],["Sandbox","Character","CharacterConverter","ResetStatics"],["_Project","Scripts","Breakable","BreakableBody","ResetStatics"],["Sandbox","Character","CharacterSorting","ResetStatics"],["_Project","Scripts","World","PlacedObjects","ResetStatics"],["_Project","Scripts","Interaction","CameraViewObstruction","ResetStatics"],["_Project","Scripts","Breakable","BreakablePiece","ResetStatics"],["_Project","Scripts","Bomb","BombBody","ResetStatics"],["Sandbox","Monster","MonsterAttackEvents","ResetStatics"],["Sandbox","Interaction","TwoFingerPinch","ResetStatics"],["_Project","Scripts","Weapon","WeaponSystem","ResetStatics"],["_Project","Scripts","Bomb","BlastQueue","ResetStatics"],["_Project","Scripts","Rope","RopeLink","ResetStatics"],["Sandbox","Combat","Damage","ResetStatics"],["Sandbox","Ragdoll","Ragdoll","ResetStatics"],["_Project","Scripts","Rope","RopeTool","ResetStatics"],["_Project","Scripts","Weapon","BulletBody","ResetStatics"],["Sandbox","Character","CharacterSystem","ResetStatics"],["Sandbox","Zombie","ZombieTargeting","ResetStatics"],["Sandbox","Combat","BloodFx","ResetStatics"],["_Project","Scripts","Weapon","MuzzleEffect","ResetStatics"],["_Project","Scripts","Bomb","BombBlast","ResetStatics"],["Sandbox","Core","CharacterTickSystem","ResetStatics"],["Sandbox","Zombie","ZombieInfector","ResetStatics"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

