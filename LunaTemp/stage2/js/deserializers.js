var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i760 = root || request.c( 'UnityEngine.JointSpring' )
  var i761 = data
  i760.spring = i761[0]
  i760.damper = i761[1]
  i760.targetPosition = i761[2]
  return i760
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i762 = root || request.c( 'UnityEngine.JointMotor' )
  var i763 = data
  i762.m_TargetVelocity = i763[0]
  i762.m_Force = i763[1]
  i762.m_FreeSpin = i763[2]
  return i762
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i764 = root || request.c( 'UnityEngine.JointLimits' )
  var i765 = data
  i764.m_Min = i765[0]
  i764.m_Max = i765[1]
  i764.m_Bounciness = i765[2]
  i764.m_BounceMinVelocity = i765[3]
  i764.m_ContactDistance = i765[4]
  i764.minBounce = i765[5]
  i764.maxBounce = i765[6]
  return i764
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i766 = root || request.c( 'UnityEngine.JointDrive' )
  var i767 = data
  i766.m_PositionSpring = i767[0]
  i766.m_PositionDamper = i767[1]
  i766.m_MaximumForce = i767[2]
  i766.m_UseAcceleration = i767[3]
  return i766
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i768 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i769 = data
  i768.m_Spring = i769[0]
  i768.m_Damper = i769[1]
  return i768
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i770 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i771 = data
  i770.m_Limit = i771[0]
  i770.m_Bounciness = i771[1]
  i770.m_ContactDistance = i771[2]
  return i770
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i772 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i773 = data
  i772.m_ExtremumSlip = i773[0]
  i772.m_ExtremumValue = i773[1]
  i772.m_AsymptoteSlip = i773[2]
  i772.m_AsymptoteValue = i773[3]
  i772.m_Stiffness = i773[4]
  return i772
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i774 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i775 = data
  i774.m_LowerAngle = i775[0]
  i774.m_UpperAngle = i775[1]
  return i774
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i776 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i777 = data
  i776.m_MotorSpeed = i777[0]
  i776.m_MaximumMotorTorque = i777[1]
  return i776
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i778 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i779 = data
  i778.m_DampingRatio = i779[0]
  i778.m_Frequency = i779[1]
  i778.m_Angle = i779[2]
  return i778
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i780 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i781 = data
  i780.m_LowerTranslation = i781[0]
  i780.m_UpperTranslation = i781[1]
  return i780
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i782 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i783 = data
  i782.name = i783[0]
  i782.width = i783[1]
  i782.height = i783[2]
  i782.mipmapCount = i783[3]
  i782.anisoLevel = i783[4]
  i782.filterMode = i783[5]
  i782.hdr = !!i783[6]
  i782.format = i783[7]
  i782.wrapMode = i783[8]
  i782.alphaIsTransparency = !!i783[9]
  i782.alphaSource = i783[10]
  i782.graphicsFormat = i783[11]
  i782.sRGBTexture = !!i783[12]
  i782.desiredColorSpace = i783[13]
  i782.wrapU = i783[14]
  i782.wrapV = i783[15]
  return i782
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i784 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i785 = data
  i784.position = new pc.Vec3( i785[0], i785[1], i785[2] )
  i784.scale = new pc.Vec3( i785[3], i785[4], i785[5] )
  i784.rotation = new pc.Quat(i785[6], i785[7], i785[8], i785[9])
  return i784
}

Deserializers["Game.Gameplay.RagdollBrain"] = function (request, data, root) {
  var i786 = root || request.c( 'Game.Gameplay.RagdollBrain' )
  var i787 = data
  request.r(i787[0], i787[1], 0, i786, 'torso')
  request.r(i787[2], i787[3], 0, i786, 'head')
  request.r(i787[4], i787[5], 0, i786, 'legL')
  request.r(i787[6], i787[7], 0, i786, 'legR')
  request.r(i787[8], i787[9], 0, i786, 'neck')
  request.r(i787[10], i787[11], 0, i786, 'shoulderL')
  request.r(i787[12], i787[13], 0, i786, 'shoulderR')
  request.r(i787[14], i787[15], 0, i786, 'hipL')
  request.r(i787[16], i787[17], 0, i786, 'hipR')
  i786.standHeight = i787[18]
  i786.headRestHeight = i787[19]
  request.r(i787[20], i787[21], 0, i786, 'tuning')
  return i786
}

Deserializers["Game.Gameplay.CreatureAgent"] = function (request, data, root) {
  var i788 = root || request.c( 'Game.Gameplay.CreatureAgent' )
  var i789 = data
  request.r(i789[0], i789[1], 0, i788, 'creature')
  request.r(i789[2], i789[3], 0, i788, 'torsoBody')
  request.r(i789[4], i789[5], 0, i788, 'torsoRenderer')
  request.r(i789[6], i789[7], 0, i788, 'headRenderer')
  request.r(i789[8], i789[9], 0, i788, 'leftArmRenderer')
  request.r(i789[10], i789[11], 0, i788, 'rightArmRenderer')
  request.r(i789[12], i789[13], 0, i788, 'leftLegRenderer')
  request.r(i789[14], i789[15], 0, i788, 'rightLegRenderer')
  var i791 = i789[16]
  var i790 = []
  for(var i = 0; i < i791.length; i += 2) {
  request.r(i791[i + 0], i791[i + 1], 2, i790, '')
  }
  i788.bodyColliders = i790
  i788.infectRadius = i789[17]
  i788.reachRadius = i789[18]
  i788.infectionTolerance = i789[19]
  i788.infectJumpVelocity = i789[20]
  i788.infectArmFlail = i789[21]
  i788.startleHopVelocity = i789[22]
  i788.startleLungeVelocity = i789[23]
  i788.recoilBodyShare = i789[24]
  i788.limbSeverDamage = i789[25]
  i788.limbHealthTransfer = i789[26]
  return i788
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i794 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i795 = data
  i794.color = new pc.Color(i795[0], i795[1], i795[2], i795[3])
  request.r(i795[4], i795[5], 0, i794, 'sprite')
  i794.flipX = !!i795[6]
  i794.flipY = !!i795[7]
  i794.drawMode = i795[8]
  i794.size = new pc.Vec2( i795[9], i795[10] )
  i794.tileMode = i795[11]
  i794.adaptiveModeThreshold = i795[12]
  i794.maskInteraction = i795[13]
  i794.spriteSortPoint = i795[14]
  i794.enabled = !!i795[15]
  request.r(i795[16], i795[17], 0, i794, 'sharedMaterial')
  var i797 = i795[18]
  var i796 = []
  for(var i = 0; i < i797.length; i += 2) {
  request.r(i797[i + 0], i797[i + 1], 2, i796, '')
  }
  i794.sharedMaterials = i796
  i794.receiveShadows = !!i795[19]
  i794.shadowCastingMode = i795[20]
  i794.sortingLayerID = i795[21]
  i794.sortingOrder = i795[22]
  i794.lightmapIndex = i795[23]
  i794.lightmapSceneIndex = i795[24]
  i794.lightmapScaleOffset = new pc.Vec4( i795[25], i795[26], i795[27], i795[28] )
  i794.lightProbeUsage = i795[29]
  i794.reflectionProbeUsage = i795[30]
  return i794
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D"] = function (request, data, root) {
  var i800 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D' )
  var i801 = data
  i800.bodyType = i801[0]
  request.r(i801[1], i801[2], 0, i800, 'material')
  i800.simulated = !!i801[3]
  i800.useAutoMass = !!i801[4]
  i800.mass = i801[5]
  i800.drag = i801[6]
  i800.angularDrag = i801[7]
  i800.gravityScale = i801[8]
  i800.collisionDetectionMode = i801[9]
  i800.sleepMode = i801[10]
  i800.constraints = i801[11]
  return i800
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D"] = function (request, data, root) {
  var i802 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D' )
  var i803 = data
  i802.usedByComposite = !!i803[0]
  i802.autoTiling = !!i803[1]
  i802.size = new pc.Vec2( i803[2], i803[3] )
  i802.edgeRadius = i803[4]
  i802.enabled = !!i803[5]
  i802.isTrigger = !!i803[6]
  i802.usedByEffector = !!i803[7]
  i802.density = i803[8]
  i802.offset = new pc.Vec2( i803[9], i803[10] )
  request.r(i803[11], i803[12], 0, i802, 'material')
  return i802
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i804 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i805 = data
  i804.name = i805[0]
  i804.tagId = i805[1]
  i804.enabled = !!i805[2]
  i804.isStatic = !!i805[3]
  i804.layer = i805[4]
  return i804
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D"] = function (request, data, root) {
  var i806 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D' )
  var i807 = data
  i806.useLimits = !!i807[0]
  i806.limits = request.d('UnityEngine.JointAngleLimits2D', i807[1], i806.limits)
  i806.useMotor = !!i807[2]
  i806.motor = request.d('UnityEngine.JointMotor2D', i807[3], i806.motor)
  i806.anchor = new pc.Vec2( i807[4], i807[5] )
  i806.connectedAnchor = new pc.Vec2( i807[6], i807[7] )
  i806.autoConfigureConnectedAnchor = !!i807[8]
  request.r(i807[9], i807[10], 0, i806, 'connectedBody')
  i806.breakForce = i807[11]
  i806.breakTorque = i807[12]
  i806.enableCollision = !!i807[13]
  i806.enabled = !!i807[14]
  return i806
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.PolygonCollider2D"] = function (request, data, root) {
  var i808 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.PolygonCollider2D' )
  var i809 = data
  i808.usedByComposite = !!i809[0]
  i808.autoTiling = !!i809[1]
  var i811 = i809[2]
  var i810 = []
  for(var i = 0; i < i811.length; i += 1) {
  var i813 = i811[i + 0]
  var i812 = []
  for(var i = 0; i < i813.length; i += 2) {
    i812.push( new pc.Vec2( i813[i + 0], i813[i + 1] ) );
  }
    i810.push( i812 );
  }
  i808.points = i810
  i808.enabled = !!i809[3]
  i808.isTrigger = !!i809[4]
  i808.usedByEffector = !!i809[5]
  i808.density = i809[6]
  i808.offset = new pc.Vec2( i809[7], i809[8] )
  request.r(i809[9], i809[10], 0, i808, 'material')
  return i808
}

Deserializers["Game.Gameplay.CreatureCollisionRelay"] = function (request, data, root) {
  var i820 = root || request.c( 'Game.Gameplay.CreatureCollisionRelay' )
  var i821 = data
  return i820
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i822 = root || new pc.UnityMaterial()
  var i823 = data
  i822.name = i823[0]
  request.r(i823[1], i823[2], 0, i822, 'shader')
  i822.renderQueue = i823[3]
  i822.enableInstancing = !!i823[4]
  var i825 = i823[5]
  var i824 = []
  for(var i = 0; i < i825.length; i += 1) {
    i824.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i825[i + 0]) );
  }
  i822.floatParameters = i824
  var i827 = i823[6]
  var i826 = []
  for(var i = 0; i < i827.length; i += 1) {
    i826.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i827[i + 0]) );
  }
  i822.colorParameters = i826
  var i829 = i823[7]
  var i828 = []
  for(var i = 0; i < i829.length; i += 1) {
    i828.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i829[i + 0]) );
  }
  i822.vectorParameters = i828
  var i831 = i823[8]
  var i830 = []
  for(var i = 0; i < i831.length; i += 1) {
    i830.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i831[i + 0]) );
  }
  i822.textureParameters = i830
  var i833 = i823[9]
  var i832 = []
  for(var i = 0; i < i833.length; i += 1) {
    i832.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i833[i + 0]) );
  }
  i822.materialFlags = i832
  return i822
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i836 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i837 = data
  i836.name = i837[0]
  i836.value = i837[1]
  return i836
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i840 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i841 = data
  i840.name = i841[0]
  i840.value = new pc.Color(i841[1], i841[2], i841[3], i841[4])
  return i840
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i844 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i845 = data
  i844.name = i845[0]
  i844.value = new pc.Vec4( i845[1], i845[2], i845[3], i845[4] )
  return i844
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i848 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i849 = data
  i848.name = i849[0]
  request.r(i849[1], i849[2], 0, i848, 'value')
  return i848
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i852 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i853 = data
  i852.name = i853[0]
  i852.enabled = !!i853[1]
  return i852
}

Deserializers["Game.Gameplay.WeaponEntity"] = function (request, data, root) {
  var i854 = root || request.c( 'Game.Gameplay.WeaponEntity' )
  var i855 = data
  request.r(i855[0], i855[1], 0, i854, 'spriteRenderer')
  request.r(i855[2], i855[3], 0, i854, 'box')
  request.r(i855[4], i855[5], 0, i854, 'body')
  i854.fireAlignDegrees = i855[6]
  request.r(i855[7], i855[8], 0, i854, 'projectilePrefab')
  return i854
}

Deserializers["Game.Gameplay.ProjectileEntity"] = function (request, data, root) {
  var i856 = root || request.c( 'Game.Gameplay.ProjectileEntity' )
  var i857 = data
  request.r(i857[0], i857[1], 0, i856, 'body')
  request.r(i857[2], i857[3], 0, i856, 'spriteRenderer')
  i856.lifetime = i857[4]
  return i856
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i858 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i859 = data
  i858.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i859[0], i858.main)
  i858.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i859[1], i858.colorBySpeed)
  i858.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i859[2], i858.colorOverLifetime)
  i858.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i859[3], i858.emission)
  i858.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i859[4], i858.rotationBySpeed)
  i858.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i859[5], i858.rotationOverLifetime)
  i858.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i859[6], i858.shape)
  i858.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i859[7], i858.sizeBySpeed)
  i858.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i859[8], i858.sizeOverLifetime)
  i858.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i859[9], i858.textureSheetAnimation)
  i858.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i859[10], i858.velocityOverLifetime)
  i858.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i859[11], i858.noise)
  i858.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i859[12], i858.inheritVelocity)
  i858.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i859[13], i858.forceOverLifetime)
  i858.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i859[14], i858.limitVelocityOverLifetime)
  i858.useAutoRandomSeed = !!i859[15]
  i858.randomSeed = i859[16]
  return i858
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i860 = root || new pc.ParticleSystemMain()
  var i861 = data
  i860.duration = i861[0]
  i860.loop = !!i861[1]
  i860.prewarm = !!i861[2]
  i860.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i861[3], i860.startDelay)
  i860.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i861[4], i860.startLifetime)
  i860.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i861[5], i860.startSpeed)
  i860.startSize3D = !!i861[6]
  i860.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i861[7], i860.startSizeX)
  i860.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i861[8], i860.startSizeY)
  i860.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i861[9], i860.startSizeZ)
  i860.startRotation3D = !!i861[10]
  i860.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i861[11], i860.startRotationX)
  i860.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i861[12], i860.startRotationY)
  i860.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i861[13], i860.startRotationZ)
  i860.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i861[14], i860.startColor)
  i860.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i861[15], i860.gravityModifier)
  i860.simulationSpace = i861[16]
  request.r(i861[17], i861[18], 0, i860, 'customSimulationSpace')
  i860.simulationSpeed = i861[19]
  i860.useUnscaledTime = !!i861[20]
  i860.scalingMode = i861[21]
  i860.playOnAwake = !!i861[22]
  i860.maxParticles = i861[23]
  i860.emitterVelocityMode = i861[24]
  i860.stopAction = i861[25]
  return i860
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i862 = root || new pc.MinMaxCurve()
  var i863 = data
  i862.mode = i863[0]
  i862.curveMin = new pc.AnimationCurve( { keys_flow: i863[1] } )
  i862.curveMax = new pc.AnimationCurve( { keys_flow: i863[2] } )
  i862.curveMultiplier = i863[3]
  i862.constantMin = i863[4]
  i862.constantMax = i863[5]
  return i862
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i864 = root || new pc.MinMaxGradient()
  var i865 = data
  i864.mode = i865[0]
  i864.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i865[1], i864.gradientMin)
  i864.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i865[2], i864.gradientMax)
  i864.colorMin = new pc.Color(i865[3], i865[4], i865[5], i865[6])
  i864.colorMax = new pc.Color(i865[7], i865[8], i865[9], i865[10])
  return i864
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i866 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i867 = data
  i866.mode = i867[0]
  var i869 = i867[1]
  var i868 = []
  for(var i = 0; i < i869.length; i += 1) {
    i868.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i869[i + 0]) );
  }
  i866.colorKeys = i868
  var i871 = i867[2]
  var i870 = []
  for(var i = 0; i < i871.length; i += 1) {
    i870.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i871[i + 0]) );
  }
  i866.alphaKeys = i870
  return i866
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i872 = root || new pc.ParticleSystemColorBySpeed()
  var i873 = data
  i872.enabled = !!i873[0]
  i872.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i873[1], i872.color)
  i872.range = new pc.Vec2( i873[2], i873[3] )
  return i872
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i876 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i877 = data
  i876.color = new pc.Color(i877[0], i877[1], i877[2], i877[3])
  i876.time = i877[4]
  return i876
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i880 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i881 = data
  i880.alpha = i881[0]
  i880.time = i881[1]
  return i880
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i882 = root || new pc.ParticleSystemColorOverLifetime()
  var i883 = data
  i882.enabled = !!i883[0]
  i882.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i883[1], i882.color)
  return i882
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i884 = root || new pc.ParticleSystemEmitter()
  var i885 = data
  i884.enabled = !!i885[0]
  i884.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i885[1], i884.rateOverTime)
  i884.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i885[2], i884.rateOverDistance)
  var i887 = i885[3]
  var i886 = []
  for(var i = 0; i < i887.length; i += 1) {
    i886.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i887[i + 0]) );
  }
  i884.bursts = i886
  return i884
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i890 = root || new pc.ParticleSystemBurst()
  var i891 = data
  i890.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i891[0], i890.count)
  i890.cycleCount = i891[1]
  i890.minCount = i891[2]
  i890.maxCount = i891[3]
  i890.repeatInterval = i891[4]
  i890.time = i891[5]
  return i890
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i892 = root || new pc.ParticleSystemRotationBySpeed()
  var i893 = data
  i892.enabled = !!i893[0]
  i892.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i893[1], i892.x)
  i892.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i893[2], i892.y)
  i892.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i893[3], i892.z)
  i892.separateAxes = !!i893[4]
  i892.range = new pc.Vec2( i893[5], i893[6] )
  return i892
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i894 = root || new pc.ParticleSystemRotationOverLifetime()
  var i895 = data
  i894.enabled = !!i895[0]
  i894.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i895[1], i894.x)
  i894.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i895[2], i894.y)
  i894.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i895[3], i894.z)
  i894.separateAxes = !!i895[4]
  return i894
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i896 = root || new pc.ParticleSystemShape()
  var i897 = data
  i896.enabled = !!i897[0]
  i896.shapeType = i897[1]
  i896.randomDirectionAmount = i897[2]
  i896.sphericalDirectionAmount = i897[3]
  i896.randomPositionAmount = i897[4]
  i896.alignToDirection = !!i897[5]
  i896.radius = i897[6]
  i896.radiusMode = i897[7]
  i896.radiusSpread = i897[8]
  i896.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i897[9], i896.radiusSpeed)
  i896.radiusThickness = i897[10]
  i896.angle = i897[11]
  i896.length = i897[12]
  i896.boxThickness = new pc.Vec3( i897[13], i897[14], i897[15] )
  i896.meshShapeType = i897[16]
  request.r(i897[17], i897[18], 0, i896, 'mesh')
  request.r(i897[19], i897[20], 0, i896, 'meshRenderer')
  request.r(i897[21], i897[22], 0, i896, 'skinnedMeshRenderer')
  i896.useMeshMaterialIndex = !!i897[23]
  i896.meshMaterialIndex = i897[24]
  i896.useMeshColors = !!i897[25]
  i896.normalOffset = i897[26]
  i896.arc = i897[27]
  i896.arcMode = i897[28]
  i896.arcSpread = i897[29]
  i896.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i897[30], i896.arcSpeed)
  i896.donutRadius = i897[31]
  i896.position = new pc.Vec3( i897[32], i897[33], i897[34] )
  i896.rotation = new pc.Vec3( i897[35], i897[36], i897[37] )
  i896.scale = new pc.Vec3( i897[38], i897[39], i897[40] )
  return i896
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i898 = root || new pc.ParticleSystemSizeBySpeed()
  var i899 = data
  i898.enabled = !!i899[0]
  i898.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i899[1], i898.x)
  i898.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i899[2], i898.y)
  i898.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i899[3], i898.z)
  i898.separateAxes = !!i899[4]
  i898.range = new pc.Vec2( i899[5], i899[6] )
  return i898
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i900 = root || new pc.ParticleSystemSizeOverLifetime()
  var i901 = data
  i900.enabled = !!i901[0]
  i900.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i901[1], i900.x)
  i900.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i901[2], i900.y)
  i900.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i901[3], i900.z)
  i900.separateAxes = !!i901[4]
  return i900
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i902 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i903 = data
  i902.enabled = !!i903[0]
  i902.mode = i903[1]
  i902.animation = i903[2]
  i902.numTilesX = i903[3]
  i902.numTilesY = i903[4]
  i902.useRandomRow = !!i903[5]
  i902.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i903[6], i902.frameOverTime)
  i902.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i903[7], i902.startFrame)
  i902.cycleCount = i903[8]
  i902.rowIndex = i903[9]
  i902.flipU = i903[10]
  i902.flipV = i903[11]
  i902.spriteCount = i903[12]
  var i905 = i903[13]
  var i904 = []
  for(var i = 0; i < i905.length; i += 2) {
  request.r(i905[i + 0], i905[i + 1], 2, i904, '')
  }
  i902.sprites = i904
  return i902
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i908 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i909 = data
  i908.enabled = !!i909[0]
  i908.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i909[1], i908.x)
  i908.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i909[2], i908.y)
  i908.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i909[3], i908.z)
  i908.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i909[4], i908.radial)
  i908.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i909[5], i908.speedModifier)
  i908.space = i909[6]
  i908.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i909[7], i908.orbitalX)
  i908.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i909[8], i908.orbitalY)
  i908.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i909[9], i908.orbitalZ)
  i908.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i909[10], i908.orbitalOffsetX)
  i908.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i909[11], i908.orbitalOffsetY)
  i908.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i909[12], i908.orbitalOffsetZ)
  return i908
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i910 = root || new pc.ParticleSystemNoise()
  var i911 = data
  i910.enabled = !!i911[0]
  i910.separateAxes = !!i911[1]
  i910.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i911[2], i910.strengthX)
  i910.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i911[3], i910.strengthY)
  i910.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i911[4], i910.strengthZ)
  i910.frequency = i911[5]
  i910.damping = !!i911[6]
  i910.octaveCount = i911[7]
  i910.octaveMultiplier = i911[8]
  i910.octaveScale = i911[9]
  i910.quality = i911[10]
  i910.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i911[11], i910.scrollSpeed)
  i910.scrollSpeedMultiplier = i911[12]
  i910.remapEnabled = !!i911[13]
  i910.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i911[14], i910.remapX)
  i910.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i911[15], i910.remapY)
  i910.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i911[16], i910.remapZ)
  i910.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i911[17], i910.positionAmount)
  i910.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i911[18], i910.rotationAmount)
  i910.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i911[19], i910.sizeAmount)
  return i910
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i912 = root || new pc.ParticleSystemInheritVelocity()
  var i913 = data
  i912.enabled = !!i913[0]
  i912.mode = i913[1]
  i912.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i913[2], i912.curve)
  return i912
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i914 = root || new pc.ParticleSystemForceOverLifetime()
  var i915 = data
  i914.enabled = !!i915[0]
  i914.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i915[1], i914.x)
  i914.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i915[2], i914.y)
  i914.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i915[3], i914.z)
  i914.space = i915[4]
  i914.randomized = !!i915[5]
  return i914
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i916 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i917 = data
  i916.enabled = !!i917[0]
  i916.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i917[1], i916.limit)
  i916.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i917[2], i916.limitX)
  i916.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i917[3], i916.limitY)
  i916.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i917[4], i916.limitZ)
  i916.dampen = i917[5]
  i916.separateAxes = !!i917[6]
  i916.space = i917[7]
  i916.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i917[8], i916.drag)
  i916.multiplyDragByParticleSize = !!i917[9]
  i916.multiplyDragByParticleVelocity = !!i917[10]
  return i916
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i918 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i919 = data
  request.r(i919[0], i919[1], 0, i918, 'mesh')
  i918.meshCount = i919[2]
  i918.activeVertexStreamsCount = i919[3]
  i918.alignment = i919[4]
  i918.renderMode = i919[5]
  i918.sortMode = i919[6]
  i918.lengthScale = i919[7]
  i918.velocityScale = i919[8]
  i918.cameraVelocityScale = i919[9]
  i918.normalDirection = i919[10]
  i918.sortingFudge = i919[11]
  i918.minParticleSize = i919[12]
  i918.maxParticleSize = i919[13]
  i918.pivot = new pc.Vec3( i919[14], i919[15], i919[16] )
  request.r(i919[17], i919[18], 0, i918, 'trailMaterial')
  i918.applyActiveColorSpace = !!i919[19]
  i918.enabled = !!i919[20]
  request.r(i919[21], i919[22], 0, i918, 'sharedMaterial')
  var i921 = i919[23]
  var i920 = []
  for(var i = 0; i < i921.length; i += 2) {
  request.r(i921[i + 0], i921[i + 1], 2, i920, '')
  }
  i918.sharedMaterials = i920
  i918.receiveShadows = !!i919[24]
  i918.shadowCastingMode = i919[25]
  i918.sortingLayerID = i919[26]
  i918.sortingOrder = i919[27]
  i918.lightmapIndex = i919[28]
  i918.lightmapSceneIndex = i919[29]
  i918.lightmapScaleOffset = new pc.Vec4( i919[30], i919[31], i919[32], i919[33] )
  i918.lightProbeUsage = i919[34]
  i918.reflectionProbeUsage = i919[35]
  return i918
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i922 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i923 = data
  i922.name = i923[0]
  i922.halfPrecision = !!i923[1]
  i922.useSimplification = !!i923[2]
  i922.useUInt32IndexFormat = !!i923[3]
  i922.vertexCount = i923[4]
  i922.aabb = i923[5]
  var i925 = i923[6]
  var i924 = []
  for(var i = 0; i < i925.length; i += 1) {
    i924.push( !!i925[i + 0] );
  }
  i922.streams = i924
  i922.vertices = i923[7]
  var i927 = i923[8]
  var i926 = []
  for(var i = 0; i < i927.length; i += 1) {
    i926.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i927[i + 0]) );
  }
  i922.subMeshes = i926
  var i929 = i923[9]
  var i928 = []
  for(var i = 0; i < i929.length; i += 16) {
    i928.push( new pc.Mat4().setData(i929[i + 0], i929[i + 1], i929[i + 2], i929[i + 3],  i929[i + 4], i929[i + 5], i929[i + 6], i929[i + 7],  i929[i + 8], i929[i + 9], i929[i + 10], i929[i + 11],  i929[i + 12], i929[i + 13], i929[i + 14], i929[i + 15]) );
  }
  i922.bindposes = i928
  var i931 = i923[10]
  var i930 = []
  for(var i = 0; i < i931.length; i += 1) {
    i930.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i931[i + 0]) );
  }
  i922.blendShapes = i930
  return i922
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i936 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i937 = data
  i936.triangles = i937[0]
  return i936
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i942 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i943 = data
  i942.name = i943[0]
  var i945 = i943[1]
  var i944 = []
  for(var i = 0; i < i945.length; i += 1) {
    i944.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i945[i + 0]) );
  }
  i942.frames = i944
  return i942
}

Deserializers["Game.Gameplay.WearableEntity"] = function (request, data, root) {
  var i946 = root || request.c( 'Game.Gameplay.WearableEntity' )
  var i947 = data
  request.r(i947[0], i947[1], 0, i946, 'spriteRenderer')
  request.r(i947[2], i947[3], 0, i946, 'box')
  request.r(i947[4], i947[5], 0, i946, 'body')
  return i946
}

Deserializers["Game.Gameplay.PropEntity"] = function (request, data, root) {
  var i948 = root || request.c( 'Game.Gameplay.PropEntity' )
  var i949 = data
  request.r(i949[0], i949[1], 0, i948, 'spriteRenderer')
  request.r(i949[2], i949[3], 0, i948, 'box')
  return i948
}

Deserializers["Game.Gameplay.ItemSpawnMotion"] = function (request, data, root) {
  var i950 = root || request.c( 'Game.Gameplay.ItemSpawnMotion' )
  var i951 = data
  request.r(i951[0], i951[1], 0, i950, 'body')
  i950.sidewaysSpeed = new pc.Vec2( i951[2], i951[3] )
  i950.upwardSpeed = new pc.Vec2( i951[4], i951[5] )
  i950.maxSpin = i951[6]
  return i950
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider2D"] = function (request, data, root) {
  var i952 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider2D' )
  var i953 = data
  i952.size = new pc.Vec2( i953[0], i953[1] )
  i952.direction = i953[2]
  i952.enabled = !!i953[3]
  i952.isTrigger = !!i953[4]
  i952.usedByEffector = !!i953[5]
  i952.density = i953[6]
  i952.offset = new pc.Vec2( i953[7], i953[8] )
  request.r(i953[9], i953[10], 0, i952, 'material')
  return i952
}

Deserializers["Game.Gameplay.ExplosiveEntity"] = function (request, data, root) {
  var i954 = root || request.c( 'Game.Gameplay.ExplosiveEntity' )
  var i955 = data
  request.r(i955[0], i955[1], 0, i954, 'spriteRenderer')
  return i954
}

Deserializers["Game.Gameplay.GrenadePinEjector"] = function (request, data, root) {
  var i956 = root || request.c( 'Game.Gameplay.GrenadePinEjector' )
  var i957 = data
  request.r(i957[0], i957[1], 0, i956, 'pinGameObject')
  i956.ejectSpeed = new pc.Vec2( i957[2], i957[3] )
  i956.maxSpin = i957[4]
  i956.fadeDelay = i957[5]
  i956.fadeDuration = i957[6]
  return i956
}

Deserializers["Game.Gameplay.TileEntity"] = function (request, data, root) {
  var i958 = root || request.c( 'Game.Gameplay.TileEntity' )
  var i959 = data
  request.r(i959[0], i959[1], 0, i958, 'spriteRenderer')
  request.r(i959[2], i959[3], 0, i958, 'box')
  var i961 = i959[4]
  var i960 = []
  for(var i = 0; i < i961.length; i += 2) {
  request.r(i961[i + 0], i961[i + 1], 2, i960, '')
  }
  i958.crackStages = i960
  return i958
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i962 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i963 = data
  i962.pivot = new pc.Vec2( i963[0], i963[1] )
  i962.anchorMin = new pc.Vec2( i963[2], i963[3] )
  i962.anchorMax = new pc.Vec2( i963[4], i963[5] )
  i962.sizeDelta = new pc.Vec2( i963[6], i963[7] )
  i962.anchoredPosition3D = new pc.Vec3( i963[8], i963[9], i963[10] )
  i962.rotation = new pc.Quat(i963[11], i963[12], i963[13], i963[14])
  i962.scale = new pc.Vec3( i963[15], i963[16], i963[17] )
  return i962
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i964 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i965 = data
  i964.planeDistance = i965[0]
  i964.referencePixelsPerUnit = i965[1]
  i964.isFallbackOverlay = !!i965[2]
  i964.renderMode = i965[3]
  i964.renderOrder = i965[4]
  i964.sortingLayerName = i965[5]
  i964.sortingOrder = i965[6]
  i964.scaleFactor = i965[7]
  request.r(i965[8], i965[9], 0, i964, 'worldCamera')
  i964.overrideSorting = !!i965[10]
  i964.pixelPerfect = !!i965[11]
  i964.targetDisplay = i965[12]
  i964.overridePixelPerfect = !!i965[13]
  i964.enabled = !!i965[14]
  return i964
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i966 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i967 = data
  i966.m_UiScaleMode = i967[0]
  i966.m_ReferencePixelsPerUnit = i967[1]
  i966.m_ScaleFactor = i967[2]
  i966.m_ReferenceResolution = new pc.Vec2( i967[3], i967[4] )
  i966.m_ScreenMatchMode = i967[5]
  i966.m_MatchWidthOrHeight = i967[6]
  i966.m_PhysicalUnit = i967[7]
  i966.m_FallbackScreenDPI = i967[8]
  i966.m_DefaultSpriteDPI = i967[9]
  i966.m_DynamicPixelsPerUnit = i967[10]
  i966.m_PresetInfoIsWorld = !!i967[11]
  return i966
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i968 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i969 = data
  i968.m_IgnoreReversedGraphics = !!i969[0]
  i968.m_BlockingObjects = i969[1]
  i968.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i969[2] )
  return i968
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i970 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i971 = data
  i970.m_Alpha = i971[0]
  i970.m_Interactable = !!i971[1]
  i970.m_BlocksRaycasts = !!i971[2]
  i970.m_IgnoreParentGroups = !!i971[3]
  i970.enabled = !!i971[4]
  return i970
}

Deserializers["Game.UI.ItemUnlockPopup"] = function (request, data, root) {
  var i972 = root || request.c( 'Game.UI.ItemUnlockPopup' )
  var i973 = data
  request.r(i973[0], i973[1], 0, i972, 'group')
  request.r(i973[2], i973[3], 0, i972, 'panel')
  request.r(i973[4], i973[5], 0, i972, 'icon')
  request.r(i973[6], i973[7], 0, i972, 'title')
  request.r(i973[8], i973[9], 0, i972, 'body')
  request.r(i973[10], i973[11], 0, i972, 'timeTaskIcon')
  request.r(i973[12], i973[13], 0, i972, 'killTaskIcon')
  request.r(i973[14], i973[15], 0, i972, 'normalCreatureIcon')
  request.r(i973[16], i973[17], 0, i972, 'zombieCreatureIcon')
  request.r(i973[18], i973[19], 0, i972, 'watchButton')
  request.r(i973[20], i973[21], 0, i972, 'closeButton')
  request.r(i973[22], i973[23], 0, i972, 'closeLabel')
  i972.closeLabelWithWatch = i973[24]
  i972.closeLabelTaskOnly = i973[25]
  request.r(i973[26], i973[27], 0, i972, 'dimButton')
  i972.fadeDuration = i973[28]
  i972.openFromScale = i973[29]
  return i972
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i974 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i975 = data
  i974.cullTransparentMesh = !!i975[0]
  return i974
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i976 = root || request.c( 'UnityEngine.UI.Image' )
  var i977 = data
  request.r(i977[0], i977[1], 0, i976, 'm_Sprite')
  i976.m_Type = i977[2]
  i976.m_PreserveAspect = !!i977[3]
  i976.m_FillCenter = !!i977[4]
  i976.m_FillMethod = i977[5]
  i976.m_FillAmount = i977[6]
  i976.m_FillClockwise = !!i977[7]
  i976.m_FillOrigin = i977[8]
  i976.m_UseSpriteMesh = !!i977[9]
  i976.m_PixelsPerUnitMultiplier = i977[10]
  request.r(i977[11], i977[12], 0, i976, 'm_Material')
  i976.m_Maskable = !!i977[13]
  i976.m_Color = new pc.Color(i977[14], i977[15], i977[16], i977[17])
  i976.m_RaycastTarget = !!i977[18]
  i976.m_RaycastPadding = new pc.Vec4( i977[19], i977[20], i977[21], i977[22] )
  return i976
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i978 = root || request.c( 'UnityEngine.UI.Button' )
  var i979 = data
  i978.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i979[0], i978.m_OnClick)
  i978.m_Navigation = request.d('UnityEngine.UI.Navigation', i979[1], i978.m_Navigation)
  i978.m_Transition = i979[2]
  i978.m_Colors = request.d('UnityEngine.UI.ColorBlock', i979[3], i978.m_Colors)
  i978.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i979[4], i978.m_SpriteState)
  i978.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i979[5], i978.m_AnimationTriggers)
  i978.m_Interactable = !!i979[6]
  request.r(i979[7], i979[8], 0, i978, 'm_TargetGraphic')
  return i978
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i980 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i981 = data
  i980.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i981[0], i980.m_PersistentCalls)
  return i980
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i982 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i983 = data
  var i985 = i983[0]
  var i984 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i985.length; i += 1) {
    i984.add(request.d('UnityEngine.Events.PersistentCall', i985[i + 0]));
  }
  i982.m_Calls = i984
  return i982
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i988 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i989 = data
  request.r(i989[0], i989[1], 0, i988, 'm_Target')
  i988.m_TargetAssemblyTypeName = i989[2]
  i988.m_MethodName = i989[3]
  i988.m_Mode = i989[4]
  i988.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i989[5], i988.m_Arguments)
  i988.m_CallState = i989[6]
  return i988
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i990 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i991 = data
  i990.m_Mode = i991[0]
  i990.m_WrapAround = !!i991[1]
  request.r(i991[2], i991[3], 0, i990, 'm_SelectOnUp')
  request.r(i991[4], i991[5], 0, i990, 'm_SelectOnDown')
  request.r(i991[6], i991[7], 0, i990, 'm_SelectOnLeft')
  request.r(i991[8], i991[9], 0, i990, 'm_SelectOnRight')
  return i990
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i992 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i993 = data
  i992.m_NormalColor = new pc.Color(i993[0], i993[1], i993[2], i993[3])
  i992.m_HighlightedColor = new pc.Color(i993[4], i993[5], i993[6], i993[7])
  i992.m_PressedColor = new pc.Color(i993[8], i993[9], i993[10], i993[11])
  i992.m_SelectedColor = new pc.Color(i993[12], i993[13], i993[14], i993[15])
  i992.m_DisabledColor = new pc.Color(i993[16], i993[17], i993[18], i993[19])
  i992.m_ColorMultiplier = i993[20]
  i992.m_FadeDuration = i993[21]
  return i992
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i994 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i995 = data
  request.r(i995[0], i995[1], 0, i994, 'm_HighlightedSprite')
  request.r(i995[2], i995[3], 0, i994, 'm_PressedSprite')
  request.r(i995[4], i995[5], 0, i994, 'm_SelectedSprite')
  request.r(i995[6], i995[7], 0, i994, 'm_DisabledSprite')
  return i994
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i996 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i997 = data
  i996.m_NormalTrigger = i997[0]
  i996.m_HighlightedTrigger = i997[1]
  i996.m_PressedTrigger = i997[2]
  i996.m_SelectedTrigger = i997[3]
  i996.m_DisabledTrigger = i997[4]
  return i996
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i998 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i999 = data
  i998.m_hasFontAssetChanged = !!i999[0]
  request.r(i999[1], i999[2], 0, i998, 'm_baseMaterial')
  i998.m_maskOffset = new pc.Vec4( i999[3], i999[4], i999[5], i999[6] )
  i998.m_text = i999[7]
  i998.m_isRightToLeft = !!i999[8]
  request.r(i999[9], i999[10], 0, i998, 'm_fontAsset')
  request.r(i999[11], i999[12], 0, i998, 'm_sharedMaterial')
  var i1001 = i999[13]
  var i1000 = []
  for(var i = 0; i < i1001.length; i += 2) {
  request.r(i1001[i + 0], i1001[i + 1], 2, i1000, '')
  }
  i998.m_fontSharedMaterials = i1000
  request.r(i999[14], i999[15], 0, i998, 'm_fontMaterial')
  var i1003 = i999[16]
  var i1002 = []
  for(var i = 0; i < i1003.length; i += 2) {
  request.r(i1003[i + 0], i1003[i + 1], 2, i1002, '')
  }
  i998.m_fontMaterials = i1002
  i998.m_fontColor32 = UnityEngine.Color32.ConstructColor(i999[17], i999[18], i999[19], i999[20])
  i998.m_fontColor = new pc.Color(i999[21], i999[22], i999[23], i999[24])
  i998.m_enableVertexGradient = !!i999[25]
  i998.m_colorMode = i999[26]
  i998.m_fontColorGradient = request.d('TMPro.VertexGradient', i999[27], i998.m_fontColorGradient)
  request.r(i999[28], i999[29], 0, i998, 'm_fontColorGradientPreset')
  request.r(i999[30], i999[31], 0, i998, 'm_spriteAsset')
  i998.m_tintAllSprites = !!i999[32]
  request.r(i999[33], i999[34], 0, i998, 'm_StyleSheet')
  i998.m_TextStyleHashCode = i999[35]
  i998.m_overrideHtmlColors = !!i999[36]
  i998.m_faceColor = UnityEngine.Color32.ConstructColor(i999[37], i999[38], i999[39], i999[40])
  i998.m_fontSize = i999[41]
  i998.m_fontSizeBase = i999[42]
  i998.m_fontWeight = i999[43]
  i998.m_enableAutoSizing = !!i999[44]
  i998.m_fontSizeMin = i999[45]
  i998.m_fontSizeMax = i999[46]
  i998.m_fontStyle = i999[47]
  i998.m_HorizontalAlignment = i999[48]
  i998.m_VerticalAlignment = i999[49]
  i998.m_textAlignment = i999[50]
  i998.m_characterSpacing = i999[51]
  i998.m_characterHorizontalScale = i999[52]
  i998.m_wordSpacing = i999[53]
  i998.m_lineSpacing = i999[54]
  i998.m_lineSpacingMax = i999[55]
  i998.m_paragraphSpacing = i999[56]
  i998.m_charWidthMaxAdj = i999[57]
  i998.m_TextWrappingMode = i999[58]
  i998.m_wordWrappingRatios = i999[59]
  i998.m_overflowMode = i999[60]
  request.r(i999[61], i999[62], 0, i998, 'm_linkedTextComponent')
  request.r(i999[63], i999[64], 0, i998, 'parentLinkedComponent')
  i998.m_enableKerning = !!i999[65]
  var i1005 = i999[66]
  var i1004 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i1005.length; i += 1) {
    i1004.add(i1005[i + 0]);
  }
  i998.m_ActiveFontFeatures = i1004
  i998.m_enableExtraPadding = !!i999[67]
  i998.checkPaddingRequired = !!i999[68]
  i998.m_isRichText = !!i999[69]
  i998.m_parseCtrlCharacters = !!i999[70]
  i998.m_isOrthographic = !!i999[71]
  i998.m_isCullingEnabled = !!i999[72]
  i998.m_horizontalMapping = i999[73]
  i998.m_verticalMapping = i999[74]
  i998.m_uvLineOffset = i999[75]
  i998.m_geometrySortingOrder = i999[76]
  i998.m_IsTextObjectScaleStatic = !!i999[77]
  i998.m_VertexBufferAutoSizeReduction = !!i999[78]
  i998.m_useMaxVisibleDescender = !!i999[79]
  i998.m_pageToDisplay = i999[80]
  i998.m_margin = new pc.Vec4( i999[81], i999[82], i999[83], i999[84] )
  i998.m_isUsingLegacyAnimationComponent = !!i999[85]
  i998.m_isVolumetricText = !!i999[86]
  request.r(i999[87], i999[88], 0, i998, 'm_Material')
  i998.m_EmojiFallbackSupport = !!i999[89]
  i998.m_Maskable = !!i999[90]
  i998.m_Color = new pc.Color(i999[91], i999[92], i999[93], i999[94])
  i998.m_RaycastTarget = !!i999[95]
  i998.m_RaycastPadding = new pc.Vec4( i999[96], i999[97], i999[98], i999[99] )
  return i998
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i1006 = root || request.c( 'TMPro.VertexGradient' )
  var i1007 = data
  i1006.topLeft = new pc.Color(i1007[0], i1007[1], i1007[2], i1007[3])
  i1006.topRight = new pc.Color(i1007[4], i1007[5], i1007[6], i1007[7])
  i1006.bottomLeft = new pc.Color(i1007[8], i1007[9], i1007[10], i1007[11])
  i1006.bottomRight = new pc.Color(i1007[12], i1007[13], i1007[14], i1007[15])
  return i1006
}

Deserializers["Game.UI.UnlockToast"] = function (request, data, root) {
  var i1010 = root || request.c( 'Game.UI.UnlockToast' )
  var i1011 = data
  request.r(i1011[0], i1011[1], 0, i1010, 'group')
  request.r(i1011[2], i1011[3], 0, i1010, 'panel')
  request.r(i1011[4], i1011[5], 0, i1010, 'icon')
  request.r(i1011[6], i1011[7], 0, i1010, 'title')
  request.r(i1011[8], i1011[9], 0, i1010, 'itemName')
  i1010.slideDuration = i1011[10]
  i1010.holdDuration = i1011[11]
  i1010.slideDistance = i1011[12]
  return i1010
}

Deserializers["Game.UI.CategoryTabBar"] = function (request, data, root) {
  var i1012 = root || request.c( 'Game.UI.CategoryTabBar' )
  var i1013 = data
  request.r(i1013[0], i1013[1], 0, i1012, 'tabButtonPrefab')
  request.r(i1013[2], i1013[3], 0, i1012, 'container')
  return i1012
}

Deserializers["UnityEngine.UI.ScrollRect"] = function (request, data, root) {
  var i1014 = root || request.c( 'UnityEngine.UI.ScrollRect' )
  var i1015 = data
  request.r(i1015[0], i1015[1], 0, i1014, 'm_Content')
  i1014.m_Horizontal = !!i1015[2]
  i1014.m_Vertical = !!i1015[3]
  i1014.m_MovementType = i1015[4]
  i1014.m_Elasticity = i1015[5]
  i1014.m_Inertia = !!i1015[6]
  i1014.m_DecelerationRate = i1015[7]
  i1014.m_ScrollSensitivity = i1015[8]
  request.r(i1015[9], i1015[10], 0, i1014, 'm_Viewport')
  request.r(i1015[11], i1015[12], 0, i1014, 'm_HorizontalScrollbar')
  request.r(i1015[13], i1015[14], 0, i1014, 'm_VerticalScrollbar')
  i1014.m_HorizontalScrollbarVisibility = i1015[15]
  i1014.m_VerticalScrollbarVisibility = i1015[16]
  i1014.m_HorizontalScrollbarSpacing = i1015[17]
  i1014.m_VerticalScrollbarSpacing = i1015[18]
  i1014.m_OnValueChanged = request.d('UnityEngine.UI.ScrollRect+ScrollRectEvent', i1015[19], i1014.m_OnValueChanged)
  return i1014
}

Deserializers["UnityEngine.UI.ScrollRect+ScrollRectEvent"] = function (request, data, root) {
  var i1016 = root || request.c( 'UnityEngine.UI.ScrollRect+ScrollRectEvent' )
  var i1017 = data
  i1016.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1017[0], i1016.m_PersistentCalls)
  return i1016
}

Deserializers["Game.UI.NonDrawingGraphic"] = function (request, data, root) {
  var i1018 = root || request.c( 'Game.UI.NonDrawingGraphic' )
  var i1019 = data
  request.r(i1019[0], i1019[1], 0, i1018, 'm_Material')
  i1018.m_Color = new pc.Color(i1019[2], i1019[3], i1019[4], i1019[5])
  i1018.m_RaycastTarget = !!i1019[6]
  i1018.m_RaycastPadding = new pc.Vec4( i1019[7], i1019[8], i1019[9], i1019[10] )
  return i1018
}

Deserializers["UnityEngine.UI.RectMask2D"] = function (request, data, root) {
  var i1020 = root || request.c( 'UnityEngine.UI.RectMask2D' )
  var i1021 = data
  i1020.m_Padding = new pc.Vec4( i1021[0], i1021[1], i1021[2], i1021[3] )
  i1020.m_Softness = new pc.Vec2( i1021[4], i1021[5] )
  return i1020
}

Deserializers["UnityEngine.UI.HorizontalLayoutGroup"] = function (request, data, root) {
  var i1022 = root || request.c( 'UnityEngine.UI.HorizontalLayoutGroup' )
  var i1023 = data
  i1022.m_Spacing = i1023[0]
  i1022.m_ChildForceExpandWidth = !!i1023[1]
  i1022.m_ChildForceExpandHeight = !!i1023[2]
  i1022.m_ChildControlWidth = !!i1023[3]
  i1022.m_ChildControlHeight = !!i1023[4]
  i1022.m_ChildScaleWidth = !!i1023[5]
  i1022.m_ChildScaleHeight = !!i1023[6]
  i1022.m_ReverseArrangement = !!i1023[7]
  i1022.m_Padding = UnityEngine.RectOffset.FromPaddings(i1023[8], i1023[9], i1023[10], i1023[11])
  i1022.m_ChildAlignment = i1023[12]
  return i1022
}

Deserializers["UnityEngine.UI.LayoutElement"] = function (request, data, root) {
  var i1024 = root || request.c( 'UnityEngine.UI.LayoutElement' )
  var i1025 = data
  i1024.m_IgnoreLayout = !!i1025[0]
  i1024.m_MinWidth = i1025[1]
  i1024.m_MinHeight = i1025[2]
  i1024.m_PreferredWidth = i1025[3]
  i1024.m_PreferredHeight = i1025[4]
  i1024.m_FlexibleWidth = i1025[5]
  i1024.m_FlexibleHeight = i1025[6]
  i1024.m_LayoutPriority = i1025[7]
  return i1024
}

Deserializers["UnityEngine.UI.ContentSizeFitter"] = function (request, data, root) {
  var i1026 = root || request.c( 'UnityEngine.UI.ContentSizeFitter' )
  var i1027 = data
  i1026.m_HorizontalFit = i1027[0]
  i1026.m_VerticalFit = i1027[1]
  return i1026
}

Deserializers["Game.UI.PaletteGrid"] = function (request, data, root) {
  var i1028 = root || request.c( 'Game.UI.PaletteGrid' )
  var i1029 = data
  request.r(i1029[0], i1029[1], 0, i1028, 'cardPrefab')
  request.r(i1029[2], i1029[3], 0, i1028, 'container')
  return i1028
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i1030 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i1031 = data
  request.r(i1031[0], i1031[1], 0, i1030, 'm_Texture')
  i1030.m_UVRect = UnityEngine.Rect.MinMaxRect(i1031[2], i1031[3], i1031[4], i1031[5])
  request.r(i1031[6], i1031[7], 0, i1030, 'm_Material')
  i1030.m_Maskable = !!i1031[8]
  i1030.m_Color = new pc.Color(i1031[9], i1031[10], i1031[11], i1031[12])
  i1030.m_RaycastTarget = !!i1031[13]
  i1030.m_RaycastPadding = new pc.Vec4( i1031[14], i1031[15], i1031[16], i1031[17] )
  return i1030
}

Deserializers["UnityEngine.UI.GridLayoutGroup"] = function (request, data, root) {
  var i1032 = root || request.c( 'UnityEngine.UI.GridLayoutGroup' )
  var i1033 = data
  i1032.m_StartCorner = i1033[0]
  i1032.m_StartAxis = i1033[1]
  i1032.m_CellSize = new pc.Vec2( i1033[2], i1033[3] )
  i1032.m_Spacing = new pc.Vec2( i1033[4], i1033[5] )
  i1032.m_Constraint = i1033[6]
  i1032.m_ConstraintCount = i1033[7]
  i1032.m_Padding = UnityEngine.RectOffset.FromPaddings(i1033[8], i1033[9], i1033[10], i1033[11])
  i1032.m_ChildAlignment = i1033[12]
  return i1032
}

Deserializers["Game.UI.ToolStripPanel"] = function (request, data, root) {
  var i1034 = root || request.c( 'Game.UI.ToolStripPanel' )
  var i1035 = data
  request.r(i1035[0], i1035[1], 0, i1034, 'collapseButton')
  request.r(i1035[2], i1035[3], 0, i1034, 'collapseIcon')
  request.r(i1035[4], i1035[5], 0, i1034, 'swapButton')
  request.r(i1035[6], i1035[7], 0, i1034, 'deleteButton')
  request.r(i1035[8], i1035[9], 0, i1034, 'linkButton')
  request.r(i1035[10], i1035[11], 0, i1034, 'resetButton')
  request.r(i1035[12], i1035[13], 0, i1034, 'panelToCollapse')
  i1034.collapseDuration = i1035[14]
  i1034.startCollapsed = !!i1035[15]
  i1034.slideDown = !!i1035[16]
  i1034.iconExpandedZ = i1035[17]
  i1034.iconCollapsedZ = i1035[18]
  request.r(i1035[19], i1035[20], 0, i1034, 'swapIcon')
  request.r(i1035[21], i1035[22], 0, i1034, 'swapFacingSprite')
  request.r(i1035[23], i1035[24], 0, i1034, 'swapToBackgroundSprite')
  request.r(i1035[25], i1035[26], 0, i1034, 'swapToSolidSprite')
  request.r(i1035[27], i1035[28], 0, i1034, 'resetIcon')
  i1034.resetSpinDuration = i1035[29]
  request.r(i1035[30], i1035[31], 0, i1034, 'bgReadySprite')
  request.r(i1035[32], i1035[33], 0, i1034, 'bgActiveSprite')
  request.r(i1035[34], i1035[35], 0, i1034, 'bgUnactiveSprite')
  return i1034
}

Deserializers["Game.UI.UIButtonBounce"] = function (request, data, root) {
  var i1036 = root || request.c( 'Game.UI.UIButtonBounce' )
  var i1037 = data
  i1036.pressedScale = i1037[0]
  i1036.pressDuration = i1037[1]
  i1036.releaseDuration = i1037[2]
  i1036.overshoot = i1037[3]
  return i1036
}

Deserializers["Game.UI.SafeAreaFitter"] = function (request, data, root) {
  var i1038 = root || request.c( 'Game.UI.SafeAreaFitter' )
  var i1039 = data
  i1038.reserveBannerSpace = !!i1039[0]
  return i1038
}

Deserializers["Game.UI.CornerMenuPanel"] = function (request, data, root) {
  var i1040 = root || request.c( 'Game.UI.CornerMenuPanel' )
  var i1041 = data
  request.r(i1041[0], i1041[1], 0, i1040, 'revealedRowRoot')
  request.r(i1041[2], i1041[3], 0, i1040, 'toggleButton')
  request.r(i1041[4], i1041[5], 0, i1040, 'toggleIcon')
  request.r(i1041[6], i1041[7], 0, i1040, 'menuSprite')
  request.r(i1041[8], i1041[9], 0, i1040, 'closeSprite')
  request.r(i1041[10], i1041[11], 0, i1040, 'soundButton')
  request.r(i1041[12], i1041[13], 0, i1040, 'soundIcon')
  request.r(i1041[14], i1041[15], 0, i1040, 'soundOnSprite')
  request.r(i1041[16], i1041[17], 0, i1040, 'soundOffSprite')
  request.r(i1041[18], i1041[19], 0, i1040, 'waterButton')
  request.r(i1041[20], i1041[21], 0, i1040, 'bloodIcon')
  request.r(i1041[22], i1041[23], 0, i1040, 'bloodOnSprite')
  request.r(i1041[24], i1041[25], 0, i1040, 'bloodOffSprite')
  request.r(i1041[26], i1041[27], 0, i1040, 'locationButton')
  i1040.mapSelectionScreenKey = i1041[28]
  request.r(i1041[29], i1041[30], 0, i1040, 'mailButton')
  request.r(i1041[31], i1041[32], 0, i1040, 'mailInteractButton')
  i1040.mailScreenKey = i1041[33]
  i1040.mailSlideOffset = i1041[34]
  var i1043 = i1041[35]
  var i1042 = []
  for(var i = 0; i < i1043.length; i += 2) {
  request.r(i1043[i + 0], i1043[i + 1], 2, i1042, '')
  }
  i1040.revealSequence = i1042
  i1040.staggerDelay = i1041[36]
  i1040.slideDuration = i1041[37]
  i1040.revealEase = i1041[38]
  i1040.collapseEase = i1041[39]
  return i1040
}

Deserializers["Game.UI.MailButton"] = function (request, data, root) {
  var i1046 = root || request.c( 'Game.UI.MailButton' )
  var i1047 = data
  request.r(i1047[0], i1047[1], 0, i1046, 'unreadBadge')
  request.r(i1047[2], i1047[3], 0, i1046, 'icon')
  request.r(i1047[4], i1047[5], 0, i1046, 'idleSprite')
  request.r(i1047[6], i1047[7], 0, i1046, 'unreadSprite')
  request.r(i1047[8], i1047[9], 0, i1046, 'collectionPrefab')
  i1046.bobHeight = i1047[10]
  i1046.bobDuration = i1047[11]
  return i1046
}

Deserializers["Game.UI.SideSliderPanel"] = function (request, data, root) {
  var i1048 = root || request.c( 'Game.UI.SideSliderPanel' )
  var i1049 = data
  request.r(i1049[0], i1049[1], 0, i1048, 'slider')
  i1048.idleDelay = i1049[2]
  i1048.fadeDuration = i1049[3]
  i1048.fadedAlpha = i1049[4]
  request.r(i1049[5], i1049[6], 0, i1048, 'handleIcon')
  i1048.bounceScale = i1049[7]
  i1048.bounceDuration = i1049[8]
  return i1048
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i1050 = root || request.c( 'UnityEngine.UI.Slider' )
  var i1051 = data
  request.r(i1051[0], i1051[1], 0, i1050, 'm_FillRect')
  request.r(i1051[2], i1051[3], 0, i1050, 'm_HandleRect')
  i1050.m_Direction = i1051[4]
  i1050.m_MinValue = i1051[5]
  i1050.m_MaxValue = i1051[6]
  i1050.m_WholeNumbers = !!i1051[7]
  i1050.m_Value = i1051[8]
  i1050.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i1051[9], i1050.m_OnValueChanged)
  i1050.m_Navigation = request.d('UnityEngine.UI.Navigation', i1051[10], i1050.m_Navigation)
  i1050.m_Transition = i1051[11]
  i1050.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1051[12], i1050.m_Colors)
  i1050.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1051[13], i1050.m_SpriteState)
  i1050.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1051[14], i1050.m_AnimationTriggers)
  i1050.m_Interactable = !!i1051[15]
  request.r(i1051[16], i1051[17], 0, i1050, 'm_TargetGraphic')
  return i1050
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i1052 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i1053 = data
  i1052.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1053[0], i1052.m_PersistentCalls)
  return i1052
}

Deserializers["Game.UI.WeaponSelectPanel"] = function (request, data, root) {
  var i1054 = root || request.c( 'Game.UI.WeaponSelectPanel' )
  var i1055 = data
  i1054.pickAction = i1055[0]
  request.r(i1055[1], i1055[2], 0, i1054, 'bootstrap')
  var i1057 = i1055[3]
  var i1056 = []
  for(var i = 0; i < i1057.length; i += 1) {
    i1056.push( request.d('Game.UI.WeaponSelectPanel+Option', i1057[i + 0]) );
  }
  i1054.options = i1056
  request.r(i1055[4], i1055[5], 0, i1054, 'prompt')
  request.r(i1055[6], i1055[7], 0, i1054, 'dropHint')
  request.r(i1055[8], i1055[9], 0, i1054, 'nextPanel')
  i1054.nextPanelDelay = i1055[10]
  i1054.showOnReset = !!i1055[11]
  i1054.hideDelay = i1055[12]
  i1054.hideDuration = i1055[13]
  i1054.hideEase = i1055[14]
  i1054.showDuration = i1055[15]
  i1054.showEase = i1055[16]
  i1054.hideMargin = i1055[17]
  return i1054
}

Deserializers["Game.UI.WeaponSelectPanel+Option"] = function (request, data, root) {
  var i1060 = root || request.c( 'Game.UI.WeaponSelectPanel+Option' )
  var i1061 = data
  request.r(i1061[0], i1061[1], 0, i1060, 'button')
  request.r(i1061[2], i1061[3], 0, i1060, 'weapon')
  request.r(i1061[4], i1061[5], 0, i1060, 'selectedFrame')
  return i1060
}

Deserializers["Game.UI.WeaponTutorialHand"] = function (request, data, root) {
  var i1062 = root || request.c( 'Game.UI.WeaponTutorialHand' )
  var i1063 = data
  request.r(i1063[0], i1063[1], 0, i1062, 'hand')
  var i1065 = i1063[2]
  var i1064 = []
  for(var i = 0; i < i1065.length; i += 2) {
  request.r(i1065[i + 0], i1065[i + 1], 2, i1064, '')
  }
  i1062.targets = i1064
  i1062.tapOffset = new pc.Vec2( i1063[3], i1063[4] )
  i1062.moveTime = i1063[5]
  i1062.tapTime = i1063[6]
  i1062.holdTime = i1063[7]
  i1062.pressScale = i1063[8]
  return i1062
}

Deserializers["Game.UI.CardRowFit"] = function (request, data, root) {
  var i1066 = root || request.c( 'Game.UI.CardRowFit' )
  var i1067 = data
  request.r(i1067[0], i1067[1], 0, i1066, 'content')
  i1066.sideMargin = i1067[2]
  i1066.maxScale = i1067[3]
  i1066.baseHeight = i1067[4]
  return i1066
}

Deserializers["Game.UI.TapHintHand"] = function (request, data, root) {
  var i1068 = root || request.c( 'Game.UI.TapHintHand' )
  var i1069 = data
  i1068.pressScale = i1069[0]
  i1068.pressDip = i1069[1]
  i1068.pressTime = i1069[2]
  i1068.releaseTime = i1069[3]
  i1068.holdTime = i1069[4]
  return i1068
}

Deserializers["Game.UI.PlayableIntro"] = function (request, data, root) {
  var i1070 = root || request.c( 'Game.UI.PlayableIntro' )
  var i1071 = data
  request.r(i1071[0], i1071[1], 0, i1070, 'bootstrap')
  request.r(i1071[2], i1071[3], 0, i1070, 'cameraController')
  request.r(i1071[4], i1071[5], 0, i1070, 'weaponPanel')
  request.r(i1071[6], i1071[7], 0, i1070, 'panHint')
  request.r(i1071[8], i1071[9], 0, i1070, 'panHand')
  i1070.swipeDistance = i1071[10]
  i1070.swipeTime = i1071[11]
  i1070.panDistance = i1071[12]
  i1070.noPanFallback = i1071[13]
  request.r(i1071[14], i1071[15], 0, i1070, 'nextButton')
  request.r(i1071[16], i1071[17], 0, i1070, 'zombieCaption')
  i1070.zombieCaptionFormat = i1071[18]
  i1070.zombieCaptionSingle = i1071[19]
  i1070.useCustomWarning = !!i1071[20]
  i1070.customWarning = i1071[21]
  i1070.zombieShotTime = i1071[22]
  i1070.zombieShotSize = i1071[23]
  i1070.zombieShotMargin = new pc.Vec2( i1071[24], i1071[25] )
  i1070.zombieHold = i1071[26]
  request.r(i1071[27], i1071[28], 0, i1070, 'title')
  request.r(i1071[29], i1071[30], 0, i1070, 'loseText')
  i1070.slamDelay = i1071[31]
  i1070.slamTime = i1071[32]
  i1070.slamFromScale = i1071[33]
  i1070.slamShake = i1071[34]
  i1070.playerShotTime = i1071[35]
  i1070.playerShotSize = i1071[36]
  i1070.playerShotOffset = new pc.Vec2( i1071[37], i1071[38] )
  request.r(i1071[39], i1071[40], 0, i1070, 'startButton')
  i1070.pulseScale = i1071[41]
  i1070.pulseTime = i1071[42]
  i1070.releaseTime = i1071[43]
  i1070.startCameraX = i1071[44]
  return i1070
}

Deserializers["Game.UI.GameResult"] = function (request, data, root) {
  var i1072 = root || request.c( 'Game.UI.GameResult' )
  var i1073 = data
  request.r(i1073[0], i1073[1], 0, i1072, 'bootstrap')
  request.r(i1073[2], i1073[3], 0, i1072, 'intro')
  request.r(i1073[4], i1073[5], 0, i1072, 'specialPanel')
  request.r(i1073[6], i1073[7], 0, i1072, 'curePotion')
  request.r(i1073[8], i1073[9], 0, i1072, 'winScreen')
  request.r(i1073[10], i1073[11], 0, i1072, 'failScreen')
  request.r(i1073[12], i1073[13], 0, i1072, 'tryAgainButton')
  request.r(i1073[14], i1073[15], 0, i1072, 'restartLevelButton')
  i1072.skipIntroOnReplay = !!i1073[16]
  i1072.showDelay = i1073[17]
  i1072.checkInterval = i1073[18]
  return i1072
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i1074 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i1075 = data
  request.r(i1075[0], i1075[1], 0, i1074, 'clip')
  request.r(i1075[2], i1075[3], 0, i1074, 'outputAudioMixerGroup')
  i1074.playOnAwake = !!i1075[4]
  i1074.loop = !!i1075[5]
  i1074.time = i1075[6]
  i1074.volume = i1075[7]
  i1074.pitch = i1075[8]
  i1074.enabled = !!i1075[9]
  return i1074
}

Deserializers["Game.UI.ButtonPulse"] = function (request, data, root) {
  var i1076 = root || request.c( 'Game.UI.ButtonPulse' )
  var i1077 = data
  i1076.pulseScale = i1077[0]
  i1076.pulseTime = i1077[1]
  i1076.startDelay = i1077[2]
  return i1076
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i1078 = root || request.c( 'UnityEngine.UI.Text' )
  var i1079 = data
  i1078.m_FontData = request.d('UnityEngine.UI.FontData', i1079[0], i1078.m_FontData)
  i1078.m_Text = i1079[1]
  request.r(i1079[2], i1079[3], 0, i1078, 'm_Material')
  i1078.m_Maskable = !!i1079[4]
  i1078.m_Color = new pc.Color(i1079[5], i1079[6], i1079[7], i1079[8])
  i1078.m_RaycastTarget = !!i1079[9]
  i1078.m_RaycastPadding = new pc.Vec4( i1079[10], i1079[11], i1079[12], i1079[13] )
  return i1078
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i1080 = root || request.c( 'UnityEngine.UI.FontData' )
  var i1081 = data
  request.r(i1081[0], i1081[1], 0, i1080, 'm_Font')
  i1080.m_FontSize = i1081[2]
  i1080.m_FontStyle = i1081[3]
  i1080.m_BestFit = !!i1081[4]
  i1080.m_MinSize = i1081[5]
  i1080.m_MaxSize = i1081[6]
  i1080.m_Alignment = i1081[7]
  i1080.m_AlignByGeometry = !!i1081[8]
  i1080.m_RichText = !!i1081[9]
  i1080.m_HorizontalOverflow = i1081[10]
  i1080.m_VerticalOverflow = i1081[11]
  i1080.m_LineSpacing = i1081[12]
  return i1080
}

Deserializers["Game.UI.CategoryTabButton"] = function (request, data, root) {
  var i1082 = root || request.c( 'Game.UI.CategoryTabButton' )
  var i1083 = data
  request.r(i1083[0], i1083[1], 0, i1082, 'icon')
  request.r(i1083[2], i1083[3], 0, i1082, 'selectedFrame')
  return i1082
}

Deserializers["Game.UI.PaletteItemCard"] = function (request, data, root) {
  var i1084 = root || request.c( 'Game.UI.PaletteItemCard' )
  var i1085 = data
  request.r(i1085[0], i1085[1], 0, i1084, 'icon')
  request.r(i1085[2], i1085[3], 0, i1084, 'selectedFrame')
  i1084.iconPadding = i1085[4]
  request.r(i1085[5], i1085[6], 0, i1084, 'lockedOverlaySprite')
  request.r(i1085[7], i1085[8], 0, i1084, 'adBadgeSprite')
  request.r(i1085[9], i1085[10], 0, i1084, 'taskBadgeSprite')
  i1084.badgeSize = new pc.Vec2( i1085[11], i1085[12] )
  i1084.badgeOffset = new pc.Vec2( i1085[13], i1085[14] )
  i1084.lockedIconTint = new pc.Color(i1085[15], i1085[16], i1085[17], i1085[18])
  return i1084
}

Deserializers["Game.UI.UnlockCollectionScreen"] = function (request, data, root) {
  var i1086 = root || request.c( 'Game.UI.UnlockCollectionScreen' )
  var i1087 = data
  request.r(i1087[0], i1087[1], 0, i1086, 'group')
  request.r(i1087[2], i1087[3], 0, i1086, 'panel')
  request.r(i1087[4], i1087[5], 0, i1086, 'scrollRect')
  request.r(i1087[6], i1087[7], 0, i1086, 'content')
  request.r(i1087[8], i1087[9], 0, i1086, 'cardPrefab')
  request.r(i1087[10], i1087[11], 0, i1086, 'closeButton')
  request.r(i1087[12], i1087[13], 0, i1086, 'dimButton')
  i1086.rowSpacing = i1087[14]
  i1086.rowHeight = i1087[15]
  request.r(i1087[16], i1087[17], 0, i1086, 'arrowSprite')
  i1086.arrowSize = new pc.Vec2( i1087[18], i1087[19] )
  i1086.arrowActive = new pc.Color(i1087[20], i1087[21], i1087[22], i1087[23])
  i1086.arrowDim = new pc.Color(i1087[24], i1087[25], i1087[26], i1087[27])
  i1086.fadeDuration = i1087[28]
  i1086.openFromScale = i1087[29]
  return i1086
}

Deserializers["UnityEngine.UI.VerticalLayoutGroup"] = function (request, data, root) {
  var i1088 = root || request.c( 'UnityEngine.UI.VerticalLayoutGroup' )
  var i1089 = data
  i1088.m_Spacing = i1089[0]
  i1088.m_ChildForceExpandWidth = !!i1089[1]
  i1088.m_ChildForceExpandHeight = !!i1089[2]
  i1088.m_ChildControlWidth = !!i1089[3]
  i1088.m_ChildControlHeight = !!i1089[4]
  i1088.m_ChildScaleWidth = !!i1089[5]
  i1088.m_ChildScaleHeight = !!i1089[6]
  i1088.m_ReverseArrangement = !!i1089[7]
  i1088.m_Padding = UnityEngine.RectOffset.FromPaddings(i1089[8], i1089[9], i1089[10], i1089[11])
  i1088.m_ChildAlignment = i1089[12]
  return i1088
}

Deserializers["Game.UI.UnlockCollectionCard"] = function (request, data, root) {
  var i1090 = root || request.c( 'Game.UI.UnlockCollectionCard' )
  var i1091 = data
  request.r(i1091[0], i1091[1], 0, i1090, 'background')
  request.r(i1091[2], i1091[3], 0, i1090, 'icon')
  request.r(i1091[4], i1091[5], 0, i1090, 'itemName')
  request.r(i1091[6], i1091[7], 0, i1090, 'requirement')
  request.r(i1091[8], i1091[9], 0, i1090, 'progressLabel')
  request.r(i1091[10], i1091[11], 0, i1090, 'progressFill')
  request.r(i1091[12], i1091[13], 0, i1090, 'ownedMark')
  i1090.unlockedTint = new pc.Color(i1091[14], i1091[15], i1091[16], i1091[17])
  i1090.availableTint = new pc.Color(i1091[18], i1091[19], i1091[20], i1091[21])
  i1090.gatedTint = new pc.Color(i1091[22], i1091[23], i1091[24], i1091[25])
  i1090.unlockedBg = new pc.Color(i1091[26], i1091[27], i1091[28], i1091[29])
  i1090.availableBg = new pc.Color(i1091[30], i1091[31], i1091[32], i1091[33])
  i1090.gatedBg = new pc.Color(i1091[34], i1091[35], i1091[36], i1091[37])
  return i1090
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i1092 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i1093 = data
  i1092.name = i1093[0]
  i1092.index = i1093[1]
  i1092.startup = !!i1093[2]
  return i1092
}

Deserializers["Game.Gameplay.PlayableBootstrap"] = function (request, data, root) {
  var i1094 = root || request.c( 'Game.Gameplay.PlayableBootstrap' )
  var i1095 = data
  request.r(i1095[0], i1095[1], 0, i1094, 'gameConfig')
  i1094.detectDeviceTier = !!i1095[2]
  i1094.deviceTier = i1095[3]
  request.r(i1095[4], i1095[5], 0, i1094, 'unlockPopupPrefab')
  request.r(i1095[6], i1095[7], 0, i1094, 'unlockToastPrefab')
  i1094.mapBounds = UnityEngine.Rect.MinMaxRect(i1095[8], i1095[9], i1095[10], i1095[11])
  request.r(i1095[12], i1095[13], 0, i1094, 'tilesRoot')
  var i1097 = i1095[14]
  var i1096 = []
  for(var i = 0; i < i1097.length; i += 2) {
  request.r(i1097[i + 0], i1097[i + 1], 2, i1096, '')
  }
  i1094.spawnPoints = i1096
  request.r(i1095[15], i1095[16], 0, i1094, 'zombieItem')
  i1094.zombieCount = i1095[17]
  i1094.zombieSpawnX = new pc.Vec2( i1095[18], i1095[19] )
  i1094.zombieSpawnY = i1095[20]
  i1094.zombieMinGap = i1095[21]
  return i1094
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i1100 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i1101 = data
  i1100.aspect = i1101[0]
  i1100.orthographic = !!i1101[1]
  i1100.orthographicSize = i1101[2]
  i1100.backgroundColor = new pc.Color(i1101[3], i1101[4], i1101[5], i1101[6])
  i1100.nearClipPlane = i1101[7]
  i1100.farClipPlane = i1101[8]
  i1100.fieldOfView = i1101[9]
  i1100.depth = i1101[10]
  i1100.clearFlags = i1101[11]
  i1100.cullingMask = i1101[12]
  i1100.rect = i1101[13]
  request.r(i1101[14], i1101[15], 0, i1100, 'targetTexture')
  i1100.usePhysicalProperties = !!i1101[16]
  i1100.focalLength = i1101[17]
  i1100.sensorSize = new pc.Vec2( i1101[18], i1101[19] )
  i1100.lensShift = new pc.Vec2( i1101[20], i1101[21] )
  i1100.gateFit = i1101[22]
  i1100.commandBufferCount = i1101[23]
  i1100.cameraType = i1101[24]
  i1100.enabled = !!i1101[25]
  return i1100
}

Deserializers["Game.Gameplay.CameraController"] = function (request, data, root) {
  var i1102 = root || request.c( 'Game.Gameplay.CameraController' )
  var i1103 = data
  request.r(i1103[0], i1103[1], 0, i1102, 'targetCamera')
  request.r(i1103[2], i1103[3], 0, i1102, 'config')
  i1102.lockZoom = !!i1103[4]
  i1102.minView = new pc.Vec2( i1103[5], i1103[6] )
  return i1102
}

Deserializers["Game.Gameplay.ItemSpawnTool"] = function (request, data, root) {
  var i1104 = root || request.c( 'Game.Gameplay.ItemSpawnTool' )
  var i1105 = data
  request.r(i1105[0], i1105[1], 0, i1104, 'targetCamera')
  i1104.spawnCooldown = i1105[2]
  return i1104
}

Deserializers["Game.Gameplay.LinkTool"] = function (request, data, root) {
  var i1106 = root || request.c( 'Game.Gameplay.LinkTool' )
  var i1107 = data
  request.r(i1107[0], i1107[1], 0, i1106, 'targetCamera')
  request.r(i1107[2], i1107[3], 0, i1106, 'lineTexture')
  i1106.lineWidth = i1107[4]
  i1106.lineColour = new pc.Color(i1107[5], i1107[6], i1107[7], i1107[8])
  request.r(i1107[9], i1107[10], 0, i1106, 'nodeSprite')
  i1106.nodeScale = i1107[11]
  return i1106
}

Deserializers["Game.Gameplay.DragTool"] = function (request, data, root) {
  var i1108 = root || request.c( 'Game.Gameplay.DragTool' )
  var i1109 = data
  request.r(i1109[0], i1109[1], 0, i1108, 'targetCamera')
  request.r(i1109[2], i1109[3], 0, i1108, 'config')
  request.r(i1109[4], i1109[5], 0, i1108, 'spawnTool')
  return i1108
}

Deserializers["Game.Gameplay.CameraPanZoom"] = function (request, data, root) {
  var i1110 = root || request.c( 'Game.Gameplay.CameraPanZoom' )
  var i1111 = data
  request.r(i1111[0], i1111[1], 0, i1110, 'controller')
  request.r(i1111[2], i1111[3], 0, i1110, 'spawnTool')
  request.r(i1111[4], i1111[5], 0, i1110, 'dragTool')
  return i1110
}

Deserializers["Game.Gameplay.ItemSpawnPoint"] = function (request, data, root) {
  var i1112 = root || request.c( 'Game.Gameplay.ItemSpawnPoint' )
  var i1113 = data
  request.r(i1113[0], i1113[1], 0, i1112, 'item')
  i1112.facing = i1113[2]
  i1112.isPlayer = !!i1113[3]
  i1112.dormant = !!i1113[4]
  return i1112
}

Deserializers["Game.Gameplay.MapTile"] = function (request, data, root) {
  var i1114 = root || request.c( 'Game.Gameplay.MapTile' )
  var i1115 = data
  request.r(i1115[0], i1115[1], 0, i1114, 'item')
  return i1114
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i1116 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i1117 = data
  request.r(i1117[0], i1117[1], 0, i1116, 'm_FirstSelected')
  i1116.m_sendNavigationEvents = !!i1117[2]
  i1116.m_DragThreshold = i1117[3]
  return i1116
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i1118 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i1119 = data
  i1118.m_HorizontalAxis = i1119[0]
  i1118.m_VerticalAxis = i1119[1]
  i1118.m_SubmitButton = i1119[2]
  i1118.m_CancelButton = i1119[3]
  i1118.m_InputActionsPerSecond = i1119[4]
  i1118.m_RepeatDelay = i1119[5]
  i1118.m_ForceModuleActive = !!i1119[6]
  i1118.m_SendPointerHoverToParent = !!i1119[7]
  return i1118
}

Deserializers["LunaController"] = function (request, data, root) {
  var i1120 = root || request.c( 'LunaController' )
  var i1121 = data
  i1120.UseTime = !!i1121[0]
  i1120.TimePlay = i1121[1]
  request.r(i1121[2], i1121[3], 0, i1120, 'LogoTexture')
  i1120.AppName = i1121[4]
  i1120.UseCustomBG = !!i1121[5]
  request.r(i1121[6], i1121[7], 0, i1120, 'BGTexture')
  i1120.UseCustomWarning = !!i1121[8]
  i1120.WarningText = i1121[9]
  i1120.ZombieCount = i1121[10]
  i1120.MaxRestart = i1121[11]
  i1120.EndPlay = !!i1121[12]
  i1120.WeaponCTA = !!i1121[13]
  i1120.SpecialCTA = !!i1121[14]
  i1120.LimitDrop = !!i1121[15]
  i1120.CountDrop = i1121[16]
  i1120.GrowZombie = !!i1121[17]
  request.r(i1121[18], i1121[19], 0, i1120, 'logo')
  request.r(i1121[20], i1121[21], 0, i1120, 'nameText')
  request.r(i1121[22], i1121[23], 0, i1120, 'bootstrap')
  request.r(i1121[24], i1121[25], 0, i1120, 'intro')
  request.r(i1121[26], i1121[27], 0, i1120, 'customBG')
  var i1123 = i1121[28]
  var i1122 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i1123.length; i += 2) {
  request.r(i1123[i + 0], i1123[i + 1], 1, i1122, '')
  }
  i1120.CTA = i1122
  request.r(i1121[29], i1121[30], 0, i1120, 'endCard')
  return i1120
}

Deserializers["AudioController"] = function (request, data, root) {
  var i1126 = root || request.c( 'AudioController' )
  var i1127 = data
  request.r(i1127[0], i1127[1], 0, i1126, 'BGM')
  request.r(i1127[2], i1127[3], 0, i1126, 'musicSource')
  return i1126
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i1128 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i1129 = data
  i1128.ambientIntensity = i1129[0]
  i1128.reflectionIntensity = i1129[1]
  i1128.ambientMode = i1129[2]
  i1128.ambientLight = new pc.Color(i1129[3], i1129[4], i1129[5], i1129[6])
  i1128.ambientSkyColor = new pc.Color(i1129[7], i1129[8], i1129[9], i1129[10])
  i1128.ambientGroundColor = new pc.Color(i1129[11], i1129[12], i1129[13], i1129[14])
  i1128.ambientEquatorColor = new pc.Color(i1129[15], i1129[16], i1129[17], i1129[18])
  i1128.fogColor = new pc.Color(i1129[19], i1129[20], i1129[21], i1129[22])
  i1128.fogEndDistance = i1129[23]
  i1128.fogStartDistance = i1129[24]
  i1128.fogDensity = i1129[25]
  i1128.fog = !!i1129[26]
  request.r(i1129[27], i1129[28], 0, i1128, 'skybox')
  i1128.fogMode = i1129[29]
  var i1131 = i1129[30]
  var i1130 = []
  for(var i = 0; i < i1131.length; i += 1) {
    i1130.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i1131[i + 0]) );
  }
  i1128.lightmaps = i1130
  i1128.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i1129[31], i1128.lightProbes)
  i1128.lightmapsMode = i1129[32]
  i1128.mixedBakeMode = i1129[33]
  i1128.environmentLightingMode = i1129[34]
  i1128.ambientProbe = new pc.SphericalHarmonicsL2(i1129[35])
  request.r(i1129[36], i1129[37], 0, i1128, 'customReflection')
  request.r(i1129[38], i1129[39], 0, i1128, 'defaultReflection')
  i1128.defaultReflectionMode = i1129[40]
  i1128.defaultReflectionResolution = i1129[41]
  i1128.sunLightObjectId = i1129[42]
  i1128.pixelLightCount = i1129[43]
  i1128.defaultReflectionHDR = !!i1129[44]
  i1128.hasLightDataAsset = !!i1129[45]
  i1128.hasManualGenerate = !!i1129[46]
  return i1128
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i1134 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i1135 = data
  request.r(i1135[0], i1135[1], 0, i1134, 'lightmapColor')
  request.r(i1135[2], i1135[3], 0, i1134, 'lightmapDirection')
  request.r(i1135[4], i1135[5], 0, i1134, 'shadowMask')
  return i1134
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i1136 = root || new UnityEngine.LightProbes()
  var i1137 = data
  return i1136
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i1144 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i1145 = data
  var i1147 = i1145[0]
  var i1146 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i1147.length; i += 1) {
    i1146.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i1147[i + 0]));
  }
  i1144.ShaderCompilationErrors = i1146
  i1144.name = i1145[1]
  i1144.guid = i1145[2]
  var i1149 = i1145[3]
  var i1148 = []
  for(var i = 0; i < i1149.length; i += 1) {
    i1148.push( i1149[i + 0] );
  }
  i1144.shaderDefinedKeywords = i1148
  var i1151 = i1145[4]
  var i1150 = []
  for(var i = 0; i < i1151.length; i += 1) {
    i1150.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i1151[i + 0]) );
  }
  i1144.passes = i1150
  var i1153 = i1145[5]
  var i1152 = []
  for(var i = 0; i < i1153.length; i += 1) {
    i1152.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i1153[i + 0]) );
  }
  i1144.usePasses = i1152
  var i1155 = i1145[6]
  var i1154 = []
  for(var i = 0; i < i1155.length; i += 1) {
    i1154.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i1155[i + 0]) );
  }
  i1144.defaultParameterValues = i1154
  request.r(i1145[7], i1145[8], 0, i1144, 'unityFallbackShader')
  i1144.readDepth = !!i1145[9]
  i1144.hasDepthOnlyPass = !!i1145[10]
  i1144.isCreatedByShaderGraph = !!i1145[11]
  i1144.disableBatching = !!i1145[12]
  i1144.compiled = !!i1145[13]
  return i1144
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i1158 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i1159 = data
  i1158.shaderName = i1159[0]
  i1158.errorMessage = i1159[1]
  return i1158
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i1164 = root || new pc.UnityShaderPass()
  var i1165 = data
  i1164.id = i1165[0]
  i1164.subShaderIndex = i1165[1]
  i1164.name = i1165[2]
  i1164.passType = i1165[3]
  i1164.grabPassTextureName = i1165[4]
  i1164.usePass = !!i1165[5]
  i1164.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1165[6], i1164.zTest)
  i1164.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1165[7], i1164.zWrite)
  i1164.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1165[8], i1164.culling)
  i1164.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1165[9], i1164.blending)
  i1164.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1165[10], i1164.alphaBlending)
  i1164.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1165[11], i1164.colorWriteMask)
  i1164.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1165[12], i1164.offsetUnits)
  i1164.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1165[13], i1164.offsetFactor)
  i1164.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1165[14], i1164.stencilRef)
  i1164.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1165[15], i1164.stencilReadMask)
  i1164.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1165[16], i1164.stencilWriteMask)
  i1164.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1165[17], i1164.stencilOp)
  i1164.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1165[18], i1164.stencilOpFront)
  i1164.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1165[19], i1164.stencilOpBack)
  var i1167 = i1165[20]
  var i1166 = []
  for(var i = 0; i < i1167.length; i += 1) {
    i1166.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i1167[i + 0]) );
  }
  i1164.tags = i1166
  var i1169 = i1165[21]
  var i1168 = []
  for(var i = 0; i < i1169.length; i += 1) {
    i1168.push( i1169[i + 0] );
  }
  i1164.passDefinedKeywords = i1168
  var i1171 = i1165[22]
  var i1170 = []
  for(var i = 0; i < i1171.length; i += 1) {
    i1170.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i1171[i + 0]) );
  }
  i1164.passDefinedKeywordGroups = i1170
  var i1173 = i1165[23]
  var i1172 = []
  for(var i = 0; i < i1173.length; i += 1) {
    i1172.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1173[i + 0]) );
  }
  i1164.variants = i1172
  var i1175 = i1165[24]
  var i1174 = []
  for(var i = 0; i < i1175.length; i += 1) {
    i1174.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1175[i + 0]) );
  }
  i1164.excludedVariants = i1174
  i1164.hasDepthReader = !!i1165[25]
  return i1164
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i1176 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i1177 = data
  i1176.val = i1177[0]
  i1176.name = i1177[1]
  return i1176
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i1178 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i1179 = data
  i1178.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1179[0], i1178.src)
  i1178.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1179[1], i1178.dst)
  i1178.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1179[2], i1178.op)
  return i1178
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i1180 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i1181 = data
  i1180.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1181[0], i1180.pass)
  i1180.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1181[1], i1180.fail)
  i1180.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1181[2], i1180.zFail)
  i1180.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1181[3], i1180.comp)
  return i1180
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i1184 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i1185 = data
  i1184.name = i1185[0]
  i1184.value = i1185[1]
  return i1184
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i1188 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i1189 = data
  var i1191 = i1189[0]
  var i1190 = []
  for(var i = 0; i < i1191.length; i += 1) {
    i1190.push( i1191[i + 0] );
  }
  i1188.keywords = i1190
  i1188.hasDiscard = !!i1189[1]
  return i1188
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i1194 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i1195 = data
  i1194.passId = i1195[0]
  i1194.subShaderIndex = i1195[1]
  var i1197 = i1195[2]
  var i1196 = []
  for(var i = 0; i < i1197.length; i += 1) {
    i1196.push( i1197[i + 0] );
  }
  i1194.keywords = i1196
  i1194.vertexProgram = i1195[3]
  i1194.fragmentProgram = i1195[4]
  i1194.exportedForWebGl2 = !!i1195[5]
  i1194.readDepth = !!i1195[6]
  return i1194
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i1200 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i1201 = data
  request.r(i1201[0], i1201[1], 0, i1200, 'shader')
  i1200.pass = i1201[2]
  return i1200
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i1204 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i1205 = data
  i1204.name = i1205[0]
  i1204.type = i1205[1]
  i1204.value = new pc.Vec4( i1205[2], i1205[3], i1205[4], i1205[5] )
  i1204.textureValue = i1205[6]
  i1204.shaderPropertyFlag = i1205[7]
  return i1204
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i1206 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i1207 = data
  i1206.name = i1207[0]
  request.r(i1207[1], i1207[2], 0, i1206, 'texture')
  i1206.aabb = i1207[3]
  i1206.vertices = i1207[4]
  i1206.triangles = i1207[5]
  i1206.textureRect = UnityEngine.Rect.MinMaxRect(i1207[6], i1207[7], i1207[8], i1207[9])
  i1206.packedRect = UnityEngine.Rect.MinMaxRect(i1207[10], i1207[11], i1207[12], i1207[13])
  i1206.border = new pc.Vec4( i1207[14], i1207[15], i1207[16], i1207[17] )
  i1206.transparency = i1207[18]
  i1206.bounds = i1207[19]
  i1206.pixelsPerUnit = i1207[20]
  i1206.textureWidth = i1207[21]
  i1206.textureHeight = i1207[22]
  i1206.nativeSize = new pc.Vec2( i1207[23], i1207[24] )
  i1206.pivot = new pc.Vec2( i1207[25], i1207[26] )
  i1206.textureRectOffset = new pc.Vec2( i1207[27], i1207[28] )
  return i1206
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i1208 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i1209 = data
  i1208.name = i1209[0]
  return i1208
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i1210 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i1211 = data
  i1210.name = i1211[0]
  i1210.ascent = i1211[1]
  i1210.originalLineHeight = i1211[2]
  i1210.fontSize = i1211[3]
  var i1213 = i1211[4]
  var i1212 = []
  for(var i = 0; i < i1213.length; i += 1) {
    i1212.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i1213[i + 0]) );
  }
  i1210.characterInfo = i1212
  request.r(i1211[5], i1211[6], 0, i1210, 'texture')
  i1210.originalFontSize = i1211[7]
  return i1210
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i1216 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i1217 = data
  i1216.index = i1217[0]
  i1216.advance = i1217[1]
  i1216.bearing = i1217[2]
  i1216.glyphWidth = i1217[3]
  i1216.glyphHeight = i1217[4]
  i1216.minX = i1217[5]
  i1216.maxX = i1217[6]
  i1216.minY = i1217[7]
  i1216.maxY = i1217[8]
  i1216.uvBottomLeftX = i1217[9]
  i1216.uvBottomLeftY = i1217[10]
  i1216.uvBottomRightX = i1217[11]
  i1216.uvBottomRightY = i1217[12]
  i1216.uvTopLeftX = i1217[13]
  i1216.uvTopLeftY = i1217[14]
  i1216.uvTopRightX = i1217[15]
  i1216.uvTopRightY = i1217[16]
  return i1216
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i1218 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i1219 = data
  i1218.name = i1219[0]
  i1218.bytes64 = i1219[1]
  i1218.data = i1219[2]
  return i1218
}

Deserializers["Game.Data.GameConfigSO"] = function (request, data, root) {
  var i1220 = root || request.c( 'Game.Data.GameConfigSO' )
  var i1221 = data
  i1220.targetFrameRate = i1221[0]
  i1220.frameBudget = request.d('Game.Data.FrameBudgetConfig', i1221[1], i1220.frameBudget)
  i1220.lowTierMaxMemoryMB = i1221[2]
  i1220.highTierMinMemoryMB = i1221[3]
  i1220.highTierMinCores = i1221[4]
  var i1223 = i1221[5]
  var i1222 = []
  for(var i = 0; i < i1223.length; i += 2) {
  request.r(i1223[i + 0], i1223[i + 1], 2, i1222, '')
  }
  i1220.categories = i1222
  var i1225 = i1221[6]
  var i1224 = []
  for(var i = 0; i < i1225.length; i += 2) {
  request.r(i1225[i + 0], i1225[i + 1], 2, i1224, '')
  }
  i1220.indestructibleItems = i1224
  request.r(i1221[7], i1221[8], 0, i1220, 'banIcon')
  i1220.banHoldSeconds = i1221[9]
  i1220.banFadeSeconds = i1221[10]
  request.r(i1221[11], i1221[12], 0, i1220, 'backdropTile')
  request.r(i1221[13], i1221[14], 0, i1220, 'sfx')
  request.r(i1221[15], i1221[16], 0, i1220, 'spawnEffect')
  request.r(i1221[17], i1221[18], 0, i1220, 'bloodEffect')
  request.r(i1221[19], i1221[20], 0, i1220, 'spriteFlashMaterial')
  return i1220
}

Deserializers["Game.Data.FrameBudgetConfig"] = function (request, data, root) {
  var i1226 = root || request.c( 'Game.Data.FrameBudgetConfig' )
  var i1227 = data
  i1226.simMsPerFrame = i1227[0]
  i1226.tierScaleLow = i1227[1]
  i1226.tierScaleMid = i1227[2]
  i1226.tierScaleHigh = i1227[3]
  var i1229 = i1227[4]
  var i1228 = []
  for(var i = 0; i < i1229.length; i += 1) {
    i1228.push( request.d('Game.Data.FrameBudgetConfig+CategoryCap', i1229[i + 0]) );
  }
  i1226.categoryCaps = i1228
  return i1226
}

Deserializers["Game.Data.FrameBudgetConfig+CategoryCap"] = function (request, data, root) {
  var i1232 = root || request.c( 'Game.Data.FrameBudgetConfig+CategoryCap' )
  var i1233 = data
  i1232.category = i1233[0]
  i1232.capPerFrame = i1233[1]
  return i1232
}

Deserializers["Game.Data.UICategorySO"] = function (request, data, root) {
  var i1238 = root || request.c( 'Game.Data.UICategorySO' )
  var i1239 = data
  i1238.categoryId = i1239[0]
  i1238.displayName = i1239[1]
  request.r(i1239[2], i1239[3], 0, i1238, 'icon')
  i1238.sortOrder = i1239[4]
  i1238.fullBleedIcons = !!i1239[5]
  var i1241 = i1239[6]
  var i1240 = new (System.Collections.Generic.List$1(Bridge.ns('Game.Data.ItemSO')))
  for(var i = 0; i < i1241.length; i += 2) {
  request.r(i1241[i + 0], i1241[i + 1], 1, i1240, '')
  }
  i1238.items = i1240
  return i1238
}

Deserializers["Game.Data.ItemSO"] = function (request, data, root) {
  var i1244 = root || request.c( 'Game.Data.ItemSO' )
  var i1245 = data
  i1244.itemId = i1245[0]
  i1244.displayName = i1245[1]
  request.r(i1245[2], i1245[3], 0, i1244, 'icon')
  i1244.iconRotation = i1245[4]
  request.r(i1245[5], i1245[6], 0, i1244, 'prefab')
  i1244.type = i1245[7]
  i1244.creature = request.d('Game.Data.CreatureStats', i1245[8], i1244.creature)
  i1244.weapon = request.d('Game.Data.WeaponStats', i1245[9], i1244.weapon)
  i1244.tile = request.d('Game.Data.TileStats', i1245[10], i1244.tile)
  i1244.explosive = request.d('Game.Data.ExplosiveStats', i1245[11], i1244.explosive)
  i1244.prop = request.d('Game.Data.PropStats', i1245[12], i1244.prop)
  i1244.wearable = request.d('Game.Data.WearableStats', i1245[13], i1244.wearable)
  i1244.fragments = request.d('Game.Data.FragmentProfile', i1245[14], i1244.fragments)
  request.r(i1245[15], i1245[16], 0, i1244, 'category')
  i1244.unlock = request.d('Game.Data.ItemUnlock', i1245[17], i1244.unlock)
  return i1244
}

Deserializers["Game.Data.CreatureStats"] = function (request, data, root) {
  var i1246 = root || request.c( 'Game.Data.CreatureStats' )
  var i1247 = data
  i1246.type = i1247[0]
  i1246.maxHealth = i1247[1]
  i1246.infectable = !!i1247[2]
  request.r(i1247[3], i1247[4], 0, i1246, 'infectedForm')
  request.r(i1247[5], i1247[6], 0, i1246, 'curedForm')
  request.r(i1247[7], i1247[8], 0, i1246, 'torso')
  request.r(i1247[9], i1247[10], 0, i1246, 'head')
  request.r(i1247[11], i1247[12], 0, i1246, 'leftArm')
  request.r(i1247[13], i1247[14], 0, i1246, 'rightArm')
  request.r(i1247[15], i1247[16], 0, i1246, 'leftLeg')
  request.r(i1247[17], i1247[18], 0, i1246, 'rightLeg')
  request.r(i1247[19], i1247[20], 0, i1246, 'lodSprite')
  i1246.bloodColor = new pc.Color(i1247[21], i1247[22], i1247[23], i1247[24])
  i1246.behaviorKind = i1247[25]
  i1246.moveSpeed = i1247[26]
  i1246.detectionRadius = i1247[27]
  var i1249 = i1247[28]
  var i1248 = []
  for(var i = 0; i < i1249.length; i += 2) {
  request.r(i1249[i + 0], i1249[i + 1], 2, i1248, '')
  }
  i1246.hurtClips = i1248
  i1246.hurtVoiceChance = i1247[29]
  request.r(i1247[30], i1247[31], 0, i1246, 'deathClip')
  request.r(i1247[32], i1247[33], 0, i1246, 'infectedClip')
  var i1251 = i1247[34]
  var i1250 = []
  for(var i = 0; i < i1251.length; i += 2) {
  request.r(i1251[i + 0], i1251[i + 1], 2, i1250, '')
  }
  i1246.idleVoiceClips = i1250
  i1246.idleVoiceInterval = new pc.Vec2( i1247[35], i1247[36] )
  return i1246
}

Deserializers["Game.Data.WeaponStats"] = function (request, data, root) {
  var i1254 = root || request.c( 'Game.Data.WeaponStats' )
  var i1255 = data
  i1254.kind = i1255[0]
  i1254.pickupRadius = i1255[1]
  i1254.range = i1255[2]
  i1254.fireRate = i1255[3]
  i1254.damage = i1255[4]
  i1254.knockback = i1255[5]
  i1254.recoil = i1255[6]
  i1254.projectileSpeed = i1255[7]
  i1254.muzzleOffset = new pc.Vec2( i1255[8], i1255[9] )
  var i1257 = i1255[10]
  var i1256 = []
  for(var i = 0; i < i1257.length; i += 1) {
    i1256.push( request.d('Game.Data.WeaponEffect', i1257[i + 0]) );
  }
  i1254.fireEffects = i1256
  var i1259 = i1255[11]
  var i1258 = []
  for(var i = 0; i < i1259.length; i += 1) {
    i1258.push( request.d('Game.Data.WeaponHitEffect', i1259[i + 0]) );
  }
  i1254.hitEffects = i1258
  request.r(i1255[12], i1255[13], 0, i1254, 'projectileSprite')
  i1254.projectileScale = i1255[14]
  i1254.projectileRotation = i1255[15]
  i1254.hideOnShot = !!i1255[16]
  i1254.reappearLead = i1255[17]
  i1254.pelletCount = i1255[18]
  i1254.spreadDegrees = i1255[19]
  request.r(i1255[20], i1255[21], 0, i1254, 'launchedItem')
  i1254.launchAngle = i1255[22]
  i1254.launchGravity = i1255[23]
  i1254.windupAngle = i1255[24]
  i1254.followAngle = i1255[25]
  i1254.armSpeed = i1255[26]
  i1254.impactKick = i1255[27]
  i1254.grip = i1255[28]
  i1254.readyArmAngle = i1255[29]
  i1254.useReadyStance = !!i1255[30]
  i1254.supportArmOffset = i1255[31]
  i1254.gripPoint = new pc.Vec2( i1255[32], i1255[33] )
  i1254.gripRotation = i1255[34]
  i1254.scale = i1255[35]
  i1254.sortingLayer = i1255[36]
  i1254.sortingOrder = i1255[37]
  var i1261 = i1255[38]
  var i1260 = []
  for(var i = 0; i < i1261.length; i += 2) {
  request.r(i1261[i + 0], i1261[i + 1], 2, i1260, '')
  }
  i1254.attackClips = i1260
  i1254.attackVolume = i1255[39]
  i1254.attackPitch = i1255[40]
  i1254.fitFireRate = !!i1255[41]
  i1254.attackPitchJitter = i1255[42]
  var i1263 = i1255[43]
  var i1262 = []
  for(var i = 0; i < i1263.length; i += 2) {
  request.r(i1263[i + 0], i1263[i + 1], 2, i1262, '')
  }
  i1254.hitClips = i1262
  var i1265 = i1255[44]
  var i1264 = []
  for(var i = 0; i < i1265.length; i += 2) {
  request.r(i1265[i + 0], i1265[i + 1], 2, i1264, '')
  }
  i1254.pickupClips = i1264
  return i1254
}

Deserializers["Game.Data.WeaponEffect"] = function (request, data, root) {
  var i1268 = root || request.c( 'Game.Data.WeaponEffect' )
  var i1269 = data
  request.r(i1269[0], i1269[1], 0, i1268, 'prefab')
  i1268.offset = new pc.Vec2( i1269[2], i1269[3] )
  i1268.rotation = i1269[4]
  i1268.scale = i1269[5]
  i1268.attached = !!i1269[6]
  return i1268
}

Deserializers["Game.Data.WeaponHitEffect"] = function (request, data, root) {
  var i1272 = root || request.c( 'Game.Data.WeaponHitEffect' )
  var i1273 = data
  request.r(i1273[0], i1273[1], 0, i1272, 'prefab')
  i1272.offset = new pc.Vec2( i1273[2], i1273[3] )
  i1272.rotation = i1273[4]
  i1272.scale = i1273[5]
  i1272.attached = !!i1273[6]
  return i1272
}

Deserializers["Game.Data.TileStats"] = function (request, data, root) {
  var i1274 = root || request.c( 'Game.Data.TileStats' )
  var i1275 = data
  i1274.isBackgroundTile = !!i1275[0]
  i1274.maxHealth = i1275[1]
  i1274.crackRecoverDelay = i1275[2]
  i1274.crackRecoverSeconds = i1275[3]
  request.r(i1275[4], i1275[5], 0, i1274, 'placeClip')
  request.r(i1275[6], i1275[7], 0, i1274, 'breakClip')
  return i1274
}

Deserializers["Game.Data.ExplosiveStats"] = function (request, data, root) {
  var i1276 = root || request.c( 'Game.Data.ExplosiveStats' )
  var i1277 = data
  i1276.kind = i1277[0]
  i1276.trigger = i1277[1]
  i1276.fuseSeconds = i1277[2]
  i1276.scale = i1277[3]
  i1276.bodyShape = i1277[4]
  i1276.noseAngle = i1277[5]
  i1276.radius = i1277[6]
  i1276.damage = i1277[7]
  i1276.force = i1277[8]
  i1276.blastArc = i1277[9]
  i1276.blastFacing = i1277[10]
  request.r(i1277[11], i1277[12], 0, i1276, 'detonateEffect')
  i1276.detonateEffectScale = i1277[13]
  i1276.screenShakeStrength = i1277[14]
  i1276.screenShakeDuration = i1277[15]
  i1276.thrust = i1277[16]
  i1276.maxSpeed = i1277[17]
  request.r(i1277[18], i1277[19], 0, i1276, 'trailEffect')
  i1276.trailOffset = i1277[20]
  i1276.trailScale = i1277[21]
  i1276.blinkColor = new pc.Color(i1277[22], i1277[23], i1277[24], i1277[25])
  i1276.blinkStartInterval = i1277[26]
  i1276.blinkEndInterval = i1277[27]
  request.r(i1277[28], i1277[29], 0, i1276, 'smokeEffect')
  i1276.smokeSeconds = i1277[30]
  i1276.smokeScale = i1277[31]
  i1276.armSeconds = i1277[32]
  i1276.settleSpeed = i1277[33]
  request.r(i1277[34], i1277[35], 0, i1276, 'armedSprite')
  i1276.triggerOffset = new pc.Vec2( i1277[36], i1277[37] )
  i1276.triggerSize = new pc.Vec2( i1277[38], i1277[39] )
  var i1279 = i1277[40]
  var i1278 = []
  for(var i = 0; i < i1279.length; i += 2) {
  request.r(i1279[i + 0], i1279[i + 1], 2, i1278, '')
  }
  i1276.detonateFrames = i1278
  i1276.detonateFrameRate = i1277[41]
  request.r(i1277[42], i1277[43], 0, i1276, 'armClip')
  request.r(i1277[44], i1277[45], 0, i1276, 'flightClip')
  var i1281 = i1277[46]
  var i1280 = []
  for(var i = 0; i < i1281.length; i += 2) {
  request.r(i1281[i + 0], i1281[i + 1], 2, i1280, '')
  }
  i1276.explodeClips = i1280
  i1276.explodeVolume = i1277[47]
  return i1276
}

Deserializers["Game.Data.PropStats"] = function (request, data, root) {
  var i1282 = root || request.c( 'Game.Data.PropStats' )
  var i1283 = data
  i1282.maxHealth = i1283[0]
  i1282.shardCount = i1283[1]
  i1282.breakOnContact = !!i1283[2]
  i1282.breakableBy = i1283[3]
  i1282.breakImpulse = i1283[4]
  i1282.burstRadius = i1283[5]
  var i1285 = i1283[6]
  var i1284 = []
  for(var i = 0; i < i1285.length; i += 1) {
    i1284.push( request.d('Game.Data.CreatureEffect', i1285[i + 0]) );
  }
  i1282.burstEffects = i1284
  request.r(i1283[7], i1283[8], 0, i1282, 'burstEffect')
  i1282.burstEffectScale = i1283[9]
  i1282.lureRadius = i1283[10]
  i1282.lureCreatures = i1283[11]
  i1282.lureVerb = i1283[12]
  i1282.lureOverridesTarget = !!i1283[13]
  i1282.kickRange = i1283[14]
  i1282.kickForce = i1283[15]
  i1282.kickLift = i1283[16]
  i1282.kickCooldown = i1283[17]
  i1282.kicksToBreak = i1283[18]
  request.r(i1283[19], i1283[20], 0, i1282, 'kickClip')
  i1282.eatSeconds = i1283[21]
  i1282.eatBitesPerSecond = i1283[22]
  request.r(i1283[23], i1283[24], 0, i1282, 'eatClip')
  var i1287 = i1283[25]
  var i1286 = []
  for(var i = 0; i < i1287.length; i += 1) {
    i1286.push( request.d('Game.Data.CreatureEffect', i1287[i + 0]) );
  }
  i1282.eatEffects = i1286
  request.r(i1283[26], i1283[27], 0, i1282, 'breakClip')
  return i1282
}

Deserializers["Game.Data.CreatureEffect"] = function (request, data, root) {
  var i1290 = root || request.c( 'Game.Data.CreatureEffect' )
  var i1291 = data
  i1290.kind = i1291[0]
  i1290.magnitude = i1291[1]
  i1290.duration = i1291[2]
  return i1290
}

Deserializers["Game.Data.WearableStats"] = function (request, data, root) {
  var i1292 = root || request.c( 'Game.Data.WearableStats' )
  var i1293 = data
  i1292.wearRadius = i1293[0]
  i1292.effects = request.d('Game.Data.WearableEffects', i1293[1], i1292.effects)
  i1292.wornOffset = new pc.Vec2( i1293[2], i1293[3] )
  i1292.wornScale = i1293[4]
  i1292.wornRotation = i1293[5]
  var i1295 = i1293[6]
  var i1294 = []
  for(var i = 0; i < i1295.length; i += 1) {
    i1294.push( request.d('Game.Data.WearablePose', i1295[i + 0]) );
  }
  i1292.poses = i1294
  return i1292
}

Deserializers["Game.Data.WearableEffects"] = function (request, data, root) {
  var i1296 = root || request.c( 'Game.Data.WearableEffects' )
  var i1297 = data
  i1296.speedMultiplier = i1297[0]
  i1296.scaleMultiplier = i1297[1]
  i1296.extraJumpBlocks = i1297[2]
  i1296.immuneToInfection = !!i1297[3]
  i1296.ignoredByZombies = !!i1297[4]
  i1296.allowsWeapons = !!i1297[5]
  return i1296
}

Deserializers["Game.Data.WearablePose"] = function (request, data, root) {
  var i1300 = root || request.c( 'Game.Data.WearablePose' )
  var i1301 = data
  request.r(i1301[0], i1301[1], 0, i1300, 'creature')
  i1300.offset = new pc.Vec2( i1301[2], i1301[3] )
  i1300.scale = i1301[4]
  i1300.rotation = i1301[5]
  return i1300
}

Deserializers["Game.Data.FragmentProfile"] = function (request, data, root) {
  var i1302 = root || request.c( 'Game.Data.FragmentProfile' )
  var i1303 = data
  i1302.enabled = !!i1303[0]
  i1302.launchMode = i1303[1]
  i1302.impactSpeed = i1303[2]
  i1302.impactFalloff = i1303[3]
  i1302.impactInfluence = i1303[4]
  i1302.spinJitter = i1303[5]
  i1302.speedVariance = i1303[6]
  i1302.angleVariance = i1303[7]
  i1302.gravityScale = i1303[8]
  i1302.shardMass = i1303[9]
  i1302.collide = !!i1303[10]
  i1302.preciseColliders = !!i1303[11]
  i1302.fadeDelay = i1303[12]
  i1302.fadeDuration = i1303[13]
  var i1305 = i1303[14]
  var i1304 = new (System.Collections.Generic.List$1(Bridge.ns('Game.Data.FragmentPiece')))
  for(var i = 0; i < i1305.length; i += 1) {
    i1304.add(request.d('Game.Data.FragmentPiece', i1305[i + 0]));
  }
  i1302.pieces = i1304
  return i1302
}

Deserializers["Game.Data.FragmentPiece"] = function (request, data, root) {
  var i1308 = root || request.c( 'Game.Data.FragmentPiece' )
  var i1309 = data
  i1308.rect = UnityEngine.Rect.MinMaxRect(i1309[0], i1309[1], i1309[2], i1309[3])
  var i1311 = i1309[4]
  var i1310 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Vector2')))
  for(var i = 0; i < i1311.length; i += 2) {
    i1310.add(new pc.Vec2( i1311[i + 0], i1311[i + 1] ));
  }
  i1308.shape = i1310
  i1308.launchAngle = i1309[5]
  i1308.launchSpeed = i1309[6]
  i1308.torque = i1309[7]
  i1308.scale = i1309[8]
  return i1308
}

Deserializers["Game.Data.ItemUnlock"] = function (request, data, root) {
  var i1312 = root || request.c( 'Game.Data.ItemUnlock' )
  var i1313 = data
  i1312.mode = i1313[0]
  request.r(i1313[1], i1313[2], 0, i1312, 'prerequisite')
  i1312.requirementText = i1313[3]
  i1312.task = request.d('Game.Data.TaskCondition', i1313[4], i1312.task)
  i1312.adsRequired = i1313[5]
  i1312.adPlacement = i1313[6]
  return i1312
}

Deserializers["Game.Data.TaskCondition"] = function (request, data, root) {
  var i1314 = root || request.c( 'Game.Data.TaskCondition' )
  var i1315 = data
  i1314.verb = i1315[0]
  i1314.subject = request.d('Game.Data.ItemFilter', i1315[1], i1314.subject)
  i1314.target = request.d('Game.Data.ItemFilter', i1315[2], i1314.target)
  i1314.requiredCount = i1315[3]
  return i1314
}

Deserializers["Game.Data.ItemFilter"] = function (request, data, root) {
  var i1316 = root || request.c( 'Game.Data.ItemFilter' )
  var i1317 = data
  i1316.mode = i1317[0]
  i1316.itemType = i1317[1]
  request.r(i1317[2], i1317[3], 0, i1316, 'category')
  request.r(i1317[4], i1317[5], 0, i1316, 'specificItem')
  i1316.creatureType = i1317[6]
  return i1316
}

Deserializers["Game.Data.RagdollTuningSO"] = function (request, data, root) {
  var i1318 = root || request.c( 'Game.Data.RagdollTuningSO' )
  var i1319 = data
  i1318.balanceForce = i1319[0]
  i1318.walkLean = i1319[1]
  i1318.airborneStiffness = i1319[2]
  i1318.knockdownImpulse = i1319[3]
  i1318.knockdownRecovery = i1319[4]
  i1318.impactHurtSpeed = i1319[5]
  i1318.impactDamagePerSpeed = i1319[6]
  i1318.impactDamageMax = i1319[7]
  i1318.impactDamageCarried = i1319[8]
  i1318.impactHurtInterval = i1319[9]
  i1318.knockbackScale = i1319[10]
  i1318.knockbackLift = i1319[11]
  i1318.knockbackMaxLift = i1319[12]
  i1318.knockbackRetain = i1319[13]
  i1318.clawKnockback = i1319[14]
  i1318.clawInterval = i1319[15]
  i1318.clawArmThrow = i1319[16]
  i1318.clawInfection = i1319[17]
  i1318.infectionDecay = i1319[18]
  i1318.headSpring = i1319[19]
  i1318.headDamp = i1319[20]
  i1318.neckStrength = i1319[21]
  i1318.hipStrength = i1319[22]
  i1318.muscleGain = i1319[23]
  i1318.muscleMaxSpeed = i1319[24]
  i1318.cadence = i1319[25]
  i1318.hipSwing = i1319[26]
  i1318.hipForwardSign = i1319[27]
  i1318.stepLift = i1319[28]
  i1318.assistGain = i1319[29]
  i1318.pushOffset = i1319[30]
  i1318.stanceFriction = i1319[31]
  i1318.swingFriction = i1319[32]
  i1318.armReachSpread = i1319[33]
  i1318.armReachStrength = i1319[34]
  i1318.reachSway = i1319[35]
  i1318.reachSwaySpeed = i1319[36]
  i1318.reachSettle = i1319[37]
  i1318.armAimCone = i1319[38]
  i1318.armCone = i1319[39]
  i1318.armSwingSpeed = i1319[40]
  i1318.armIdleTorque = i1319[41]
  return i1318
}

Deserializers["Game.Data.SfxLibrarySO"] = function (request, data, root) {
  var i1322 = root || request.c( 'Game.Data.SfxLibrarySO' )
  var i1323 = data
  request.r(i1323[0], i1323[1], 0, i1322, 'uiClick')
  request.r(i1323[2], i1323[3], 0, i1322, 'error')
  request.r(i1323[4], i1323[5], 0, i1322, 'mailArrived')
  request.r(i1323[6], i1323[7], 0, i1322, 'unlockReveal')
  request.r(i1323[8], i1323[9], 0, i1322, 'itemSpawn')
  request.r(i1323[10], i1323[11], 0, i1322, 'itemDelete')
  request.r(i1323[12], i1323[13], 0, i1322, 'itemDrop')
  request.r(i1323[14], i1323[15], 0, i1322, 'tilePlace')
  request.r(i1323[16], i1323[17], 0, i1322, 'tileBreak')
  request.r(i1323[18], i1323[19], 0, i1322, 'propBreak')
  var i1325 = i1323[20]
  var i1324 = []
  for(var i = 0; i < i1325.length; i += 2) {
  request.r(i1325[i + 0], i1325[i + 1], 2, i1324, '')
  }
  i1322.weaponPickup = i1324
  var i1327 = i1323[21]
  var i1326 = []
  for(var i = 0; i < i1327.length; i += 2) {
  request.r(i1327[i + 0], i1327[i + 1], 2, i1326, '')
  }
  i1322.wearablePickup = i1326
  return i1322
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i1328 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i1329 = data
  i1328.normalStyle = i1329[0]
  i1328.normalSpacingOffset = i1329[1]
  i1328.boldStyle = i1329[2]
  i1328.boldSpacing = i1329[3]
  i1328.italicStyle = i1329[4]
  i1328.tabSize = i1329[5]
  request.r(i1329[6], i1329[7], 0, i1328, 'atlas')
  i1328.m_SourceFontFileGUID = i1329[8]
  i1328.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i1329[9], i1328.m_CreationSettings)
  request.r(i1329[10], i1329[11], 0, i1328, 'm_SourceFontFile')
  i1328.m_SourceFontFilePath = i1329[12]
  i1328.m_AtlasPopulationMode = i1329[13]
  i1328.InternalDynamicOS = !!i1329[14]
  var i1331 = i1329[15]
  var i1330 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i1331.length; i += 1) {
    i1330.add(request.d('UnityEngine.TextCore.Glyph', i1331[i + 0]));
  }
  i1328.m_GlyphTable = i1330
  var i1333 = i1329[16]
  var i1332 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i1333.length; i += 1) {
    i1332.add(request.d('TMPro.TMP_Character', i1333[i + 0]));
  }
  i1328.m_CharacterTable = i1332
  var i1335 = i1329[17]
  var i1334 = []
  for(var i = 0; i < i1335.length; i += 2) {
  request.r(i1335[i + 0], i1335[i + 1], 2, i1334, '')
  }
  i1328.m_AtlasTextures = i1334
  i1328.m_AtlasTextureIndex = i1329[18]
  i1328.m_IsMultiAtlasTexturesEnabled = !!i1329[19]
  i1328.m_GetFontFeatures = !!i1329[20]
  i1328.m_ClearDynamicDataOnBuild = !!i1329[21]
  i1328.m_AtlasWidth = i1329[22]
  i1328.m_AtlasHeight = i1329[23]
  i1328.m_AtlasPadding = i1329[24]
  i1328.m_AtlasRenderMode = i1329[25]
  var i1337 = i1329[26]
  var i1336 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1337.length; i += 1) {
    i1336.add(request.d('UnityEngine.TextCore.GlyphRect', i1337[i + 0]));
  }
  i1328.m_UsedGlyphRects = i1336
  var i1339 = i1329[27]
  var i1338 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1339.length; i += 1) {
    i1338.add(request.d('UnityEngine.TextCore.GlyphRect', i1339[i + 0]));
  }
  i1328.m_FreeGlyphRects = i1338
  i1328.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i1329[28], i1328.m_FontFeatureTable)
  i1328.m_ShouldReimportFontFeatures = !!i1329[29]
  var i1341 = i1329[30]
  var i1340 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1341.length; i += 2) {
  request.r(i1341[i + 0], i1341[i + 1], 1, i1340, '')
  }
  i1328.m_FallbackFontAssetTable = i1340
  var i1343 = i1329[31]
  var i1342 = []
  for(var i = 0; i < i1343.length; i += 1) {
    i1342.push( request.d('TMPro.TMP_FontWeightPair', i1343[i + 0]) );
  }
  i1328.m_FontWeightTable = i1342
  var i1345 = i1329[32]
  var i1344 = []
  for(var i = 0; i < i1345.length; i += 1) {
    i1344.push( request.d('TMPro.TMP_FontWeightPair', i1345[i + 0]) );
  }
  i1328.fontWeights = i1344
  i1328.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i1329[33], i1328.m_fontInfo)
  var i1347 = i1329[34]
  var i1346 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i1347.length; i += 1) {
    i1346.add(request.d('TMPro.TMP_Glyph', i1347[i + 0]));
  }
  i1328.m_glyphInfoList = i1346
  i1328.m_KerningTable = request.d('TMPro.KerningTable', i1329[35], i1328.m_KerningTable)
  var i1349 = i1329[36]
  var i1348 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1349.length; i += 2) {
  request.r(i1349[i + 0], i1349[i + 1], 1, i1348, '')
  }
  i1328.fallbackFontAssets = i1348
  i1328.m_Version = i1329[37]
  i1328.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1329[38], i1328.m_FaceInfo)
  request.r(i1329[39], i1329[40], 0, i1328, 'm_Material')
  return i1328
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i1350 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i1351 = data
  i1350.sourceFontFileName = i1351[0]
  i1350.sourceFontFileGUID = i1351[1]
  i1350.faceIndex = i1351[2]
  i1350.pointSizeSamplingMode = i1351[3]
  i1350.pointSize = i1351[4]
  i1350.padding = i1351[5]
  i1350.paddingMode = i1351[6]
  i1350.packingMode = i1351[7]
  i1350.atlasWidth = i1351[8]
  i1350.atlasHeight = i1351[9]
  i1350.characterSetSelectionMode = i1351[10]
  i1350.characterSequence = i1351[11]
  i1350.referencedFontAssetGUID = i1351[12]
  i1350.referencedTextAssetGUID = i1351[13]
  i1350.fontStyle = i1351[14]
  i1350.fontStyleModifier = i1351[15]
  i1350.renderMode = i1351[16]
  i1350.includeFontFeatures = !!i1351[17]
  return i1350
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i1354 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i1355 = data
  i1354.m_Index = i1355[0]
  i1354.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1355[1], i1354.m_Metrics)
  i1354.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1355[2], i1354.m_GlyphRect)
  i1354.m_Scale = i1355[3]
  i1354.m_AtlasIndex = i1355[4]
  i1354.m_ClassDefinitionType = i1355[5]
  return i1354
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i1356 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i1357 = data
  i1356.m_Width = i1357[0]
  i1356.m_Height = i1357[1]
  i1356.m_HorizontalBearingX = i1357[2]
  i1356.m_HorizontalBearingY = i1357[3]
  i1356.m_HorizontalAdvance = i1357[4]
  return i1356
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i1358 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i1359 = data
  i1358.m_X = i1359[0]
  i1358.m_Y = i1359[1]
  i1358.m_Width = i1359[2]
  i1358.m_Height = i1359[3]
  return i1358
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i1362 = root || request.c( 'TMPro.TMP_Character' )
  var i1363 = data
  i1362.m_ElementType = i1363[0]
  i1362.m_Unicode = i1363[1]
  i1362.m_GlyphIndex = i1363[2]
  i1362.m_Scale = i1363[3]
  return i1362
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i1368 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i1369 = data
  var i1371 = i1369[0]
  var i1370 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i1371.length; i += 1) {
    i1370.add(request.d('TMPro.MultipleSubstitutionRecord', i1371[i + 0]));
  }
  i1368.m_MultipleSubstitutionRecords = i1370
  var i1373 = i1369[1]
  var i1372 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i1373.length; i += 1) {
    i1372.add(request.d('TMPro.LigatureSubstitutionRecord', i1373[i + 0]));
  }
  i1368.m_LigatureSubstitutionRecords = i1372
  var i1375 = i1369[2]
  var i1374 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i1375.length; i += 1) {
    i1374.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i1375[i + 0]));
  }
  i1368.m_GlyphPairAdjustmentRecords = i1374
  var i1377 = i1369[3]
  var i1376 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i1377.length; i += 1) {
    i1376.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i1377[i + 0]));
  }
  i1368.m_MarkToBaseAdjustmentRecords = i1376
  var i1379 = i1369[4]
  var i1378 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i1379.length; i += 1) {
    i1378.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i1379[i + 0]));
  }
  i1368.m_MarkToMarkAdjustmentRecords = i1378
  return i1368
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i1382 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i1383 = data
  i1382.m_TargetGlyphID = i1383[0]
  i1382.m_SubstituteGlyphIDs = i1383[1]
  return i1382
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i1386 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i1387 = data
  i1386.m_ComponentGlyphIDs = i1387[0]
  i1386.m_LigatureGlyphID = i1387[1]
  return i1386
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i1390 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i1391 = data
  i1390.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1391[0], i1390.m_FirstAdjustmentRecord)
  i1390.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1391[1], i1390.m_SecondAdjustmentRecord)
  i1390.m_FeatureLookupFlags = i1391[2]
  return i1390
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i1394 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i1395 = data
  i1394.m_BaseGlyphID = i1395[0]
  i1394.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1395[1], i1394.m_BaseGlyphAnchorPoint)
  i1394.m_MarkGlyphID = i1395[2]
  i1394.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1395[3], i1394.m_MarkPositionAdjustment)
  return i1394
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i1398 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i1399 = data
  i1398.m_BaseMarkGlyphID = i1399[0]
  i1398.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1399[1], i1398.m_BaseMarkGlyphAnchorPoint)
  i1398.m_CombiningMarkGlyphID = i1399[2]
  i1398.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1399[3], i1398.m_CombiningMarkPositionAdjustment)
  return i1398
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i1404 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i1405 = data
  request.r(i1405[0], i1405[1], 0, i1404, 'regularTypeface')
  request.r(i1405[2], i1405[3], 0, i1404, 'italicTypeface')
  return i1404
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i1406 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i1407 = data
  i1406.Name = i1407[0]
  i1406.PointSize = i1407[1]
  i1406.Scale = i1407[2]
  i1406.CharacterCount = i1407[3]
  i1406.LineHeight = i1407[4]
  i1406.Baseline = i1407[5]
  i1406.Ascender = i1407[6]
  i1406.CapHeight = i1407[7]
  i1406.Descender = i1407[8]
  i1406.CenterLine = i1407[9]
  i1406.SuperscriptOffset = i1407[10]
  i1406.SubscriptOffset = i1407[11]
  i1406.SubSize = i1407[12]
  i1406.Underline = i1407[13]
  i1406.UnderlineThickness = i1407[14]
  i1406.strikethrough = i1407[15]
  i1406.strikethroughThickness = i1407[16]
  i1406.TabWidth = i1407[17]
  i1406.Padding = i1407[18]
  i1406.AtlasWidth = i1407[19]
  i1406.AtlasHeight = i1407[20]
  return i1406
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i1410 = root || request.c( 'TMPro.TMP_Glyph' )
  var i1411 = data
  i1410.id = i1411[0]
  i1410.x = i1411[1]
  i1410.y = i1411[2]
  i1410.width = i1411[3]
  i1410.height = i1411[4]
  i1410.xOffset = i1411[5]
  i1410.yOffset = i1411[6]
  i1410.xAdvance = i1411[7]
  i1410.scale = i1411[8]
  return i1410
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i1412 = root || request.c( 'TMPro.KerningTable' )
  var i1413 = data
  var i1415 = i1413[0]
  var i1414 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i1415.length; i += 1) {
    i1414.add(request.d('TMPro.KerningPair', i1415[i + 0]));
  }
  i1412.kerningPairs = i1414
  return i1412
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i1418 = root || request.c( 'TMPro.KerningPair' )
  var i1419 = data
  i1418.xOffset = i1419[0]
  i1418.m_FirstGlyph = i1419[1]
  i1418.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1419[2], i1418.m_FirstGlyphAdjustments)
  i1418.m_SecondGlyph = i1419[3]
  i1418.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1419[4], i1418.m_SecondGlyphAdjustments)
  i1418.m_IgnoreSpacingAdjustments = !!i1419[5]
  return i1418
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i1420 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i1421 = data
  i1420.m_FaceIndex = i1421[0]
  i1420.m_FamilyName = i1421[1]
  i1420.m_StyleName = i1421[2]
  i1420.m_PointSize = i1421[3]
  i1420.m_Scale = i1421[4]
  i1420.m_UnitsPerEM = i1421[5]
  i1420.m_LineHeight = i1421[6]
  i1420.m_AscentLine = i1421[7]
  i1420.m_CapLine = i1421[8]
  i1420.m_MeanLine = i1421[9]
  i1420.m_Baseline = i1421[10]
  i1420.m_DescentLine = i1421[11]
  i1420.m_SuperscriptOffset = i1421[12]
  i1420.m_SuperscriptSize = i1421[13]
  i1420.m_SubscriptOffset = i1421[14]
  i1420.m_SubscriptSize = i1421[15]
  i1420.m_UnderlineOffset = i1421[16]
  i1420.m_UnderlineThickness = i1421[17]
  i1420.m_StrikethroughOffset = i1421[18]
  i1420.m_StrikethroughThickness = i1421[19]
  i1420.m_TabWidth = i1421[20]
  return i1420
}

Deserializers["Game.Data.InteractionConfigSO"] = function (request, data, root) {
  var i1422 = root || request.c( 'Game.Data.InteractionConfigSO' )
  var i1423 = data
  i1422.dragMaxForce = i1423[0]
  i1422.zoomMin = i1423[1]
  i1422.zoomMax = i1423[2]
  i1422.zoomStepFactor = i1423[3]
  i1422.zoomSmoothTime = i1423[4]
  i1422.panSlack = i1423[5]
  i1422.settleTime = i1423[6]
  i1422.focusZoomIn = i1423[7]
  return i1422
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i1424 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i1425 = data
  i1424.useSafeMode = !!i1425[0]
  i1424.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i1425[1], i1424.safeModeOptions)
  i1424.timeScale = i1425[2]
  i1424.unscaledTimeScale = i1425[3]
  i1424.useSmoothDeltaTime = !!i1425[4]
  i1424.maxSmoothUnscaledTime = i1425[5]
  i1424.rewindCallbackMode = i1425[6]
  i1424.showUnityEditorReport = !!i1425[7]
  i1424.logBehaviour = i1425[8]
  i1424.drawGizmos = !!i1425[9]
  i1424.defaultRecyclable = !!i1425[10]
  i1424.defaultAutoPlay = i1425[11]
  i1424.defaultUpdateType = i1425[12]
  i1424.defaultTimeScaleIndependent = !!i1425[13]
  i1424.defaultEaseType = i1425[14]
  i1424.defaultEaseOvershootOrAmplitude = i1425[15]
  i1424.defaultEasePeriod = i1425[16]
  i1424.defaultAutoKill = !!i1425[17]
  i1424.defaultLoopType = i1425[18]
  i1424.debugMode = !!i1425[19]
  i1424.debugStoreTargetId = !!i1425[20]
  i1424.showPreviewPanel = !!i1425[21]
  i1424.storeSettingsLocation = i1425[22]
  i1424.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i1425[23], i1424.modules)
  i1424.createASMDEF = !!i1425[24]
  i1424.showPlayingTweens = !!i1425[25]
  i1424.showPausedTweens = !!i1425[26]
  return i1424
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i1426 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i1427 = data
  i1426.logBehaviour = i1427[0]
  i1426.nestedTweenFailureBehaviour = i1427[1]
  return i1426
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i1428 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i1429 = data
  i1428.showPanel = !!i1429[0]
  i1428.audioEnabled = !!i1429[1]
  i1428.physicsEnabled = !!i1429[2]
  i1428.physics2DEnabled = !!i1429[3]
  i1428.spriteEnabled = !!i1429[4]
  i1428.uiEnabled = !!i1429[5]
  i1428.textMeshProEnabled = !!i1429[6]
  i1428.tk2DEnabled = !!i1429[7]
  i1428.deAudioEnabled = !!i1429[8]
  i1428.deUnityExtendedEnabled = !!i1429[9]
  i1428.epoOutlineEnabled = !!i1429[10]
  return i1428
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i1430 = root || request.c( 'TMPro.TMP_Settings' )
  var i1431 = data
  i1430.assetVersion = i1431[0]
  i1430.m_TextWrappingMode = i1431[1]
  i1430.m_enableKerning = !!i1431[2]
  var i1433 = i1431[3]
  var i1432 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i1433.length; i += 1) {
    i1432.add(i1433[i + 0]);
  }
  i1430.m_ActiveFontFeatures = i1432
  i1430.m_enableExtraPadding = !!i1431[4]
  i1430.m_enableTintAllSprites = !!i1431[5]
  i1430.m_enableParseEscapeCharacters = !!i1431[6]
  i1430.m_EnableRaycastTarget = !!i1431[7]
  i1430.m_GetFontFeaturesAtRuntime = !!i1431[8]
  i1430.m_missingGlyphCharacter = i1431[9]
  i1430.m_ClearDynamicDataOnBuild = !!i1431[10]
  i1430.m_warningsDisabled = !!i1431[11]
  request.r(i1431[12], i1431[13], 0, i1430, 'm_defaultFontAsset')
  i1430.m_defaultFontAssetPath = i1431[14]
  i1430.m_defaultFontSize = i1431[15]
  i1430.m_defaultAutoSizeMinRatio = i1431[16]
  i1430.m_defaultAutoSizeMaxRatio = i1431[17]
  i1430.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i1431[18], i1431[19] )
  i1430.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i1431[20], i1431[21] )
  i1430.m_autoSizeTextContainer = !!i1431[22]
  i1430.m_IsTextObjectScaleStatic = !!i1431[23]
  var i1435 = i1431[24]
  var i1434 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1435.length; i += 2) {
  request.r(i1435[i + 0], i1435[i + 1], 1, i1434, '')
  }
  i1430.m_fallbackFontAssets = i1434
  i1430.m_matchMaterialPreset = !!i1431[25]
  i1430.m_HideSubTextObjects = !!i1431[26]
  request.r(i1431[27], i1431[28], 0, i1430, 'm_defaultSpriteAsset')
  i1430.m_defaultSpriteAssetPath = i1431[29]
  i1430.m_enableEmojiSupport = !!i1431[30]
  i1430.m_MissingCharacterSpriteUnicode = i1431[31]
  var i1437 = i1431[32]
  var i1436 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i1437.length; i += 2) {
  request.r(i1437[i + 0], i1437[i + 1], 1, i1436, '')
  }
  i1430.m_EmojiFallbackTextAssets = i1436
  i1430.m_defaultColorGradientPresetsPath = i1431[33]
  request.r(i1431[34], i1431[35], 0, i1430, 'm_defaultStyleSheet')
  i1430.m_StyleSheetsResourcePath = i1431[36]
  request.r(i1431[37], i1431[38], 0, i1430, 'm_leadingCharacters')
  request.r(i1431[39], i1431[40], 0, i1430, 'm_followingCharacters')
  i1430.m_UseModernHangulLineBreakingRules = !!i1431[41]
  return i1430
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i1440 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i1441 = data
  var i1443 = i1441[0]
  var i1442 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i1443.length; i += 1) {
    i1442.add(request.d('TMPro.TMP_Style', i1443[i + 0]));
  }
  i1440.m_StyleList = i1442
  return i1440
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i1446 = root || request.c( 'TMPro.TMP_Style' )
  var i1447 = data
  i1446.m_Name = i1447[0]
  i1446.m_HashCode = i1447[1]
  i1446.m_OpeningDefinition = i1447[2]
  i1446.m_ClosingDefinition = i1447[3]
  i1446.m_OpeningTagArray = i1447[4]
  i1446.m_ClosingTagArray = i1447[5]
  return i1446
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1448 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1449 = data
  var i1451 = i1449[0]
  var i1450 = []
  for(var i = 0; i < i1451.length; i += 1) {
    i1450.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1451[i + 0]) );
  }
  i1448.files = i1450
  i1448.componentToPrefabIds = i1449[1]
  return i1448
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1454 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1455 = data
  i1454.path = i1455[0]
  request.r(i1455[1], i1455[2], 0, i1454, 'unityObject')
  return i1454
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1456 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1457 = data
  var i1459 = i1457[0]
  var i1458 = []
  for(var i = 0; i < i1459.length; i += 1) {
    i1458.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1459[i + 0]) );
  }
  i1456.scriptsExecutionOrder = i1458
  var i1461 = i1457[1]
  var i1460 = []
  for(var i = 0; i < i1461.length; i += 1) {
    i1460.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1461[i + 0]) );
  }
  i1456.sortingLayers = i1460
  var i1463 = i1457[2]
  var i1462 = []
  for(var i = 0; i < i1463.length; i += 1) {
    i1462.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1463[i + 0]) );
  }
  i1456.cullingLayers = i1462
  i1456.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1457[3], i1456.timeSettings)
  i1456.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1457[4], i1456.physicsSettings)
  i1456.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1457[5], i1456.physics2DSettings)
  i1456.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1457[6], i1456.qualitySettings)
  i1456.enableRealtimeShadows = !!i1457[7]
  i1456.enableAutoInstancing = !!i1457[8]
  i1456.enableStaticBatching = !!i1457[9]
  i1456.enableDynamicBatching = !!i1457[10]
  i1456.usePreservativeDynamicBatching = !!i1457[11]
  i1456.lightmapEncodingQuality = i1457[12]
  i1456.desiredColorSpace = i1457[13]
  var i1465 = i1457[14]
  var i1464 = []
  for(var i = 0; i < i1465.length; i += 1) {
    i1464.push( i1465[i + 0] );
  }
  i1456.allTags = i1464
  return i1456
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1468 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1469 = data
  i1468.name = i1469[0]
  i1468.value = i1469[1]
  return i1468
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1472 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1473 = data
  i1472.id = i1473[0]
  i1472.name = i1473[1]
  i1472.value = i1473[2]
  return i1472
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1476 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1477 = data
  i1476.id = i1477[0]
  i1476.name = i1477[1]
  return i1476
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1478 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1479 = data
  i1478.fixedDeltaTime = i1479[0]
  i1478.maximumDeltaTime = i1479[1]
  i1478.timeScale = i1479[2]
  i1478.maximumParticleTimestep = i1479[3]
  return i1478
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1480 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1481 = data
  i1480.gravity = new pc.Vec3( i1481[0], i1481[1], i1481[2] )
  i1480.defaultSolverIterations = i1481[3]
  i1480.bounceThreshold = i1481[4]
  i1480.autoSyncTransforms = !!i1481[5]
  i1480.autoSimulation = !!i1481[6]
  var i1483 = i1481[7]
  var i1482 = []
  for(var i = 0; i < i1483.length; i += 1) {
    i1482.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1483[i + 0]) );
  }
  i1480.collisionMatrix = i1482
  return i1480
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1486 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1487 = data
  i1486.enabled = !!i1487[0]
  i1486.layerId = i1487[1]
  i1486.otherLayerId = i1487[2]
  return i1486
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1488 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1489 = data
  request.r(i1489[0], i1489[1], 0, i1488, 'material')
  i1488.gravity = new pc.Vec2( i1489[2], i1489[3] )
  i1488.positionIterations = i1489[4]
  i1488.velocityIterations = i1489[5]
  i1488.velocityThreshold = i1489[6]
  i1488.maxLinearCorrection = i1489[7]
  i1488.maxAngularCorrection = i1489[8]
  i1488.maxTranslationSpeed = i1489[9]
  i1488.maxRotationSpeed = i1489[10]
  i1488.baumgarteScale = i1489[11]
  i1488.baumgarteTOIScale = i1489[12]
  i1488.timeToSleep = i1489[13]
  i1488.linearSleepTolerance = i1489[14]
  i1488.angularSleepTolerance = i1489[15]
  i1488.defaultContactOffset = i1489[16]
  i1488.autoSimulation = !!i1489[17]
  i1488.queriesHitTriggers = !!i1489[18]
  i1488.queriesStartInColliders = !!i1489[19]
  i1488.callbacksOnDisable = !!i1489[20]
  i1488.reuseCollisionCallbacks = !!i1489[21]
  i1488.autoSyncTransforms = !!i1489[22]
  var i1491 = i1489[23]
  var i1490 = []
  for(var i = 0; i < i1491.length; i += 1) {
    i1490.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1491[i + 0]) );
  }
  i1488.collisionMatrix = i1490
  return i1488
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1494 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1495 = data
  i1494.enabled = !!i1495[0]
  i1494.layerId = i1495[1]
  i1494.otherLayerId = i1495[2]
  return i1494
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1496 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1497 = data
  var i1499 = i1497[0]
  var i1498 = []
  for(var i = 0; i < i1499.length; i += 1) {
    i1498.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1499[i + 0]) );
  }
  i1496.qualityLevels = i1498
  var i1501 = i1497[1]
  var i1500 = []
  for(var i = 0; i < i1501.length; i += 1) {
    i1500.push( i1501[i + 0] );
  }
  i1496.names = i1500
  i1496.shadows = i1497[2]
  i1496.anisotropicFiltering = i1497[3]
  i1496.antiAliasing = i1497[4]
  i1496.lodBias = i1497[5]
  i1496.shadowCascades = i1497[6]
  i1496.shadowDistance = i1497[7]
  i1496.shadowmaskMode = i1497[8]
  i1496.shadowProjection = i1497[9]
  i1496.shadowResolution = i1497[10]
  i1496.softParticles = !!i1497[11]
  i1496.softVegetation = !!i1497[12]
  i1496.activeColorSpace = i1497[13]
  i1496.desiredColorSpace = i1497[14]
  i1496.masterTextureLimit = i1497[15]
  i1496.maxQueuedFrames = i1497[16]
  i1496.particleRaycastBudget = i1497[17]
  i1496.pixelLightCount = i1497[18]
  i1496.realtimeReflectionProbes = !!i1497[19]
  i1496.shadowCascade2Split = i1497[20]
  i1496.shadowCascade4Split = new pc.Vec3( i1497[21], i1497[22], i1497[23] )
  i1496.streamingMipmapsActive = !!i1497[24]
  i1496.vSyncCount = i1497[25]
  i1496.asyncUploadBufferSize = i1497[26]
  i1496.asyncUploadTimeSlice = i1497[27]
  i1496.billboardsFaceCameraPosition = !!i1497[28]
  i1496.shadowNearPlaneOffset = i1497[29]
  i1496.streamingMipmapsMemoryBudget = i1497[30]
  i1496.maximumLODLevel = i1497[31]
  i1496.streamingMipmapsAddAllCameras = !!i1497[32]
  i1496.streamingMipmapsMaxLevelReduction = i1497[33]
  i1496.streamingMipmapsRenderersPerFrame = i1497[34]
  i1496.resolutionScalingFixedDPIFactor = i1497[35]
  i1496.streamingMipmapsMaxFileIORequests = i1497[36]
  i1496.currentQualityLevel = i1497[37]
  return i1496
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i1506 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i1507 = data
  i1506.weight = i1507[0]
  i1506.vertices = i1507[1]
  i1506.normals = i1507[2]
  i1506.tangents = i1507[3]
  return i1506
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i1508 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i1509 = data
  request.r(i1509[0], i1509[1], 0, i1508, 'm_ObjectArgument')
  i1508.m_ObjectArgumentAssemblyTypeName = i1509[2]
  i1508.m_IntArgument = i1509[3]
  i1508.m_FloatArgument = i1509[4]
  i1508.m_StringArgument = i1509[5]
  i1508.m_BoolArgument = !!i1509[6]
  return i1508
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i1510 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i1511 = data
  i1510.m_GlyphIndex = i1511[0]
  i1510.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i1511[1], i1510.m_GlyphValueRecord)
  return i1510
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i1512 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i1513 = data
  i1512.m_XCoordinate = i1513[0]
  i1512.m_YCoordinate = i1513[1]
  return i1512
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i1514 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i1515 = data
  i1514.m_XPositionAdjustment = i1515[0]
  i1514.m_YPositionAdjustment = i1515[1]
  return i1514
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i1516 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i1517 = data
  i1516.xPlacement = i1517[0]
  i1516.yPlacement = i1517[1]
  i1516.xAdvance = i1517[2]
  i1516.yAdvance = i1517[3]
  return i1516
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i1518 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i1519 = data
  i1518.m_XPlacement = i1519[0]
  i1518.m_YPlacement = i1519[1]
  i1518.m_XAdvance = i1519[2]
  i1518.m_YAdvance = i1519[3]
  return i1518
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer":{"color":0,"sprite":4,"flipX":6,"flipY":7,"drawMode":8,"size":9,"tileMode":11,"adaptiveModeThreshold":12,"maskInteraction":13,"spriteSortPoint":14,"enabled":15,"sharedMaterial":16,"sharedMaterials":18,"receiveShadows":19,"shadowCastingMode":20,"sortingLayerID":21,"sortingOrder":22,"lightmapIndex":23,"lightmapSceneIndex":24,"lightmapScaleOffset":25,"lightProbeUsage":29,"reflectionProbeUsage":30},"Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D":{"bodyType":0,"material":1,"simulated":3,"useAutoMass":4,"mass":5,"drag":6,"angularDrag":7,"gravityScale":8,"collisionDetectionMode":9,"sleepMode":10,"constraints":11},"Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D":{"usedByComposite":0,"autoTiling":1,"size":2,"edgeRadius":4,"enabled":5,"isTrigger":6,"usedByEffector":7,"density":8,"offset":9,"material":11},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D":{"useLimits":0,"limits":1,"useMotor":2,"motor":3,"anchor":4,"connectedAnchor":6,"autoConfigureConnectedAnchor":8,"connectedBody":9,"breakForce":11,"breakTorque":12,"enableCollision":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.PolygonCollider2D":{"usedByComposite":0,"autoTiling":1,"points":2,"enabled":3,"isTrigger":4,"usedByEffector":5,"density":6,"offset":7,"material":9},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystem":{"main":0,"colorBySpeed":1,"colorOverLifetime":2,"emission":3,"rotationBySpeed":4,"rotationOverLifetime":5,"shape":6,"sizeBySpeed":7,"sizeOverLifetime":8,"textureSheetAnimation":9,"velocityOverLifetime":10,"noise":11,"inheritVelocity":12,"forceOverLifetime":13,"limitVelocityOverLifetime":14,"useAutoRandomSeed":15,"randomSeed":16},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule":{"duration":0,"loop":1,"prewarm":2,"startDelay":3,"startLifetime":4,"startSpeed":5,"startSize3D":6,"startSizeX":7,"startSizeY":8,"startSizeZ":9,"startRotation3D":10,"startRotationX":11,"startRotationY":12,"startRotationZ":13,"startColor":14,"gravityModifier":15,"simulationSpace":16,"customSimulationSpace":17,"simulationSpeed":19,"useUnscaledTime":20,"scalingMode":21,"playOnAwake":22,"maxParticles":23,"emitterVelocityMode":24,"stopAction":25},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve":{"mode":0,"curveMin":1,"curveMax":2,"curveMultiplier":3,"constantMin":4,"constantMax":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient":{"mode":0,"gradientMin":1,"gradientMax":2,"colorMin":3,"colorMax":7},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient":{"mode":0,"colorKeys":1,"alphaKeys":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule":{"enabled":0,"color":1,"range":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey":{"color":0,"time":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey":{"alpha":0,"time":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule":{"enabled":0,"color":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule":{"enabled":0,"rateOverTime":1,"rateOverDistance":2,"bursts":3},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst":{"count":0,"cycleCount":1,"minCount":2,"maxCount":3,"repeatInterval":4,"time":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule":{"enabled":0,"shapeType":1,"randomDirectionAmount":2,"sphericalDirectionAmount":3,"randomPositionAmount":4,"alignToDirection":5,"radius":6,"radiusMode":7,"radiusSpread":8,"radiusSpeed":9,"radiusThickness":10,"angle":11,"length":12,"boxThickness":13,"meshShapeType":16,"mesh":17,"meshRenderer":19,"skinnedMeshRenderer":21,"useMeshMaterialIndex":23,"meshMaterialIndex":24,"useMeshColors":25,"normalOffset":26,"arc":27,"arcMode":28,"arcSpread":29,"arcSpeed":30,"donutRadius":31,"position":32,"rotation":35,"scale":38},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule":{"enabled":0,"mode":1,"animation":2,"numTilesX":3,"numTilesY":4,"useRandomRow":5,"frameOverTime":6,"startFrame":7,"cycleCount":8,"rowIndex":9,"flipU":10,"flipV":11,"spriteCount":12,"sprites":13},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"radial":4,"speedModifier":5,"space":6,"orbitalX":7,"orbitalY":8,"orbitalZ":9,"orbitalOffsetX":10,"orbitalOffsetY":11,"orbitalOffsetZ":12},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule":{"enabled":0,"separateAxes":1,"strengthX":2,"strengthY":3,"strengthZ":4,"frequency":5,"damping":6,"octaveCount":7,"octaveMultiplier":8,"octaveScale":9,"quality":10,"scrollSpeed":11,"scrollSpeedMultiplier":12,"remapEnabled":13,"remapX":14,"remapY":15,"remapZ":16,"positionAmount":17,"rotationAmount":18,"sizeAmount":19},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule":{"enabled":0,"mode":1,"curve":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"space":4,"randomized":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule":{"enabled":0,"limit":1,"limitX":2,"limitY":3,"limitZ":4,"dampen":5,"separateAxes":6,"space":7,"drag":8,"multiplyDragByParticleSize":9,"multiplyDragByParticleVelocity":10},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer":{"mesh":0,"meshCount":2,"activeVertexStreamsCount":3,"alignment":4,"renderMode":5,"sortMode":6,"lengthScale":7,"velocityScale":8,"cameraVelocityScale":9,"normalDirection":10,"sortingFudge":11,"minParticleSize":12,"maxParticleSize":13,"pivot":14,"trailMaterial":17,"applyActiveColorSpace":19,"enabled":20,"sharedMaterial":21,"sharedMaterials":23,"receiveShadows":24,"shadowCastingMode":25,"sortingLayerID":26,"sortingOrder":27,"lightmapIndex":28,"lightmapSceneIndex":29,"lightmapScaleOffset":30,"lightProbeUsage":34,"reflectionProbeUsage":35},"Luna.Unity.DTO.UnityEngine.Assets.Mesh":{"name":0,"halfPrecision":1,"useSimplification":2,"useUInt32IndexFormat":3,"vertexCount":4,"aabb":5,"streams":6,"vertices":7,"subMeshes":8,"bindposes":9,"blendShapes":10},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh":{"triangles":0},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape":{"name":0,"frames":1},"Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider2D":{"size":0,"direction":2,"enabled":3,"isTrigger":4,"usedByEffector":5,"density":6,"offset":7,"material":9},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasGroup":{"m_Alpha":0,"m_Interactable":1,"m_BlocksRaycasts":2,"m_IgnoreParentGroups":3,"enabled":4},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame":{"weight":0,"vertices":1,"normals":2,"tangents":3}}

Deserializers.requiredComponents = {"97":[98],"99":[98],"100":[98],"101":[98],"102":[98],"103":[98],"104":[105],"106":[79],"107":[108],"109":[108],"110":[108],"111":[108],"112":[108],"113":[108],"114":[3],"115":[3],"116":[3],"117":[3],"118":[3],"119":[3],"4":[3],"120":[3],"121":[3],"122":[3],"123":[3],"124":[3],"125":[3],"126":[79],"127":[128],"129":[130],"131":[130],"29":[28],"73":[37],"132":[28],"55":[37],"43":[28],"74":[37],"133":[33],"53":[28],"57":[33],"52":[37],"134":[33],"15":[3],"135":[7],"136":[7],"137":[79],"138":[139],"140":[28],"141":[38,28],"142":[128],"143":[38,28],"144":[28],"145":[28],"146":[128,28],"36":[28,38],"147":[148],"149":[148],"150":[148],"151":[28],"152":[28],"32":[29],"35":[38,28],"153":[28],"31":[29],"47":[28],"50":[28],"45":[28],"154":[28],"46":[28],"155":[28],"76":[28],"156":[28],"157":[28],"49":[38,28],"44":[28],"42":[28],"158":[28],"58":[28],"71":[38,28],"159":[28],"160":[87],"161":[87],"88":[87],"162":[87],"163":[79],"164":[79]}

Deserializers.types = ["UnityEngine.Transform","UnityEngine.MonoBehaviour","Game.Gameplay.RagdollBrain","UnityEngine.Rigidbody2D","UnityEngine.HingeJoint2D","Game.Data.RagdollTuningSO","Game.Gameplay.CreatureAgent","UnityEngine.SpriteRenderer","UnityEngine.BoxCollider2D","UnityEngine.PolygonCollider2D","UnityEngine.Sprite","UnityEngine.Material","Game.Gameplay.CreatureCollisionRelay","UnityEngine.Shader","Game.Gameplay.WeaponEntity","Game.Gameplay.ProjectileEntity","UnityEngine.ParticleSystem","UnityEngine.ParticleSystemRenderer","UnityEngine.Texture2D","UnityEngine.Mesh","Game.Gameplay.WearableEntity","Game.Gameplay.PropEntity","Game.Gameplay.ItemSpawnMotion","UnityEngine.CapsuleCollider2D","Game.Gameplay.ExplosiveEntity","Game.Gameplay.GrenadePinEjector","UnityEngine.GameObject","Game.Gameplay.TileEntity","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasGroup","Game.UI.ItemUnlockPopup","UnityEngine.UI.Image","TMPro.TextMeshProUGUI","UnityEngine.UI.Button","UnityEngine.CanvasRenderer","TMPro.TMP_FontAsset","Game.UI.UnlockToast","Game.UI.CategoryTabBar","UnityEngine.UI.ScrollRect","Game.UI.NonDrawingGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.ContentSizeFitter","Game.UI.PaletteGrid","UnityEngine.UI.RawImage","UnityEngine.UI.GridLayoutGroup","Game.UI.ToolStripPanel","Game.UI.UIButtonBounce","Game.UI.SafeAreaFitter","Game.UI.CornerMenuPanel","Game.UI.MailButton","Game.UI.UnlockCollectionScreen","Game.UI.SideSliderPanel","UnityEngine.UI.Slider","Game.UI.WeaponSelectPanel","Game.Gameplay.PlayableBootstrap","Game.Data.ItemSO","Game.UI.WeaponTutorialHand","Game.UI.CardRowFit","Game.UI.TapHintHand","Game.UI.PlayableIntro","Game.Gameplay.CameraController","Game.UI.GameResult","UnityEngine.AudioSource","UnityEngine.AudioClip","Game.UI.ButtonPulse","UnityEngine.UI.Text","UnityEngine.Font","Game.UI.CategoryTabButton","Game.UI.PaletteItemCard","Game.UI.UnlockCollectionCard","UnityEngine.UI.VerticalLayoutGroup","Game.Data.GameConfigSO","Game.Gameplay.ItemSpawnPoint","UnityEngine.Camera","UnityEngine.AudioListener","Game.Data.InteractionConfigSO","Game.Gameplay.ItemSpawnTool","Game.Gameplay.LinkTool","Game.Gameplay.DragTool","Game.Gameplay.CameraPanZoom","Game.Gameplay.MapTile","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","LunaController","AudioController","Game.Data.UICategorySO","Game.Data.SfxLibrarySO","DG.Tweening.Core.DOTweenSettings","TMPro.TMP_Settings","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","Game.UI.FullBleedRect","Game.UI.PlaceholderScreen","Game.UI.UIScreen","Game.Gameplay.PlaceholderSprite","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","TMPro.TextContainer","TMPro.TextMeshPro","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutGroup","UnityEngine.UI.Mask","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.Scrollbar","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.78f1";

Deserializers.productName = "RSNM_V06";

Deserializers.lunaInitializationTime = "11/11/2026 09:07:31";

Deserializers.lunaDaysRunning = "14.0";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2611_TamNTM_RSNM_V06_YenTTH";

Deserializers.lunaAppID = "42071";

Deserializers.projectId = "01f452236d8ec9944b4213699af7e98e";

Deserializers.packagesInfo = "com.unity.timeline: 1.8.12\ncom.unity.ugui: 2.0.0";

Deserializers.externalJsLibraries = "";

Deserializers.androidLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.androidLink?window.$environment.packageConfig.androidLink:'Empty';

Deserializers.iosLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.iosLink?window.$environment.packageConfig.iosLink:'Empty';

Deserializers.base64Enabled = "True";

Deserializers.minifyEnabled = "True";

Deserializers.isForceUncompressed = "False";

Deserializers.isAntiAliasingEnabled = "False";

Deserializers.isRuntimeAnalysisEnabledForCode = "False";

Deserializers.runtimeAnalysisExcludedClassesCount = "1693";

Deserializers.runtimeAnalysisExcludedMethodsCount = "5267";

Deserializers.runtimeAnalysisExcludedModules = "physics3d, mecanim-wasm";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "False";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "Android";

Deserializers.applicationIdentifier = "com.DefaultCompany.RSNM_V06";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 24;

Deserializers.linearColorSpace = false;

Deserializers.buildID = "abbc3ab6-9ad4-4a5a-89bb-aab73e2d20d7";

Deserializers.runtimeInitializeOnLoadInfos = [[["Unity","PerformanceTesting","PerformanceTest","ResetStaticsOnLoad"],["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","Timeline","AnimatorBindingCache","ResetStaticsOnLoad"],["UnityEngine","Timeline","TrackAsset","ResetStaticsOnLoad"],["UnityEngine","Timeline","AnimationPreviewUtilities","ResetStaticsOnLoad"],["Unity","PerformanceTesting","Data","RunSettings","ResetStaticsOnLoad"],["Unity","PerformanceTesting","PlayerCallbacks","ResetStaticsOnLoad"],["Game","Core","GameBootSignal","Reset"],["Game","Core","BannerSpace","Reset"],["Game","Core","BannerSuppression","Reset"],["Game","Gameplay","PropLureRegistry","Reset"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

