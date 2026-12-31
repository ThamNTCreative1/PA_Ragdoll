var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i1014 = root || request.c( 'UnityEngine.JointSpring' )
  var i1015 = data
  i1014.spring = i1015[0]
  i1014.damper = i1015[1]
  i1014.targetPosition = i1015[2]
  return i1014
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i1016 = root || request.c( 'UnityEngine.JointMotor' )
  var i1017 = data
  i1016.m_TargetVelocity = i1017[0]
  i1016.m_Force = i1017[1]
  i1016.m_FreeSpin = i1017[2]
  return i1016
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i1018 = root || request.c( 'UnityEngine.JointLimits' )
  var i1019 = data
  i1018.m_Min = i1019[0]
  i1018.m_Max = i1019[1]
  i1018.m_Bounciness = i1019[2]
  i1018.m_BounceMinVelocity = i1019[3]
  i1018.m_ContactDistance = i1019[4]
  i1018.minBounce = i1019[5]
  i1018.maxBounce = i1019[6]
  return i1018
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i1020 = root || request.c( 'UnityEngine.JointDrive' )
  var i1021 = data
  i1020.m_PositionSpring = i1021[0]
  i1020.m_PositionDamper = i1021[1]
  i1020.m_MaximumForce = i1021[2]
  i1020.m_UseAcceleration = i1021[3]
  return i1020
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i1022 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i1023 = data
  i1022.m_Spring = i1023[0]
  i1022.m_Damper = i1023[1]
  return i1022
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i1024 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i1025 = data
  i1024.m_Limit = i1025[0]
  i1024.m_Bounciness = i1025[1]
  i1024.m_ContactDistance = i1025[2]
  return i1024
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i1026 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i1027 = data
  i1026.m_ExtremumSlip = i1027[0]
  i1026.m_ExtremumValue = i1027[1]
  i1026.m_AsymptoteSlip = i1027[2]
  i1026.m_AsymptoteValue = i1027[3]
  i1026.m_Stiffness = i1027[4]
  return i1026
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i1028 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i1029 = data
  i1028.m_LowerAngle = i1029[0]
  i1028.m_UpperAngle = i1029[1]
  return i1028
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i1030 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i1031 = data
  i1030.m_MotorSpeed = i1031[0]
  i1030.m_MaximumMotorTorque = i1031[1]
  return i1030
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i1032 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i1033 = data
  i1032.m_DampingRatio = i1033[0]
  i1032.m_Frequency = i1033[1]
  i1032.m_Angle = i1033[2]
  return i1032
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i1034 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i1035 = data
  i1034.m_LowerTranslation = i1035[0]
  i1034.m_UpperTranslation = i1035[1]
  return i1034
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i1036 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i1037 = data
  i1036.name = i1037[0]
  i1036.width = i1037[1]
  i1036.height = i1037[2]
  i1036.mipmapCount = i1037[3]
  i1036.anisoLevel = i1037[4]
  i1036.filterMode = i1037[5]
  i1036.hdr = !!i1037[6]
  i1036.format = i1037[7]
  i1036.wrapMode = i1037[8]
  i1036.alphaIsTransparency = !!i1037[9]
  i1036.alphaSource = i1037[10]
  i1036.graphicsFormat = i1037[11]
  i1036.sRGBTexture = !!i1037[12]
  i1036.desiredColorSpace = i1037[13]
  i1036.wrapU = i1037[14]
  i1036.wrapV = i1037[15]
  return i1036
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i1038 = root || new pc.UnityMaterial()
  var i1039 = data
  i1038.name = i1039[0]
  request.r(i1039[1], i1039[2], 0, i1038, 'shader')
  i1038.renderQueue = i1039[3]
  i1038.enableInstancing = !!i1039[4]
  var i1041 = i1039[5]
  var i1040 = []
  for(var i = 0; i < i1041.length; i += 1) {
    i1040.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i1041[i + 0]) );
  }
  i1038.floatParameters = i1040
  var i1043 = i1039[6]
  var i1042 = []
  for(var i = 0; i < i1043.length; i += 1) {
    i1042.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i1043[i + 0]) );
  }
  i1038.colorParameters = i1042
  var i1045 = i1039[7]
  var i1044 = []
  for(var i = 0; i < i1045.length; i += 1) {
    i1044.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i1045[i + 0]) );
  }
  i1038.vectorParameters = i1044
  var i1047 = i1039[8]
  var i1046 = []
  for(var i = 0; i < i1047.length; i += 1) {
    i1046.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i1047[i + 0]) );
  }
  i1038.textureParameters = i1046
  var i1049 = i1039[9]
  var i1048 = []
  for(var i = 0; i < i1049.length; i += 1) {
    i1048.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i1049[i + 0]) );
  }
  i1038.materialFlags = i1048
  return i1038
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i1052 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i1053 = data
  i1052.name = i1053[0]
  i1052.value = i1053[1]
  return i1052
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i1056 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i1057 = data
  i1056.name = i1057[0]
  i1056.value = new pc.Color(i1057[1], i1057[2], i1057[3], i1057[4])
  return i1056
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i1060 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i1061 = data
  i1060.name = i1061[0]
  i1060.value = new pc.Vec4( i1061[1], i1061[2], i1061[3], i1061[4] )
  return i1060
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i1064 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i1065 = data
  i1064.name = i1065[0]
  request.r(i1065[1], i1065[2], 0, i1064, 'value')
  return i1064
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i1068 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i1069 = data
  i1068.name = i1069[0]
  i1068.enabled = !!i1069[1]
  return i1068
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i1070 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i1071 = data
  i1070.position = new pc.Vec3( i1071[0], i1071[1], i1071[2] )
  i1070.scale = new pc.Vec3( i1071[3], i1071[4], i1071[5] )
  i1070.rotation = new pc.Quat(i1071[6], i1071[7], i1071[8], i1071[9])
  return i1070
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i1072 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i1073 = data
  i1072.color = new pc.Color(i1073[0], i1073[1], i1073[2], i1073[3])
  request.r(i1073[4], i1073[5], 0, i1072, 'sprite')
  i1072.flipX = !!i1073[6]
  i1072.flipY = !!i1073[7]
  i1072.drawMode = i1073[8]
  i1072.size = new pc.Vec2( i1073[9], i1073[10] )
  i1072.tileMode = i1073[11]
  i1072.adaptiveModeThreshold = i1073[12]
  i1072.maskInteraction = i1073[13]
  i1072.spriteSortPoint = i1073[14]
  i1072.enabled = !!i1073[15]
  request.r(i1073[16], i1073[17], 0, i1072, 'sharedMaterial')
  var i1075 = i1073[18]
  var i1074 = []
  for(var i = 0; i < i1075.length; i += 2) {
  request.r(i1075[i + 0], i1075[i + 1], 2, i1074, '')
  }
  i1072.sharedMaterials = i1074
  i1072.receiveShadows = !!i1073[19]
  i1072.shadowCastingMode = i1073[20]
  i1072.sortingLayerID = i1073[21]
  i1072.sortingOrder = i1073[22]
  i1072.lightmapIndex = i1073[23]
  i1072.lightmapSceneIndex = i1073[24]
  i1072.lightmapScaleOffset = new pc.Vec4( i1073[25], i1073[26], i1073[27], i1073[28] )
  i1072.lightProbeUsage = i1073[29]
  i1072.reflectionProbeUsage = i1073[30]
  return i1072
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CircleCollider2D"] = function (request, data, root) {
  var i1078 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CircleCollider2D' )
  var i1079 = data
  i1078.radius = i1079[0]
  i1078.enabled = !!i1079[1]
  i1078.isTrigger = !!i1079[2]
  i1078.usedByEffector = !!i1079[3]
  i1078.density = i1079[4]
  i1078.offset = new pc.Vec2( i1079[5], i1079[6] )
  request.r(i1079[7], i1079[8], 0, i1078, 'material')
  return i1078
}

Deserializers["BulletController"] = function (request, data, root) {
  var i1080 = root || request.c( 'BulletController' )
  var i1081 = data
  i1080.speed = i1081[0]
  i1080.damage = i1081[1]
  request.r(i1081[2], i1081[3], 0, i1080, 'hitMonsterSound')
  request.r(i1081[4], i1081[5], 0, i1080, 'hitSound')
  i1080.lifeTime = i1081[6]
  i1080.hit = !!i1081[7]
  return i1080
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i1082 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i1083 = data
  i1082.name = i1083[0]
  i1082.tagId = i1083[1]
  i1082.enabled = !!i1083[2]
  i1082.isStatic = !!i1083[3]
  i1082.layer = i1083[4]
  return i1082
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SortingGroup"] = function (request, data, root) {
  var i1084 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SortingGroup' )
  var i1085 = data
  i1084.sortingLayerIndex = i1085[0]
  i1084.sortingOrder = i1085[1]
  i1084.sortingLayerName = i1085[2]
  i1084.enabled = !!i1085[3]
  return i1084
}

Deserializers["MonsterController"] = function (request, data, root) {
  var i1086 = root || request.c( 'MonsterController' )
  var i1087 = data
  i1086.maxHP = i1087[0]
  i1086.currentHP = i1087[1]
  var i1089 = i1087[2]
  var i1088 = new (System.Collections.Generic.List$1(Bridge.ns('Piece')))
  for(var i = 0; i < i1089.length; i += 1) {
    i1088.add(request.d('Piece', i1089[i + 0]));
  }
  i1086.pieces = i1088
  request.r(i1087[3], i1087[4], 0, i1086, 'deadSFX')
  i1086.maxForce = new pc.Vec2( i1087[5], i1087[6] )
  i1086.minForce = new pc.Vec2( i1087[7], i1087[8] )
  request.r(i1087[9], i1087[10], 0, i1086, 'balance')
  i1086.isDead = !!i1087[11]
  request.r(i1087[12], i1087[13], 0, i1086, 'movement')
  return i1086
}

Deserializers["Piece"] = function (request, data, root) {
  var i1092 = root || request.c( 'Piece' )
  var i1093 = data
  request.r(i1093[0], i1093[1], 0, i1092, 'Joint')
  request.r(i1093[2], i1093[3], 0, i1092, 'Rb')
  return i1092
}

Deserializers["MonsterMovement"] = function (request, data, root) {
  var i1094 = root || request.c( 'MonsterMovement' )
  var i1095 = data
  request.r(i1095[0], i1095[1], 0, i1094, 'body')
  var i1097 = i1095[2]
  var i1096 = []
  for(var i = 0; i < i1097.length; i += 2) {
  request.r(i1097[i + 0], i1097[i + 1], 2, i1096, '')
  }
  i1094.parts = i1096
  var i1099 = i1095[3]
  var i1098 = []
  for(var i = 0; i < i1099.length; i += 2) {
  request.r(i1099[i + 0], i1099[i + 1], 2, i1098, '')
  }
  i1094.sprites = i1098
  request.r(i1095[4], i1095[5], 0, i1094, 'head')
  request.r(i1095[6], i1095[7], 0, i1094, 'neck')
  request.r(i1095[8], i1095[9], 0, i1094, 'balance')
  request.r(i1095[10], i1095[11], 0, i1094, 'attack')
  i1094.nearArm = request.d('MonsterLimb', i1095[12], i1094.nearArm)
  i1094.farArm = request.d('MonsterLimb', i1095[13], i1094.farArm)
  i1094.nearLeg = request.d('MonsterLimb', i1095[14], i1094.nearLeg)
  i1094.farLeg = request.d('MonsterLimb', i1095[15], i1094.farLeg)
  i1094.walkSpeed = i1095[16]
  i1094.acceleration = i1095[17]
  i1094.stepsPerSecond = i1095[18]
  i1094.legSwing = i1095[19]
  i1094.kneeBend = i1095[20]
  i1094.armSwing = i1095[21]
  i1094.standSpread = i1095[22]
  i1094.farArmRest = i1095[23]
  i1094.stopDistance = i1095[24]
  i1094.stopDistanceBehind = i1095[25]
  i1094.motorGain = i1095[26]
  i1094.motorMaxSpeed = i1095[27]
  i1094.motorTorque = i1095[28]
  i1094.deadBodyMass = i1095[29]
  i1094.groundMask = UnityEngine.LayerMask.FromIntegerValue( i1095[30] )
  i1094.groundDistance = i1095[31]
  return i1094
}

Deserializers["MonsterLimb"] = function (request, data, root) {
  var i1104 = root || request.c( 'MonsterLimb' )
  var i1105 = data
  request.r(i1105[0], i1105[1], 0, i1104, 'UpperRb')
  request.r(i1105[2], i1105[3], 0, i1104, 'LowerRb')
  request.r(i1105[4], i1105[5], 0, i1104, 'EndRb')
  request.r(i1105[6], i1105[7], 0, i1104, 'Upper')
  request.r(i1105[8], i1105[9], 0, i1104, 'Lower')
  request.r(i1105[10], i1105[11], 0, i1104, 'End')
  return i1104
}

Deserializers["MonsterAttack"] = function (request, data, root) {
  var i1106 = root || request.c( 'MonsterAttack' )
  var i1107 = data
  i1106.cooldown = i1107[0]
  i1106.blendIn = i1107[1]
  i1106.framesPerSecond = i1107[2]
  i1106.frames = i1107[3]
  request.r(i1107[4], i1107[5], 0, i1106, 'nearFingers')
  request.r(i1107[6], i1107[7], 0, i1106, 'farFingers')
  request.r(i1107[8], i1107[9], 0, i1106, 'jaw')
  i1106.jawDrop = i1107[10]
  i1106.jawTurn = i1107[11]
  return i1106
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D"] = function (request, data, root) {
  var i1108 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D' )
  var i1109 = data
  i1108.bodyType = i1109[0]
  request.r(i1109[1], i1109[2], 0, i1108, 'material')
  i1108.simulated = !!i1109[3]
  i1108.useAutoMass = !!i1109[4]
  i1108.mass = i1109[5]
  i1108.drag = i1109[6]
  i1108.angularDrag = i1109[7]
  i1108.gravityScale = i1109[8]
  i1108.collisionDetectionMode = i1109[9]
  i1108.sleepMode = i1109[10]
  i1108.constraints = i1109[11]
  return i1108
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D"] = function (request, data, root) {
  var i1110 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D' )
  var i1111 = data
  i1110.usedByComposite = !!i1111[0]
  i1110.autoTiling = !!i1111[1]
  i1110.size = new pc.Vec2( i1111[2], i1111[3] )
  i1110.edgeRadius = i1111[4]
  i1110.enabled = !!i1111[5]
  i1110.isTrigger = !!i1111[6]
  i1110.usedByEffector = !!i1111[7]
  i1110.density = i1111[8]
  i1110.offset = new pc.Vec2( i1111[9], i1111[10] )
  request.r(i1111[11], i1111[12], 0, i1110, 'material')
  return i1110
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D"] = function (request, data, root) {
  var i1112 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D' )
  var i1113 = data
  i1112.useLimits = !!i1113[0]
  i1112.limits = request.d('UnityEngine.JointAngleLimits2D', i1113[1], i1112.limits)
  i1112.useMotor = !!i1113[2]
  i1112.motor = request.d('UnityEngine.JointMotor2D', i1113[3], i1112.motor)
  i1112.anchor = new pc.Vec2( i1113[4], i1113[5] )
  i1112.connectedAnchor = new pc.Vec2( i1113[6], i1113[7] )
  i1112.autoConfigureConnectedAnchor = !!i1113[8]
  request.r(i1113[9], i1113[10], 0, i1112, 'connectedBody')
  i1112.breakForce = i1113[11]
  i1112.breakTorque = i1113[12]
  i1112.enableCollision = !!i1113[13]
  i1112.enabled = !!i1113[14]
  return i1112
}

Deserializers["BalanceController"] = function (request, data, root) {
  var i1114 = root || request.c( 'BalanceController' )
  var i1115 = data
  i1114.targetRotation = i1115[0]
  i1114.force = i1115[1]
  return i1114
}

Deserializers["CoatSway"] = function (request, data, root) {
  var i1116 = root || request.c( 'CoatSway' )
  var i1117 = data
  request.r(i1117[0], i1117[1], 0, i1116, 'monster')
  request.r(i1117[2], i1117[3], 0, i1116, 'body')
  request.r(i1117[4], i1117[5], 0, i1116, 'nearThigh')
  request.r(i1117[6], i1117[7], 0, i1116, 'farThigh')
  request.r(i1117[8], i1117[9], 0, i1116, 'art')
  request.r(i1117[10], i1117[11], 0, i1116, 'skirt')
  request.r(i1117[12], i1117[13], 0, i1116, 'hem')
  i1116.maxSkirt = i1117[14]
  i1116.maxHem = i1117[15]
  return i1116
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i1118 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i1119 = data
  i1118.name = i1119[0]
  i1118.index = i1119[1]
  i1118.startup = !!i1119[2]
  return i1118
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i1120 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i1121 = data
  i1120.aspect = i1121[0]
  i1120.orthographic = !!i1121[1]
  i1120.orthographicSize = i1121[2]
  i1120.backgroundColor = new pc.Color(i1121[3], i1121[4], i1121[5], i1121[6])
  i1120.nearClipPlane = i1121[7]
  i1120.farClipPlane = i1121[8]
  i1120.fieldOfView = i1121[9]
  i1120.depth = i1121[10]
  i1120.clearFlags = i1121[11]
  i1120.cullingMask = i1121[12]
  i1120.rect = i1121[13]
  request.r(i1121[14], i1121[15], 0, i1120, 'targetTexture')
  i1120.usePhysicalProperties = !!i1121[16]
  i1120.focalLength = i1121[17]
  i1120.sensorSize = new pc.Vec2( i1121[18], i1121[19] )
  i1120.lensShift = new pc.Vec2( i1121[20], i1121[21] )
  i1120.gateFit = i1121[22]
  i1120.commandBufferCount = i1121[23]
  i1120.cameraType = i1121[24]
  i1120.enabled = !!i1121[25]
  return i1120
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i1122 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i1123 = data
  request.r(i1123[0], i1123[1], 0, i1122, 'm_FirstSelected')
  i1122.m_sendNavigationEvents = !!i1123[2]
  i1122.m_DragThreshold = i1123[3]
  return i1122
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i1124 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i1125 = data
  i1124.m_HorizontalAxis = i1125[0]
  i1124.m_VerticalAxis = i1125[1]
  i1124.m_SubmitButton = i1125[2]
  i1124.m_CancelButton = i1125[3]
  i1124.m_InputActionsPerSecond = i1125[4]
  i1124.m_RepeatDelay = i1125[5]
  i1124.m_ForceModuleActive = !!i1125[6]
  i1124.m_SendPointerHoverToParent = !!i1125[7]
  return i1124
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i1126 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i1127 = data
  i1126.pivot = new pc.Vec2( i1127[0], i1127[1] )
  i1126.anchorMin = new pc.Vec2( i1127[2], i1127[3] )
  i1126.anchorMax = new pc.Vec2( i1127[4], i1127[5] )
  i1126.sizeDelta = new pc.Vec2( i1127[6], i1127[7] )
  i1126.anchoredPosition3D = new pc.Vec3( i1127[8], i1127[9], i1127[10] )
  i1126.rotation = new pc.Quat(i1127[11], i1127[12], i1127[13], i1127[14])
  i1126.scale = new pc.Vec3( i1127[15], i1127[16], i1127[17] )
  return i1126
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i1128 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i1129 = data
  i1128.planeDistance = i1129[0]
  i1128.referencePixelsPerUnit = i1129[1]
  i1128.isFallbackOverlay = !!i1129[2]
  i1128.renderMode = i1129[3]
  i1128.renderOrder = i1129[4]
  i1128.sortingLayerName = i1129[5]
  i1128.sortingOrder = i1129[6]
  i1128.scaleFactor = i1129[7]
  request.r(i1129[8], i1129[9], 0, i1128, 'worldCamera')
  i1128.overrideSorting = !!i1129[10]
  i1128.pixelPerfect = !!i1129[11]
  i1128.targetDisplay = i1129[12]
  i1128.overridePixelPerfect = !!i1129[13]
  i1128.enabled = !!i1129[14]
  return i1128
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i1130 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i1131 = data
  i1130.m_UiScaleMode = i1131[0]
  i1130.m_ReferencePixelsPerUnit = i1131[1]
  i1130.m_ScaleFactor = i1131[2]
  i1130.m_ReferenceResolution = new pc.Vec2( i1131[3], i1131[4] )
  i1130.m_ScreenMatchMode = i1131[5]
  i1130.m_MatchWidthOrHeight = i1131[6]
  i1130.m_PhysicalUnit = i1131[7]
  i1130.m_FallbackScreenDPI = i1131[8]
  i1130.m_DefaultSpriteDPI = i1131[9]
  i1130.m_DynamicPixelsPerUnit = i1131[10]
  i1130.m_PresetInfoIsWorld = !!i1131[11]
  return i1130
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i1132 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i1133 = data
  i1132.m_IgnoreReversedGraphics = !!i1133[0]
  i1132.m_BlockingObjects = i1133[1]
  i1132.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i1133[2] )
  return i1132
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i1134 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i1135 = data
  i1134.cullTransparentMesh = !!i1135[0]
  return i1134
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i1136 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i1137 = data
  request.r(i1137[0], i1137[1], 0, i1136, 'm_Texture')
  i1136.m_UVRect = UnityEngine.Rect.MinMaxRect(i1137[2], i1137[3], i1137[4], i1137[5])
  request.r(i1137[6], i1137[7], 0, i1136, 'm_Material')
  i1136.m_Maskable = !!i1137[8]
  i1136.m_Color = new pc.Color(i1137[9], i1137[10], i1137[11], i1137[12])
  i1136.m_RaycastTarget = !!i1137[13]
  i1136.m_RaycastPadding = new pc.Vec4( i1137[14], i1137[15], i1137[16], i1137[17] )
  return i1136
}

Deserializers["UnityEngine.UI.AspectRatioFitter"] = function (request, data, root) {
  var i1138 = root || request.c( 'UnityEngine.UI.AspectRatioFitter' )
  var i1139 = data
  i1138.m_AspectMode = i1139[0]
  i1138.m_AspectRatio = i1139[1]
  return i1138
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i1140 = root || request.c( 'UnityEngine.UI.Button' )
  var i1141 = data
  i1140.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i1141[0], i1140.m_OnClick)
  i1140.m_Navigation = request.d('UnityEngine.UI.Navigation', i1141[1], i1140.m_Navigation)
  i1140.m_Transition = i1141[2]
  i1140.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1141[3], i1140.m_Colors)
  i1140.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1141[4], i1140.m_SpriteState)
  i1140.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1141[5], i1140.m_AnimationTriggers)
  i1140.m_Interactable = !!i1141[6]
  request.r(i1141[7], i1141[8], 0, i1140, 'm_TargetGraphic')
  return i1140
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i1142 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i1143 = data
  i1142.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1143[0], i1142.m_PersistentCalls)
  return i1142
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i1144 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i1145 = data
  var i1147 = i1145[0]
  var i1146 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i1147.length; i += 1) {
    i1146.add(request.d('UnityEngine.Events.PersistentCall', i1147[i + 0]));
  }
  i1144.m_Calls = i1146
  return i1144
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i1150 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i1151 = data
  request.r(i1151[0], i1151[1], 0, i1150, 'm_Target')
  i1150.m_TargetAssemblyTypeName = i1151[2]
  i1150.m_MethodName = i1151[3]
  i1150.m_Mode = i1151[4]
  i1150.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i1151[5], i1150.m_Arguments)
  i1150.m_CallState = i1151[6]
  return i1150
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i1152 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i1153 = data
  i1152.m_Mode = i1153[0]
  i1152.m_WrapAround = !!i1153[1]
  request.r(i1153[2], i1153[3], 0, i1152, 'm_SelectOnUp')
  request.r(i1153[4], i1153[5], 0, i1152, 'm_SelectOnDown')
  request.r(i1153[6], i1153[7], 0, i1152, 'm_SelectOnLeft')
  request.r(i1153[8], i1153[9], 0, i1152, 'm_SelectOnRight')
  return i1152
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i1154 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i1155 = data
  i1154.m_NormalColor = new pc.Color(i1155[0], i1155[1], i1155[2], i1155[3])
  i1154.m_HighlightedColor = new pc.Color(i1155[4], i1155[5], i1155[6], i1155[7])
  i1154.m_PressedColor = new pc.Color(i1155[8], i1155[9], i1155[10], i1155[11])
  i1154.m_SelectedColor = new pc.Color(i1155[12], i1155[13], i1155[14], i1155[15])
  i1154.m_DisabledColor = new pc.Color(i1155[16], i1155[17], i1155[18], i1155[19])
  i1154.m_ColorMultiplier = i1155[20]
  i1154.m_FadeDuration = i1155[21]
  return i1154
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i1156 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i1157 = data
  request.r(i1157[0], i1157[1], 0, i1156, 'm_HighlightedSprite')
  request.r(i1157[2], i1157[3], 0, i1156, 'm_PressedSprite')
  request.r(i1157[4], i1157[5], 0, i1156, 'm_SelectedSprite')
  request.r(i1157[6], i1157[7], 0, i1156, 'm_DisabledSprite')
  return i1156
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i1158 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i1159 = data
  i1158.m_NormalTrigger = i1159[0]
  i1158.m_HighlightedTrigger = i1159[1]
  i1158.m_PressedTrigger = i1159[2]
  i1158.m_SelectedTrigger = i1159[3]
  i1158.m_DisabledTrigger = i1159[4]
  return i1158
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i1160 = root || request.c( 'UnityEngine.UI.Image' )
  var i1161 = data
  request.r(i1161[0], i1161[1], 0, i1160, 'm_Sprite')
  i1160.m_Type = i1161[2]
  i1160.m_PreserveAspect = !!i1161[3]
  i1160.m_FillCenter = !!i1161[4]
  i1160.m_FillMethod = i1161[5]
  i1160.m_FillAmount = i1161[6]
  i1160.m_FillClockwise = !!i1161[7]
  i1160.m_FillOrigin = i1161[8]
  i1160.m_UseSpriteMesh = !!i1161[9]
  i1160.m_PixelsPerUnitMultiplier = i1161[10]
  request.r(i1161[11], i1161[12], 0, i1160, 'm_Material')
  i1160.m_Maskable = !!i1161[13]
  i1160.m_Color = new pc.Color(i1161[14], i1161[15], i1161[16], i1161[17])
  i1160.m_RaycastTarget = !!i1161[18]
  i1160.m_RaycastPadding = new pc.Vec4( i1161[19], i1161[20], i1161[21], i1161[22] )
  return i1160
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i1162 = root || request.c( 'UnityEngine.UI.Text' )
  var i1163 = data
  i1162.m_FontData = request.d('UnityEngine.UI.FontData', i1163[0], i1162.m_FontData)
  i1162.m_Text = i1163[1]
  request.r(i1163[2], i1163[3], 0, i1162, 'm_Material')
  i1162.m_Maskable = !!i1163[4]
  i1162.m_Color = new pc.Color(i1163[5], i1163[6], i1163[7], i1163[8])
  i1162.m_RaycastTarget = !!i1163[9]
  i1162.m_RaycastPadding = new pc.Vec4( i1163[10], i1163[11], i1163[12], i1163[13] )
  return i1162
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i1164 = root || request.c( 'UnityEngine.UI.FontData' )
  var i1165 = data
  request.r(i1165[0], i1165[1], 0, i1164, 'm_Font')
  i1164.m_FontSize = i1165[2]
  i1164.m_FontStyle = i1165[3]
  i1164.m_BestFit = !!i1165[4]
  i1164.m_MinSize = i1165[5]
  i1164.m_MaxSize = i1165[6]
  i1164.m_Alignment = i1165[7]
  i1164.m_AlignByGeometry = !!i1165[8]
  i1164.m_RichText = !!i1165[9]
  i1164.m_HorizontalOverflow = i1165[10]
  i1164.m_VerticalOverflow = i1165[11]
  i1164.m_LineSpacing = i1165[12]
  return i1164
}

Deserializers["DG.Tweening.DOTweenAnimation"] = function (request, data, root) {
  var i1166 = root || request.c( 'DG.Tweening.DOTweenAnimation' )
  var i1167 = data
  i1166.targetIsSelf = !!i1167[0]
  request.r(i1167[1], i1167[2], 0, i1166, 'targetGO')
  i1166.tweenTargetIsTargetGO = !!i1167[3]
  i1166.delay = i1167[4]
  i1166.duration = i1167[5]
  i1166.easeType = i1167[6]
  i1166.easeCurve = new pc.AnimationCurve( { keys_flow: i1167[7] } )
  i1166.loopType = i1167[8]
  i1166.loops = i1167[9]
  i1166.id = i1167[10]
  i1166.isRelative = !!i1167[11]
  i1166.isFrom = !!i1167[12]
  i1166.isIndependentUpdate = !!i1167[13]
  i1166.autoKill = !!i1167[14]
  i1166.autoGenerate = !!i1167[15]
  i1166.isActive = !!i1167[16]
  i1166.isValid = !!i1167[17]
  request.r(i1167[18], i1167[19], 0, i1166, 'target')
  i1166.animationType = i1167[20]
  i1166.targetType = i1167[21]
  i1166.forcedTargetType = i1167[22]
  i1166.autoPlay = !!i1167[23]
  i1166.useTargetAsV3 = !!i1167[24]
  i1166.endValueFloat = i1167[25]
  i1166.endValueV3 = new pc.Vec3( i1167[26], i1167[27], i1167[28] )
  i1166.endValueV2 = new pc.Vec2( i1167[29], i1167[30] )
  i1166.endValueColor = new pc.Color(i1167[31], i1167[32], i1167[33], i1167[34])
  i1166.endValueString = i1167[35]
  i1166.endValueRect = UnityEngine.Rect.MinMaxRect(i1167[36], i1167[37], i1167[38], i1167[39])
  request.r(i1167[40], i1167[41], 0, i1166, 'endValueTransform')
  i1166.optionalBool0 = !!i1167[42]
  i1166.optionalBool1 = !!i1167[43]
  i1166.optionalFloat0 = i1167[44]
  i1166.optionalInt0 = i1167[45]
  i1166.optionalRotationMode = i1167[46]
  i1166.optionalScrambleMode = i1167[47]
  i1166.optionalShakeRandomnessMode = i1167[48]
  i1166.optionalString = i1167[49]
  i1166.updateType = i1167[50]
  i1166.isSpeedBased = !!i1167[51]
  i1166.hasOnStart = !!i1167[52]
  i1166.hasOnPlay = !!i1167[53]
  i1166.hasOnUpdate = !!i1167[54]
  i1166.hasOnStepComplete = !!i1167[55]
  i1166.hasOnComplete = !!i1167[56]
  i1166.hasOnTweenCreated = !!i1167[57]
  i1166.hasOnRewind = !!i1167[58]
  i1166.onStart = request.d('UnityEngine.Events.UnityEvent', i1167[59], i1166.onStart)
  i1166.onPlay = request.d('UnityEngine.Events.UnityEvent', i1167[60], i1166.onPlay)
  i1166.onUpdate = request.d('UnityEngine.Events.UnityEvent', i1167[61], i1166.onUpdate)
  i1166.onStepComplete = request.d('UnityEngine.Events.UnityEvent', i1167[62], i1166.onStepComplete)
  i1166.onComplete = request.d('UnityEngine.Events.UnityEvent', i1167[63], i1166.onComplete)
  i1166.onTweenCreated = request.d('UnityEngine.Events.UnityEvent', i1167[64], i1166.onTweenCreated)
  i1166.onRewind = request.d('UnityEngine.Events.UnityEvent', i1167[65], i1166.onRewind)
  return i1166
}

Deserializers["UnityEngine.Events.UnityEvent"] = function (request, data, root) {
  var i1168 = root || request.c( 'UnityEngine.Events.UnityEvent' )
  var i1169 = data
  i1168.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1169[0], i1168.m_PersistentCalls)
  return i1168
}

Deserializers["DropCooldown"] = function (request, data, root) {
  var i1170 = root || request.c( 'DropCooldown' )
  var i1171 = data
  request.r(i1171[0], i1171[1], 0, i1170, 'cover')
  return i1170
}

Deserializers["PlayerController"] = function (request, data, root) {
  var i1172 = root || request.c( 'PlayerController' )
  var i1173 = data
  i1172.ShootCD = i1173[0]
  request.r(i1173[1], i1173[2], 0, i1172, 'currentMonster')
  request.r(i1173[3], i1173[4], 0, i1172, 'left')
  request.r(i1173[5], i1173[6], 0, i1172, 'right')
  request.r(i1173[7], i1173[8], 0, i1172, 'gun')
  request.r(i1173[9], i1173[10], 0, i1172, 'bulletPrefab')
  i1172.canShoot = !!i1173[11]
  i1172.onCD = !!i1173[12]
  request.r(i1173[13], i1173[14], 0, i1172, 'poolParent')
  request.r(i1173[15], i1173[16], 0, i1172, 'shootSound')
  i1172.timeMotor = i1173[17]
  return i1172
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.TargetJoint2D"] = function (request, data, root) {
  var i1174 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.TargetJoint2D' )
  var i1175 = data
  i1174.autoConfigureTarget = !!i1175[0]
  i1174.target = new pc.Vec2( i1175[1], i1175[2] )
  i1174.anchor = new pc.Vec2( i1175[3], i1175[4] )
  i1174.maxForce = i1175[5]
  i1174.dampingRatio = i1175[6]
  i1174.frequency = i1175[7]
  request.r(i1175[8], i1175[9], 0, i1174, 'connectedBody')
  i1174.breakForce = i1175[10]
  i1174.breakTorque = i1175[11]
  i1174.enableCollision = !!i1175[12]
  i1174.enabled = !!i1175[13]
  return i1174
}

Deserializers["GameController"] = function (request, data, root) {
  var i1176 = root || request.c( 'GameController' )
  var i1177 = data
  i1176.DropCD = i1177[0]
  i1176.OnAddMonster = request.d('System.Action', i1177[1], i1176.OnAddMonster)
  request.r(i1177[2], i1177[3], 0, i1176, 'area')
  request.r(i1177[4], i1177[5], 0, i1176, 'player')
  request.r(i1177[6], i1177[7], 0, i1176, 'areaTut')
  request.r(i1177[8], i1177[9], 0, i1176, 'tut')
  i1176.numMonster = i1177[10]
  var i1179 = i1177[11]
  var i1178 = new (System.Collections.Generic.List$1(Bridge.ns('Monster')))
  for(var i = 0; i < i1179.length; i += 1) {
    i1178.add(request.d('Monster', i1179[i + 0]));
  }
  i1176.monsters = i1178
  i1176.currentMonster = request.d('Monster', i1177[12], i1176.currentMonster)
  request.r(i1177[13], i1177[14], 0, i1176, 'world')
  request.r(i1177[15], i1177[16], 0, i1176, 'clickSound')
  return i1176
}

Deserializers["System.Action"] = function (request, data, root) {
  var i1180 = root || request.c( 'System.Action' )
  var i1181 = data
  return i1180
}

Deserializers["Monster"] = function (request, data, root) {
  var i1184 = root || request.c( 'Monster' )
  var i1185 = data
  request.r(i1185[0], i1185[1], 0, i1184, 'Button')
  request.r(i1185[2], i1185[3], 0, i1184, 'Selected')
  request.r(i1185[4], i1185[5], 0, i1184, 'Prefab')
  request.r(i1185[6], i1185[7], 0, i1184, 'Cooldown')
  return i1184
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i1186 = root || request.c( 'LayoutController' )
  var i1187 = data
  request.r(i1187[0], i1187[1], 0, i1186, 'main')
  request.r(i1187[2], i1187[3], 0, i1186, 'button')
  return i1186
}

Deserializers["LunaController"] = function (request, data, root) {
  var i1188 = root || request.c( 'LunaController' )
  var i1189 = data
  request.r(i1189[0], i1189[1], 0, i1188, 'BGTexture')
  i1188.UseTime = !!i1189[2]
  i1188.TimePlay = i1189[3]
  i1188.UseCountPlay = !!i1189[4]
  i1188.MaxCountPlay = i1189[5]
  request.r(i1189[6], i1189[7], 0, i1188, 'BGImage')
  var i1191 = i1189[8]
  var i1190 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i1191.length; i += 2) {
  request.r(i1191[i + 0], i1191[i + 1], 1, i1190, '')
  }
  i1188.CTA = i1190
  request.r(i1189[9], i1189[10], 0, i1188, 'endCard')
  i1188.count = i1189[11]
  return i1188
}

Deserializers["AudioController"] = function (request, data, root) {
  var i1194 = root || request.c( 'AudioController' )
  var i1195 = data
  request.r(i1195[0], i1195[1], 0, i1194, 'BGM')
  request.r(i1195[2], i1195[3], 0, i1194, 'musicSource')
  request.r(i1195[4], i1195[5], 0, i1194, 'pool')
  return i1194
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i1196 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i1197 = data
  request.r(i1197[0], i1197[1], 0, i1196, 'clip')
  request.r(i1197[2], i1197[3], 0, i1196, 'outputAudioMixerGroup')
  i1196.playOnAwake = !!i1197[4]
  i1196.loop = !!i1197[5]
  i1196.time = i1197[6]
  i1196.volume = i1197[7]
  i1196.pitch = i1197[8]
  i1196.enabled = !!i1197[9]
  return i1196
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i1198 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i1199 = data
  i1198.ambientIntensity = i1199[0]
  i1198.reflectionIntensity = i1199[1]
  i1198.ambientMode = i1199[2]
  i1198.ambientLight = new pc.Color(i1199[3], i1199[4], i1199[5], i1199[6])
  i1198.ambientSkyColor = new pc.Color(i1199[7], i1199[8], i1199[9], i1199[10])
  i1198.ambientGroundColor = new pc.Color(i1199[11], i1199[12], i1199[13], i1199[14])
  i1198.ambientEquatorColor = new pc.Color(i1199[15], i1199[16], i1199[17], i1199[18])
  i1198.fogColor = new pc.Color(i1199[19], i1199[20], i1199[21], i1199[22])
  i1198.fogEndDistance = i1199[23]
  i1198.fogStartDistance = i1199[24]
  i1198.fogDensity = i1199[25]
  i1198.fog = !!i1199[26]
  request.r(i1199[27], i1199[28], 0, i1198, 'skybox')
  i1198.fogMode = i1199[29]
  var i1201 = i1199[30]
  var i1200 = []
  for(var i = 0; i < i1201.length; i += 1) {
    i1200.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i1201[i + 0]) );
  }
  i1198.lightmaps = i1200
  i1198.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i1199[31], i1198.lightProbes)
  i1198.lightmapsMode = i1199[32]
  i1198.mixedBakeMode = i1199[33]
  i1198.environmentLightingMode = i1199[34]
  i1198.ambientProbe = new pc.SphericalHarmonicsL2(i1199[35])
  request.r(i1199[36], i1199[37], 0, i1198, 'customReflection')
  request.r(i1199[38], i1199[39], 0, i1198, 'defaultReflection')
  i1198.defaultReflectionMode = i1199[40]
  i1198.defaultReflectionResolution = i1199[41]
  i1198.sunLightObjectId = i1199[42]
  i1198.pixelLightCount = i1199[43]
  i1198.defaultReflectionHDR = !!i1199[44]
  i1198.hasLightDataAsset = !!i1199[45]
  i1198.hasManualGenerate = !!i1199[46]
  return i1198
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i1204 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i1205 = data
  request.r(i1205[0], i1205[1], 0, i1204, 'lightmapColor')
  request.r(i1205[2], i1205[3], 0, i1204, 'lightmapDirection')
  request.r(i1205[4], i1205[5], 0, i1204, 'shadowMask')
  return i1204
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i1206 = root || new UnityEngine.LightProbes()
  var i1207 = data
  return i1206
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i1214 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i1215 = data
  var i1217 = i1215[0]
  var i1216 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i1217.length; i += 1) {
    i1216.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i1217[i + 0]));
  }
  i1214.ShaderCompilationErrors = i1216
  i1214.name = i1215[1]
  i1214.guid = i1215[2]
  var i1219 = i1215[3]
  var i1218 = []
  for(var i = 0; i < i1219.length; i += 1) {
    i1218.push( i1219[i + 0] );
  }
  i1214.shaderDefinedKeywords = i1218
  var i1221 = i1215[4]
  var i1220 = []
  for(var i = 0; i < i1221.length; i += 1) {
    i1220.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i1221[i + 0]) );
  }
  i1214.passes = i1220
  var i1223 = i1215[5]
  var i1222 = []
  for(var i = 0; i < i1223.length; i += 1) {
    i1222.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i1223[i + 0]) );
  }
  i1214.usePasses = i1222
  var i1225 = i1215[6]
  var i1224 = []
  for(var i = 0; i < i1225.length; i += 1) {
    i1224.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i1225[i + 0]) );
  }
  i1214.defaultParameterValues = i1224
  request.r(i1215[7], i1215[8], 0, i1214, 'unityFallbackShader')
  i1214.readDepth = !!i1215[9]
  i1214.hasDepthOnlyPass = !!i1215[10]
  i1214.isCreatedByShaderGraph = !!i1215[11]
  i1214.disableBatching = !!i1215[12]
  i1214.compiled = !!i1215[13]
  return i1214
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i1228 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i1229 = data
  i1228.shaderName = i1229[0]
  i1228.errorMessage = i1229[1]
  return i1228
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i1234 = root || new pc.UnityShaderPass()
  var i1235 = data
  i1234.id = i1235[0]
  i1234.subShaderIndex = i1235[1]
  i1234.name = i1235[2]
  i1234.passType = i1235[3]
  i1234.grabPassTextureName = i1235[4]
  i1234.usePass = !!i1235[5]
  i1234.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1235[6], i1234.zTest)
  i1234.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1235[7], i1234.zWrite)
  i1234.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1235[8], i1234.culling)
  i1234.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1235[9], i1234.blending)
  i1234.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1235[10], i1234.alphaBlending)
  i1234.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1235[11], i1234.colorWriteMask)
  i1234.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1235[12], i1234.offsetUnits)
  i1234.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1235[13], i1234.offsetFactor)
  i1234.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1235[14], i1234.stencilRef)
  i1234.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1235[15], i1234.stencilReadMask)
  i1234.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1235[16], i1234.stencilWriteMask)
  i1234.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1235[17], i1234.stencilOp)
  i1234.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1235[18], i1234.stencilOpFront)
  i1234.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1235[19], i1234.stencilOpBack)
  var i1237 = i1235[20]
  var i1236 = []
  for(var i = 0; i < i1237.length; i += 1) {
    i1236.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i1237[i + 0]) );
  }
  i1234.tags = i1236
  var i1239 = i1235[21]
  var i1238 = []
  for(var i = 0; i < i1239.length; i += 1) {
    i1238.push( i1239[i + 0] );
  }
  i1234.passDefinedKeywords = i1238
  var i1241 = i1235[22]
  var i1240 = []
  for(var i = 0; i < i1241.length; i += 1) {
    i1240.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i1241[i + 0]) );
  }
  i1234.passDefinedKeywordGroups = i1240
  var i1243 = i1235[23]
  var i1242 = []
  for(var i = 0; i < i1243.length; i += 1) {
    i1242.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1243[i + 0]) );
  }
  i1234.variants = i1242
  var i1245 = i1235[24]
  var i1244 = []
  for(var i = 0; i < i1245.length; i += 1) {
    i1244.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1245[i + 0]) );
  }
  i1234.excludedVariants = i1244
  i1234.hasDepthReader = !!i1235[25]
  return i1234
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i1246 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i1247 = data
  i1246.val = i1247[0]
  i1246.name = i1247[1]
  return i1246
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i1248 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i1249 = data
  i1248.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1249[0], i1248.src)
  i1248.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1249[1], i1248.dst)
  i1248.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1249[2], i1248.op)
  return i1248
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i1250 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i1251 = data
  i1250.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1251[0], i1250.pass)
  i1250.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1251[1], i1250.fail)
  i1250.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1251[2], i1250.zFail)
  i1250.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1251[3], i1250.comp)
  return i1250
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i1254 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i1255 = data
  i1254.name = i1255[0]
  i1254.value = i1255[1]
  return i1254
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i1258 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i1259 = data
  var i1261 = i1259[0]
  var i1260 = []
  for(var i = 0; i < i1261.length; i += 1) {
    i1260.push( i1261[i + 0] );
  }
  i1258.keywords = i1260
  i1258.hasDiscard = !!i1259[1]
  return i1258
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i1264 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i1265 = data
  i1264.passId = i1265[0]
  i1264.subShaderIndex = i1265[1]
  var i1267 = i1265[2]
  var i1266 = []
  for(var i = 0; i < i1267.length; i += 1) {
    i1266.push( i1267[i + 0] );
  }
  i1264.keywords = i1266
  i1264.vertexProgram = i1265[3]
  i1264.fragmentProgram = i1265[4]
  i1264.exportedForWebGl2 = !!i1265[5]
  i1264.readDepth = !!i1265[6]
  return i1264
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i1270 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i1271 = data
  request.r(i1271[0], i1271[1], 0, i1270, 'shader')
  i1270.pass = i1271[2]
  return i1270
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i1274 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i1275 = data
  i1274.name = i1275[0]
  i1274.type = i1275[1]
  i1274.value = new pc.Vec4( i1275[2], i1275[3], i1275[4], i1275[5] )
  i1274.textureValue = i1275[6]
  i1274.shaderPropertyFlag = i1275[7]
  return i1274
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i1276 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i1277 = data
  i1276.name = i1277[0]
  request.r(i1277[1], i1277[2], 0, i1276, 'texture')
  i1276.aabb = i1277[3]
  i1276.vertices = i1277[4]
  i1276.triangles = i1277[5]
  i1276.textureRect = UnityEngine.Rect.MinMaxRect(i1277[6], i1277[7], i1277[8], i1277[9])
  i1276.packedRect = UnityEngine.Rect.MinMaxRect(i1277[10], i1277[11], i1277[12], i1277[13])
  i1276.border = new pc.Vec4( i1277[14], i1277[15], i1277[16], i1277[17] )
  i1276.transparency = i1277[18]
  i1276.bounds = i1277[19]
  i1276.pixelsPerUnit = i1277[20]
  i1276.textureWidth = i1277[21]
  i1276.textureHeight = i1277[22]
  i1276.nativeSize = new pc.Vec2( i1277[23], i1277[24] )
  i1276.pivot = new pc.Vec2( i1277[25], i1277[26] )
  i1276.textureRectOffset = new pc.Vec2( i1277[27], i1277[28] )
  return i1276
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i1278 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i1279 = data
  i1278.name = i1279[0]
  return i1278
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i1280 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i1281 = data
  i1280.name = i1281[0]
  i1280.ascent = i1281[1]
  i1280.originalLineHeight = i1281[2]
  i1280.fontSize = i1281[3]
  var i1283 = i1281[4]
  var i1282 = []
  for(var i = 0; i < i1283.length; i += 1) {
    i1282.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i1283[i + 0]) );
  }
  i1280.characterInfo = i1282
  request.r(i1281[5], i1281[6], 0, i1280, 'texture')
  i1280.originalFontSize = i1281[7]
  return i1280
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i1286 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i1287 = data
  i1286.index = i1287[0]
  i1286.advance = i1287[1]
  i1286.bearing = i1287[2]
  i1286.glyphWidth = i1287[3]
  i1286.glyphHeight = i1287[4]
  i1286.minX = i1287[5]
  i1286.maxX = i1287[6]
  i1286.minY = i1287[7]
  i1286.maxY = i1287[8]
  i1286.uvBottomLeftX = i1287[9]
  i1286.uvBottomLeftY = i1287[10]
  i1286.uvBottomRightX = i1287[11]
  i1286.uvBottomRightY = i1287[12]
  i1286.uvTopLeftX = i1287[13]
  i1286.uvTopLeftY = i1287[14]
  i1286.uvTopRightX = i1287[15]
  i1286.uvTopRightY = i1287[16]
  return i1286
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i1288 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i1289 = data
  i1288.useSafeMode = !!i1289[0]
  i1288.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i1289[1], i1288.safeModeOptions)
  i1288.timeScale = i1289[2]
  i1288.unscaledTimeScale = i1289[3]
  i1288.useSmoothDeltaTime = !!i1289[4]
  i1288.maxSmoothUnscaledTime = i1289[5]
  i1288.rewindCallbackMode = i1289[6]
  i1288.showUnityEditorReport = !!i1289[7]
  i1288.logBehaviour = i1289[8]
  i1288.drawGizmos = !!i1289[9]
  i1288.defaultRecyclable = !!i1289[10]
  i1288.defaultAutoPlay = i1289[11]
  i1288.defaultUpdateType = i1289[12]
  i1288.defaultTimeScaleIndependent = !!i1289[13]
  i1288.defaultEaseType = i1289[14]
  i1288.defaultEaseOvershootOrAmplitude = i1289[15]
  i1288.defaultEasePeriod = i1289[16]
  i1288.defaultAutoKill = !!i1289[17]
  i1288.defaultLoopType = i1289[18]
  i1288.debugMode = !!i1289[19]
  i1288.debugStoreTargetId = !!i1289[20]
  i1288.showPreviewPanel = !!i1289[21]
  i1288.storeSettingsLocation = i1289[22]
  i1288.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i1289[23], i1288.modules)
  i1288.createASMDEF = !!i1289[24]
  i1288.showPlayingTweens = !!i1289[25]
  i1288.showPausedTweens = !!i1289[26]
  return i1288
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i1290 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i1291 = data
  i1290.logBehaviour = i1291[0]
  i1290.nestedTweenFailureBehaviour = i1291[1]
  return i1290
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i1292 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i1293 = data
  i1292.showPanel = !!i1293[0]
  i1292.audioEnabled = !!i1293[1]
  i1292.physicsEnabled = !!i1293[2]
  i1292.physics2DEnabled = !!i1293[3]
  i1292.spriteEnabled = !!i1293[4]
  i1292.uiEnabled = !!i1293[5]
  i1292.textMeshProEnabled = !!i1293[6]
  i1292.tk2DEnabled = !!i1293[7]
  i1292.deAudioEnabled = !!i1293[8]
  i1292.deUnityExtendedEnabled = !!i1293[9]
  i1292.epoOutlineEnabled = !!i1293[10]
  return i1292
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1294 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1295 = data
  var i1297 = i1295[0]
  var i1296 = []
  for(var i = 0; i < i1297.length; i += 1) {
    i1296.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1297[i + 0]) );
  }
  i1294.files = i1296
  i1294.componentToPrefabIds = i1295[1]
  return i1294
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1300 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1301 = data
  i1300.path = i1301[0]
  request.r(i1301[1], i1301[2], 0, i1300, 'unityObject')
  return i1300
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1302 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1303 = data
  var i1305 = i1303[0]
  var i1304 = []
  for(var i = 0; i < i1305.length; i += 1) {
    i1304.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1305[i + 0]) );
  }
  i1302.scriptsExecutionOrder = i1304
  var i1307 = i1303[1]
  var i1306 = []
  for(var i = 0; i < i1307.length; i += 1) {
    i1306.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1307[i + 0]) );
  }
  i1302.sortingLayers = i1306
  var i1309 = i1303[2]
  var i1308 = []
  for(var i = 0; i < i1309.length; i += 1) {
    i1308.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1309[i + 0]) );
  }
  i1302.cullingLayers = i1308
  i1302.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1303[3], i1302.timeSettings)
  i1302.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1303[4], i1302.physicsSettings)
  i1302.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1303[5], i1302.physics2DSettings)
  i1302.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1303[6], i1302.qualitySettings)
  i1302.enableRealtimeShadows = !!i1303[7]
  i1302.enableAutoInstancing = !!i1303[8]
  i1302.enableStaticBatching = !!i1303[9]
  i1302.enableDynamicBatching = !!i1303[10]
  i1302.usePreservativeDynamicBatching = !!i1303[11]
  i1302.lightmapEncodingQuality = i1303[12]
  i1302.desiredColorSpace = i1303[13]
  var i1311 = i1303[14]
  var i1310 = []
  for(var i = 0; i < i1311.length; i += 1) {
    i1310.push( i1311[i + 0] );
  }
  i1302.allTags = i1310
  return i1302
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1314 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1315 = data
  i1314.name = i1315[0]
  i1314.value = i1315[1]
  return i1314
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1318 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1319 = data
  i1318.id = i1319[0]
  i1318.name = i1319[1]
  i1318.value = i1319[2]
  return i1318
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1322 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1323 = data
  i1322.id = i1323[0]
  i1322.name = i1323[1]
  return i1322
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1324 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1325 = data
  i1324.fixedDeltaTime = i1325[0]
  i1324.maximumDeltaTime = i1325[1]
  i1324.timeScale = i1325[2]
  i1324.maximumParticleTimestep = i1325[3]
  return i1324
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1326 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1327 = data
  i1326.gravity = new pc.Vec3( i1327[0], i1327[1], i1327[2] )
  i1326.defaultSolverIterations = i1327[3]
  i1326.bounceThreshold = i1327[4]
  i1326.autoSyncTransforms = !!i1327[5]
  i1326.autoSimulation = !!i1327[6]
  var i1329 = i1327[7]
  var i1328 = []
  for(var i = 0; i < i1329.length; i += 1) {
    i1328.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1329[i + 0]) );
  }
  i1326.collisionMatrix = i1328
  return i1326
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1332 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1333 = data
  i1332.enabled = !!i1333[0]
  i1332.layerId = i1333[1]
  i1332.otherLayerId = i1333[2]
  return i1332
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1334 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1335 = data
  request.r(i1335[0], i1335[1], 0, i1334, 'material')
  i1334.gravity = new pc.Vec2( i1335[2], i1335[3] )
  i1334.positionIterations = i1335[4]
  i1334.velocityIterations = i1335[5]
  i1334.velocityThreshold = i1335[6]
  i1334.maxLinearCorrection = i1335[7]
  i1334.maxAngularCorrection = i1335[8]
  i1334.maxTranslationSpeed = i1335[9]
  i1334.maxRotationSpeed = i1335[10]
  i1334.baumgarteScale = i1335[11]
  i1334.baumgarteTOIScale = i1335[12]
  i1334.timeToSleep = i1335[13]
  i1334.linearSleepTolerance = i1335[14]
  i1334.angularSleepTolerance = i1335[15]
  i1334.defaultContactOffset = i1335[16]
  i1334.autoSimulation = !!i1335[17]
  i1334.queriesHitTriggers = !!i1335[18]
  i1334.queriesStartInColliders = !!i1335[19]
  i1334.callbacksOnDisable = !!i1335[20]
  i1334.reuseCollisionCallbacks = !!i1335[21]
  i1334.autoSyncTransforms = !!i1335[22]
  var i1337 = i1335[23]
  var i1336 = []
  for(var i = 0; i < i1337.length; i += 1) {
    i1336.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1337[i + 0]) );
  }
  i1334.collisionMatrix = i1336
  return i1334
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1340 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1341 = data
  i1340.enabled = !!i1341[0]
  i1340.layerId = i1341[1]
  i1340.otherLayerId = i1341[2]
  return i1340
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1342 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1343 = data
  var i1345 = i1343[0]
  var i1344 = []
  for(var i = 0; i < i1345.length; i += 1) {
    i1344.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1345[i + 0]) );
  }
  i1342.qualityLevels = i1344
  var i1347 = i1343[1]
  var i1346 = []
  for(var i = 0; i < i1347.length; i += 1) {
    i1346.push( i1347[i + 0] );
  }
  i1342.names = i1346
  i1342.shadows = i1343[2]
  i1342.anisotropicFiltering = i1343[3]
  i1342.antiAliasing = i1343[4]
  i1342.lodBias = i1343[5]
  i1342.shadowCascades = i1343[6]
  i1342.shadowDistance = i1343[7]
  i1342.shadowmaskMode = i1343[8]
  i1342.shadowProjection = i1343[9]
  i1342.shadowResolution = i1343[10]
  i1342.softParticles = !!i1343[11]
  i1342.softVegetation = !!i1343[12]
  i1342.activeColorSpace = i1343[13]
  i1342.desiredColorSpace = i1343[14]
  i1342.masterTextureLimit = i1343[15]
  i1342.maxQueuedFrames = i1343[16]
  i1342.particleRaycastBudget = i1343[17]
  i1342.pixelLightCount = i1343[18]
  i1342.realtimeReflectionProbes = !!i1343[19]
  i1342.shadowCascade2Split = i1343[20]
  i1342.shadowCascade4Split = new pc.Vec3( i1343[21], i1343[22], i1343[23] )
  i1342.streamingMipmapsActive = !!i1343[24]
  i1342.vSyncCount = i1343[25]
  i1342.asyncUploadBufferSize = i1343[26]
  i1342.asyncUploadTimeSlice = i1343[27]
  i1342.billboardsFaceCameraPosition = !!i1343[28]
  i1342.shadowNearPlaneOffset = i1343[29]
  i1342.streamingMipmapsMemoryBudget = i1343[30]
  i1342.maximumLODLevel = i1343[31]
  i1342.streamingMipmapsAddAllCameras = !!i1343[32]
  i1342.streamingMipmapsMaxLevelReduction = i1343[33]
  i1342.streamingMipmapsRenderersPerFrame = i1343[34]
  i1342.resolutionScalingFixedDPIFactor = i1343[35]
  i1342.streamingMipmapsMaxFileIORequests = i1343[36]
  i1342.currentQualityLevel = i1343[37]
  return i1342
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i1350 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i1351 = data
  request.r(i1351[0], i1351[1], 0, i1350, 'm_ObjectArgument')
  i1350.m_ObjectArgumentAssemblyTypeName = i1351[2]
  i1350.m_IntArgument = i1351[3]
  i1350.m_FloatArgument = i1351[4]
  i1350.m_StringArgument = i1351[5]
  i1350.m_BoolArgument = !!i1351[6]
  return i1350
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer":{"color":0,"sprite":4,"flipX":6,"flipY":7,"drawMode":8,"size":9,"tileMode":11,"adaptiveModeThreshold":12,"maskInteraction":13,"spriteSortPoint":14,"enabled":15,"sharedMaterial":16,"sharedMaterials":18,"receiveShadows":19,"shadowCastingMode":20,"sortingLayerID":21,"sortingOrder":22,"lightmapIndex":23,"lightmapSceneIndex":24,"lightmapScaleOffset":25,"lightProbeUsage":29,"reflectionProbeUsage":30},"Luna.Unity.DTO.UnityEngine.Components.CircleCollider2D":{"radius":0,"enabled":1,"isTrigger":2,"usedByEffector":3,"density":4,"offset":5,"material":7},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.SortingGroup":{"sortingLayerIndex":0,"sortingOrder":1,"sortingLayerName":2,"enabled":3},"Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D":{"bodyType":0,"material":1,"simulated":3,"useAutoMass":4,"mass":5,"drag":6,"angularDrag":7,"gravityScale":8,"collisionDetectionMode":9,"sleepMode":10,"constraints":11},"Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D":{"usedByComposite":0,"autoTiling":1,"size":2,"edgeRadius":4,"enabled":5,"isTrigger":6,"usedByEffector":7,"density":8,"offset":9,"material":11},"Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D":{"useLimits":0,"limits":1,"useMotor":2,"motor":3,"anchor":4,"connectedAnchor":6,"autoConfigureConnectedAnchor":8,"connectedBody":9,"breakForce":11,"breakTorque":12,"enableCollision":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.TargetJoint2D":{"autoConfigureTarget":0,"target":1,"anchor":3,"maxForce":5,"dampingRatio":6,"frequency":7,"connectedBody":8,"breakForce":10,"breakTorque":11,"enableCollision":12,"enabled":13},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"46":[47],"48":[47],"49":[47],"50":[47],"51":[47],"52":[47],"53":[54],"55":[18],"56":[57],"58":[57],"59":[57],"60":[57],"61":[57],"62":[57],"63":[12],"64":[12],"65":[12],"66":[12],"67":[12],"68":[12],"11":[12],"69":[12],"70":[12],"39":[12],"71":[12],"72":[12],"73":[12],"74":[18],"75":[76],"77":[78],"79":[78],"24":[23],"80":[2],"81":[18],"82":[83],"84":[23],"85":[27,23],"86":[76],"87":[27,23],"88":[23],"89":[23],"90":[76,23],"91":[23,27],"92":[93],"94":[93],"95":[93],"96":[23],"97":[23],"26":[24],"32":[27,23],"30":[23],"25":[24],"98":[23],"99":[23],"100":[23],"101":[23],"102":[23],"103":[23],"104":[23],"105":[23],"106":[23],"28":[27,23],"107":[23],"108":[23],"109":[23],"110":[23],"33":[27,23],"111":[23],"112":[21],"113":[21],"22":[21],"114":[21],"115":[18],"116":[18]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Transform","UnityEngine.SpriteRenderer","UnityEngine.Sprite","UnityEngine.Material","UnityEngine.CircleCollider2D","UnityEngine.MonoBehaviour","BulletController","UnityEngine.AudioClip","UnityEngine.Rendering.SortingGroup","MonsterController","UnityEngine.HingeJoint2D","UnityEngine.Rigidbody2D","BalanceController","MonsterMovement","MonsterAttack","UnityEngine.BoxCollider2D","CoatSway","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.RawImage","UnityEngine.Texture2D","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.Button","UnityEngine.UI.Image","UnityEngine.UI.Text","UnityEngine.Font","DG.Tweening.DOTweenAnimation","DropCooldown","PlayerController","UnityEngine.GameObject","UnityEngine.TargetJoint2D","GameController","LayoutController","LunaController","AudioController","UnityEngine.AudioSource","DG.Tweening.Core.DOTweenSettings","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.Mask","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.ScrollRect","UnityEngine.UI.Scrollbar","UnityEngine.UI.Slider","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.78f1";

Deserializers.productName = "SSP_Luna-SSP_V03";

Deserializers.lunaInitializationTime = "12/29/2026 04:33:42";

Deserializers.lunaDaysRunning = "0.0";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "SSP_V03_YenTTH_TamNTM";

Deserializers.lunaAppID = "40364";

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

Deserializers.buildID = "b5e9d5f4-9c7a-4924-9bfa-b773a0ab4f90";

Deserializers.runtimeInitializeOnLoadInfos = [[["Unity","PerformanceTesting","PerformanceTest","ResetStaticsOnLoad"],["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","Timeline","AnimatorBindingCache","ResetStaticsOnLoad"],["UnityEngine","Timeline","TrackAsset","ResetStaticsOnLoad"],["UnityEngine","Timeline","AnimationPreviewUtilities","ResetStaticsOnLoad"],["Unity","PerformanceTesting","Data","RunSettings","ResetStaticsOnLoad"],["Unity","PerformanceTesting","PlayerCallbacks","ResetStaticsOnLoad"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

