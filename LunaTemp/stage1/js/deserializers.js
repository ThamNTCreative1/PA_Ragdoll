var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i508 = root || request.c( 'UnityEngine.JointSpring' )
  var i509 = data
  i508.spring = i509[0]
  i508.damper = i509[1]
  i508.targetPosition = i509[2]
  return i508
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i510 = root || request.c( 'UnityEngine.JointMotor' )
  var i511 = data
  i510.m_TargetVelocity = i511[0]
  i510.m_Force = i511[1]
  i510.m_FreeSpin = i511[2]
  return i510
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i512 = root || request.c( 'UnityEngine.JointLimits' )
  var i513 = data
  i512.m_Min = i513[0]
  i512.m_Max = i513[1]
  i512.m_Bounciness = i513[2]
  i512.m_BounceMinVelocity = i513[3]
  i512.m_ContactDistance = i513[4]
  i512.minBounce = i513[5]
  i512.maxBounce = i513[6]
  return i512
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i514 = root || request.c( 'UnityEngine.JointDrive' )
  var i515 = data
  i514.m_PositionSpring = i515[0]
  i514.m_PositionDamper = i515[1]
  i514.m_MaximumForce = i515[2]
  i514.m_UseAcceleration = i515[3]
  return i514
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i516 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i517 = data
  i516.m_Spring = i517[0]
  i516.m_Damper = i517[1]
  return i516
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i518 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i519 = data
  i518.m_Limit = i519[0]
  i518.m_Bounciness = i519[1]
  i518.m_ContactDistance = i519[2]
  return i518
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i520 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i521 = data
  i520.m_ExtremumSlip = i521[0]
  i520.m_ExtremumValue = i521[1]
  i520.m_AsymptoteSlip = i521[2]
  i520.m_AsymptoteValue = i521[3]
  i520.m_Stiffness = i521[4]
  return i520
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i522 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i523 = data
  i522.m_LowerAngle = i523[0]
  i522.m_UpperAngle = i523[1]
  return i522
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i524 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i525 = data
  i524.m_MotorSpeed = i525[0]
  i524.m_MaximumMotorTorque = i525[1]
  return i524
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i526 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i527 = data
  i526.m_DampingRatio = i527[0]
  i526.m_Frequency = i527[1]
  i526.m_Angle = i527[2]
  return i526
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i528 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i529 = data
  i528.m_LowerTranslation = i529[0]
  i528.m_UpperTranslation = i529[1]
  return i528
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i530 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i531 = data
  i530.name = i531[0]
  i530.width = i531[1]
  i530.height = i531[2]
  i530.mipmapCount = i531[3]
  i530.anisoLevel = i531[4]
  i530.filterMode = i531[5]
  i530.hdr = !!i531[6]
  i530.format = i531[7]
  i530.wrapMode = i531[8]
  i530.alphaIsTransparency = !!i531[9]
  i530.alphaSource = i531[10]
  i530.graphicsFormat = i531[11]
  i530.sRGBTexture = !!i531[12]
  i530.desiredColorSpace = i531[13]
  i530.wrapU = i531[14]
  i530.wrapV = i531[15]
  return i530
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i532 = root || new pc.UnityMaterial()
  var i533 = data
  i532.name = i533[0]
  request.r(i533[1], i533[2], 0, i532, 'shader')
  i532.renderQueue = i533[3]
  i532.enableInstancing = !!i533[4]
  var i535 = i533[5]
  var i534 = []
  for(var i = 0; i < i535.length; i += 1) {
    i534.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i535[i + 0]) );
  }
  i532.floatParameters = i534
  var i537 = i533[6]
  var i536 = []
  for(var i = 0; i < i537.length; i += 1) {
    i536.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i537[i + 0]) );
  }
  i532.colorParameters = i536
  var i539 = i533[7]
  var i538 = []
  for(var i = 0; i < i539.length; i += 1) {
    i538.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i539[i + 0]) );
  }
  i532.vectorParameters = i538
  var i541 = i533[8]
  var i540 = []
  for(var i = 0; i < i541.length; i += 1) {
    i540.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i541[i + 0]) );
  }
  i532.textureParameters = i540
  var i543 = i533[9]
  var i542 = []
  for(var i = 0; i < i543.length; i += 1) {
    i542.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i543[i + 0]) );
  }
  i532.materialFlags = i542
  return i532
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i546 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i547 = data
  i546.name = i547[0]
  i546.value = i547[1]
  return i546
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i550 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i551 = data
  i550.name = i551[0]
  i550.value = new pc.Color(i551[1], i551[2], i551[3], i551[4])
  return i550
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i554 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i555 = data
  i554.name = i555[0]
  i554.value = new pc.Vec4( i555[1], i555[2], i555[3], i555[4] )
  return i554
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i558 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i559 = data
  i558.name = i559[0]
  request.r(i559[1], i559[2], 0, i558, 'value')
  return i558
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i562 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i563 = data
  i562.name = i563[0]
  i562.enabled = !!i563[1]
  return i562
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i564 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i565 = data
  i564.name = i565[0]
  i564.index = i565[1]
  i564.startup = !!i565[2]
  return i564
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i566 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i567 = data
  i566.aspect = i567[0]
  i566.orthographic = !!i567[1]
  i566.orthographicSize = i567[2]
  i566.backgroundColor = new pc.Color(i567[3], i567[4], i567[5], i567[6])
  i566.nearClipPlane = i567[7]
  i566.farClipPlane = i567[8]
  i566.fieldOfView = i567[9]
  i566.depth = i567[10]
  i566.clearFlags = i567[11]
  i566.cullingMask = i567[12]
  i566.rect = i567[13]
  request.r(i567[14], i567[15], 0, i566, 'targetTexture')
  i566.usePhysicalProperties = !!i567[16]
  i566.focalLength = i567[17]
  i566.sensorSize = new pc.Vec2( i567[18], i567[19] )
  i566.lensShift = new pc.Vec2( i567[20], i567[21] )
  i566.gateFit = i567[22]
  i566.commandBufferCount = i567[23]
  i566.cameraType = i567[24]
  i566.enabled = !!i567[25]
  return i566
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i568 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i569 = data
  i568.name = i569[0]
  i568.tagId = i569[1]
  i568.enabled = !!i569[2]
  i568.isStatic = !!i569[3]
  i568.layer = i569[4]
  return i568
}

Deserializers["GameController"] = function (request, data, root) {
  var i570 = root || request.c( 'GameController' )
  var i571 = data
  request.r(i571[0], i571[1], 0, i570, 'hero')
  var i573 = i571[2]
  var i572 = []
  for(var i = 0; i < i573.length; i += 2) {
  request.r(i573[i + 0], i573[i + 1], 2, i572, '')
  }
  i570.rivals = i572
  var i575 = i571[3]
  var i574 = []
  for(var i = 0; i < i575.length; i += 1) {
    i574.push( request.d('GameController+FighterSkin', i575[i + 0]) );
  }
  i570.skins = i574
  var i577 = i571[4]
  var i576 = []
  for(var i = 0; i < i577.length; i += 2) {
  request.r(i577[i + 0], i577[i + 1], 2, i576, '')
  }
  i570.roundLabels = i576
  var i579 = i571[5]
  var i578 = []
  for(var i = 0; i < i579.length; i += 2) {
  request.r(i579[i + 0], i579[i + 1], 2, i578, '')
  }
  i570.moveLabels = i578
  request.r(i571[6], i571[7], 0, i570, 'cleared')
  request.r(i571[8], i571[9], 0, i570, 'knockedDown')
  request.r(i571[10], i571[11], 0, i570, 'hand')
  request.r(i571[12], i571[13], 0, i570, 'impact')
  request.r(i571[14], i571[15], 0, i570, 'deathSfx')
  request.r(i571[16], i571[17], 0, i570, 'handHit')
  request.r(i571[18], i571[19], 0, i570, 'heavyHit')
  request.r(i571[20], i571[21], 0, i570, 'hurt')
  request.r(i571[22], i571[23], 0, i570, 'dodge')
  request.r(i571[24], i571[25], 0, i570, 'luna')
  request.r(i571[26], i571[27], 0, i570, 'world')
  request.r(i571[28], i571[29], 0, i570, 'shade')
  request.r(i571[30], i571[31], 0, i570, 'trail')
  var i581 = i571[32]
  var i580 = []
  for(var i = 0; i < i581.length; i += 2) {
  request.r(i581[i + 0], i581[i + 1], 2, i580, '')
  }
  i570.trailSegments = i580
  i570.kickSpeed = i571[33]
  i570.jumpSpeed = i571[34]
  i570.punchSpeed = i571[35]
  i570.opponentApproachSpeed = i571[36]
  request.r(i571[37], i571[38], 0, i570, 'platform')
  request.r(i571[39], i571[40], 0, i570, 'pits')
  request.r(i571[41], i571[42], 0, i570, 'liquids')
  request.r(i571[43], i571[44], 0, i570, 'pitCollisions')
  request.r(i571[45], i571[46], 0, i570, 'floor')
  var i583 = i571[47]
  var i582 = []
  for(var i = 0; i < i583.length; i += 2) {
  request.r(i583[i + 0], i583[i + 1], 2, i582, '')
  }
  i570.sparks = i582
  request.r(i571[48], i571[49], 0, i570, 'hitVfx')
  i570.finalInputSeconds = i571[50]
  i570.freeHitsRequired = i571[51]
  return i570
}

Deserializers["GameController+FighterSkin"] = function (request, data, root) {
  var i588 = root || request.c( 'GameController+FighterSkin' )
  var i589 = data
  var i591 = i589[0]
  var i590 = []
  for(var i = 0; i < i591.length; i += 2) {
  request.r(i591[i + 0], i591[i + 1], 2, i590, '')
  }
  i588.parts = i590
  return i588
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i598 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i599 = data
  request.r(i599[0], i599[1], 0, i598, 'clip')
  request.r(i599[2], i599[3], 0, i598, 'outputAudioMixerGroup')
  i598.playOnAwake = !!i599[4]
  i598.loop = !!i599[5]
  i598.time = i599[6]
  i598.volume = i599[7]
  i598.pitch = i599[8]
  i598.enabled = !!i599[9]
  return i598
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i600 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i601 = data
  request.r(i601[0], i601[1], 0, i600, 'm_FirstSelected')
  i600.m_sendNavigationEvents = !!i601[2]
  i600.m_DragThreshold = i601[3]
  return i600
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i602 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i603 = data
  i602.m_HorizontalAxis = i603[0]
  i602.m_VerticalAxis = i603[1]
  i602.m_SubmitButton = i603[2]
  i602.m_CancelButton = i603[3]
  i602.m_InputActionsPerSecond = i603[4]
  i602.m_RepeatDelay = i603[5]
  i602.m_ForceModuleActive = !!i603[6]
  i602.m_SendPointerHoverToParent = !!i603[7]
  return i602
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i604 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i605 = data
  i604.pivot = new pc.Vec2( i605[0], i605[1] )
  i604.anchorMin = new pc.Vec2( i605[2], i605[3] )
  i604.anchorMax = new pc.Vec2( i605[4], i605[5] )
  i604.sizeDelta = new pc.Vec2( i605[6], i605[7] )
  i604.anchoredPosition3D = new pc.Vec3( i605[8], i605[9], i605[10] )
  i604.rotation = new pc.Quat(i605[11], i605[12], i605[13], i605[14])
  i604.scale = new pc.Vec3( i605[15], i605[16], i605[17] )
  return i604
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i606 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i607 = data
  i606.planeDistance = i607[0]
  i606.referencePixelsPerUnit = i607[1]
  i606.isFallbackOverlay = !!i607[2]
  i606.renderMode = i607[3]
  i606.renderOrder = i607[4]
  i606.sortingLayerName = i607[5]
  i606.sortingOrder = i607[6]
  i606.scaleFactor = i607[7]
  request.r(i607[8], i607[9], 0, i606, 'worldCamera')
  i606.overrideSorting = !!i607[10]
  i606.pixelPerfect = !!i607[11]
  i606.targetDisplay = i607[12]
  i606.overridePixelPerfect = !!i607[13]
  i606.enabled = !!i607[14]
  return i606
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i608 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i609 = data
  i608.m_UiScaleMode = i609[0]
  i608.m_ReferencePixelsPerUnit = i609[1]
  i608.m_ScaleFactor = i609[2]
  i608.m_ReferenceResolution = new pc.Vec2( i609[3], i609[4] )
  i608.m_ScreenMatchMode = i609[5]
  i608.m_MatchWidthOrHeight = i609[6]
  i608.m_PhysicalUnit = i609[7]
  i608.m_FallbackScreenDPI = i609[8]
  i608.m_DefaultSpriteDPI = i609[9]
  i608.m_DynamicPixelsPerUnit = i609[10]
  i608.m_PresetInfoIsWorld = !!i609[11]
  return i608
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i610 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i611 = data
  i610.m_IgnoreReversedGraphics = !!i611[0]
  i610.m_BlockingObjects = i611[1]
  i610.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i611[2] )
  return i610
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i612 = root || request.c( 'LayoutController' )
  var i613 = data
  request.r(i613[0], i613[1], 0, i612, 'canvasRect')
  request.r(i613[2], i613[3], 0, i612, 'content')
  request.r(i613[4], i613[5], 0, i612, 'arena')
  request.r(i613[6], i613[7], 0, i612, 'background')
  return i612
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i614 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i615 = data
  i614.cullTransparentMesh = !!i615[0]
  return i614
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i616 = root || request.c( 'UnityEngine.UI.Image' )
  var i617 = data
  request.r(i617[0], i617[1], 0, i616, 'm_Sprite')
  i616.m_Type = i617[2]
  i616.m_PreserveAspect = !!i617[3]
  i616.m_FillCenter = !!i617[4]
  i616.m_FillMethod = i617[5]
  i616.m_FillAmount = i617[6]
  i616.m_FillClockwise = !!i617[7]
  i616.m_FillOrigin = i617[8]
  i616.m_UseSpriteMesh = !!i617[9]
  i616.m_PixelsPerUnitMultiplier = i617[10]
  request.r(i617[11], i617[12], 0, i616, 'm_Material')
  i616.m_Maskable = !!i617[13]
  i616.m_Color = new pc.Color(i617[14], i617[15], i617[16], i617[17])
  i616.m_RaycastTarget = !!i617[18]
  i616.m_RaycastPadding = new pc.Vec4( i617[19], i617[20], i617[21], i617[22] )
  return i616
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i618 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i619 = data
  request.r(i619[0], i619[1], 0, i618, 'm_Texture')
  i618.m_UVRect = UnityEngine.Rect.MinMaxRect(i619[2], i619[3], i619[4], i619[5])
  request.r(i619[6], i619[7], 0, i618, 'm_Material')
  i618.m_Maskable = !!i619[8]
  i618.m_Color = new pc.Color(i619[9], i619[10], i619[11], i619[12])
  i618.m_RaycastTarget = !!i619[13]
  i618.m_RaycastPadding = new pc.Vec4( i619[14], i619[15], i619[16], i619[17] )
  return i618
}

Deserializers["DuelPools"] = function (request, data, root) {
  var i620 = root || request.c( 'DuelPools' )
  var i621 = data
  request.r(i621[0], i621[1], 0, i620, 'acid')
  request.r(i621[2], i621[3], 0, i620, 'lava')
  var i623 = i621[4]
  var i622 = []
  for(var i = 0; i < i623.length; i += 2) {
  request.r(i623[i + 0], i623[i + 1], 2, i622, '')
  }
  i620.acidFrames = i622
  var i625 = i621[5]
  var i624 = []
  for(var i = 0; i < i625.length; i += 2) {
  request.r(i625[i + 0], i625[i + 1], 2, i624, '')
  }
  i620.lavaFrames = i624
  var i627 = i621[6]
  var i626 = []
  for(var i = 0; i < i627.length; i += 2) {
  request.r(i627[i + 0], i627[i + 1], 2, i626, '')
  }
  i620.acidTiles = i626
  var i629 = i621[7]
  var i628 = []
  for(var i = 0; i < i629.length; i += 2) {
  request.r(i629[i + 0], i629[i + 1], 2, i628, '')
  }
  i620.lavaTiles = i628
  var i631 = i621[8]
  var i630 = []
  for(var i = 0; i < i631.length; i += 2) {
  request.r(i631[i + 0], i631[i + 1], 2, i630, '')
  }
  i620.spray = i630
  var i633 = i621[9]
  var i632 = []
  for(var i = 0; i < i633.length; i += 2) {
  request.r(i633[i + 0], i633[i + 1], 2, i632, '')
  }
  i620.acidDepth = i632
  var i635 = i621[10]
  var i634 = []
  for(var i = 0; i < i635.length; i += 2) {
  request.r(i635[i + 0], i635[i + 1], 2, i634, '')
  }
  i620.lavaDepth = i634
  request.r(i621[11], i621[12], 0, i620, 'sound')
  request.r(i621[13], i621[14], 0, i620, 'fizz')
  request.r(i621[15], i621[16], 0, i620, 'burn')
  request.r(i621[17], i621[18], 0, i620, 'splash')
  request.r(i621[19], i621[20], 0, i620, 'bodyBreak')
  var i637 = i621[21]
  var i636 = []
  for(var i = 0; i < i637.length; i += 2) {
  request.r(i637[i + 0], i637[i + 1], 2, i636, '')
  }
  i620.chunks = i636
  i620.reactionDelay = i621[22]
  return i620
}

Deserializers["DuelFighter"] = function (request, data, root) {
  var i642 = root || request.c( 'DuelFighter' )
  var i643 = data
  var i645 = i643[0]
  var i644 = []
  for(var i = 0; i < i645.length; i += 2) {
  request.r(i645[i + 0], i645[i + 1], 2, i644, '')
  }
  i642.parts = i644
  var i647 = i643[1]
  var i646 = []
  for(var i = 0; i < i647.length; i += 2) {
  request.r(i647[i + 0], i647[i + 1], 2, i646, '')
  }
  i642.artwork = i646
  var i649 = i643[2]
  var i648 = []
  for(var i = 0; i < i649.length; i += 2) {
  request.r(i649[i + 0], i649[i + 1], 2, i648, '')
  }
  i642.afterimages = i648
  i642.trailInterval = i643[3]
  i642.trailMinSpeed = i643[4]
  i642.facing = i643[5]
  i642.pullStrength = i643[6]
  var i651 = i643[7]
  var i650 = []
  for(var i = 0; i < i651.length; i += 2) {
  request.r(i651[i + 0], i651[i + 1], 2, i650, '')
  }
  i642.joints = i650
  var i653 = i643[8]
  var i652 = []
  for(var i = 0; i < i653.length; i += 2) {
  request.r(i653[i + 0], i653[i + 1], 2, i652, '')
  }
  i642.shapes = i652
  return i642
}

Deserializers["DuelHitVfx"] = function (request, data, root) {
  var i660 = root || request.c( 'DuelHitVfx' )
  var i661 = data
  var i663 = i661[0]
  var i662 = []
  for(var i = 0; i < i663.length; i += 2) {
  request.r(i663[i + 0], i663[i + 1], 2, i662, '')
  }
  i660.drops = i662
  var i665 = i661[1]
  var i664 = []
  for(var i = 0; i < i665.length; i += 2) {
  request.r(i665[i + 0], i665[i + 1], 2, i664, '')
  }
  i660.fragments = i664
  return i660
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i666 = root || request.c( 'UnityEngine.UI.Text' )
  var i667 = data
  i666.m_FontData = request.d('UnityEngine.UI.FontData', i667[0], i666.m_FontData)
  i666.m_Text = i667[1]
  request.r(i667[2], i667[3], 0, i666, 'm_Material')
  i666.m_Maskable = !!i667[4]
  i666.m_Color = new pc.Color(i667[5], i667[6], i667[7], i667[8])
  i666.m_RaycastTarget = !!i667[9]
  i666.m_RaycastPadding = new pc.Vec4( i667[10], i667[11], i667[12], i667[13] )
  return i666
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i668 = root || request.c( 'UnityEngine.UI.FontData' )
  var i669 = data
  request.r(i669[0], i669[1], 0, i668, 'm_Font')
  i668.m_FontSize = i669[2]
  i668.m_FontStyle = i669[3]
  i668.m_BestFit = !!i669[4]
  i668.m_MinSize = i669[5]
  i668.m_MaxSize = i669[6]
  i668.m_Alignment = i669[7]
  i668.m_AlignByGeometry = !!i669[8]
  i668.m_RichText = !!i669[9]
  i668.m_HorizontalOverflow = i669[10]
  i668.m_VerticalOverflow = i669[11]
  i668.m_LineSpacing = i669[12]
  return i668
}

Deserializers["DuelSwipe"] = function (request, data, root) {
  var i670 = root || request.c( 'DuelSwipe' )
  var i671 = data
  request.r(i671[0], i671[1], 0, i670, 'game')
  return i670
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i672 = root || request.c( 'UnityEngine.UI.Button' )
  var i673 = data
  i672.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i673[0], i672.m_OnClick)
  i672.m_Navigation = request.d('UnityEngine.UI.Navigation', i673[1], i672.m_Navigation)
  i672.m_Transition = i673[2]
  i672.m_Colors = request.d('UnityEngine.UI.ColorBlock', i673[3], i672.m_Colors)
  i672.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i673[4], i672.m_SpriteState)
  i672.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i673[5], i672.m_AnimationTriggers)
  i672.m_Interactable = !!i673[6]
  request.r(i673[7], i673[8], 0, i672, 'm_TargetGraphic')
  return i672
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i674 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i675 = data
  i674.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i675[0], i674.m_PersistentCalls)
  return i674
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i676 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i677 = data
  var i679 = i677[0]
  var i678 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i679.length; i += 1) {
    i678.add(request.d('UnityEngine.Events.PersistentCall', i679[i + 0]));
  }
  i676.m_Calls = i678
  return i676
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i682 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i683 = data
  request.r(i683[0], i683[1], 0, i682, 'm_Target')
  i682.m_TargetAssemblyTypeName = i683[2]
  i682.m_MethodName = i683[3]
  i682.m_Mode = i683[4]
  i682.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i683[5], i682.m_Arguments)
  i682.m_CallState = i683[6]
  return i682
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i684 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i685 = data
  i684.m_Mode = i685[0]
  i684.m_WrapAround = !!i685[1]
  request.r(i685[2], i685[3], 0, i684, 'm_SelectOnUp')
  request.r(i685[4], i685[5], 0, i684, 'm_SelectOnDown')
  request.r(i685[6], i685[7], 0, i684, 'm_SelectOnLeft')
  request.r(i685[8], i685[9], 0, i684, 'm_SelectOnRight')
  return i684
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i686 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i687 = data
  i686.m_NormalColor = new pc.Color(i687[0], i687[1], i687[2], i687[3])
  i686.m_HighlightedColor = new pc.Color(i687[4], i687[5], i687[6], i687[7])
  i686.m_PressedColor = new pc.Color(i687[8], i687[9], i687[10], i687[11])
  i686.m_SelectedColor = new pc.Color(i687[12], i687[13], i687[14], i687[15])
  i686.m_DisabledColor = new pc.Color(i687[16], i687[17], i687[18], i687[19])
  i686.m_ColorMultiplier = i687[20]
  i686.m_FadeDuration = i687[21]
  return i686
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i688 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i689 = data
  request.r(i689[0], i689[1], 0, i688, 'm_HighlightedSprite')
  request.r(i689[2], i689[3], 0, i688, 'm_PressedSprite')
  request.r(i689[4], i689[5], 0, i688, 'm_SelectedSprite')
  request.r(i689[6], i689[7], 0, i688, 'm_DisabledSprite')
  return i688
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i690 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i691 = data
  i690.m_NormalTrigger = i691[0]
  i690.m_HighlightedTrigger = i691[1]
  i690.m_PressedTrigger = i691[2]
  i690.m_SelectedTrigger = i691[3]
  i690.m_DisabledTrigger = i691[4]
  return i690
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i692 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i693 = data
  i692.m_hasFontAssetChanged = !!i693[0]
  request.r(i693[1], i693[2], 0, i692, 'm_baseMaterial')
  i692.m_maskOffset = new pc.Vec4( i693[3], i693[4], i693[5], i693[6] )
  i692.m_text = i693[7]
  i692.m_isRightToLeft = !!i693[8]
  request.r(i693[9], i693[10], 0, i692, 'm_fontAsset')
  request.r(i693[11], i693[12], 0, i692, 'm_sharedMaterial')
  var i695 = i693[13]
  var i694 = []
  for(var i = 0; i < i695.length; i += 2) {
  request.r(i695[i + 0], i695[i + 1], 2, i694, '')
  }
  i692.m_fontSharedMaterials = i694
  request.r(i693[14], i693[15], 0, i692, 'm_fontMaterial')
  var i697 = i693[16]
  var i696 = []
  for(var i = 0; i < i697.length; i += 2) {
  request.r(i697[i + 0], i697[i + 1], 2, i696, '')
  }
  i692.m_fontMaterials = i696
  i692.m_fontColor32 = UnityEngine.Color32.ConstructColor(i693[17], i693[18], i693[19], i693[20])
  i692.m_fontColor = new pc.Color(i693[21], i693[22], i693[23], i693[24])
  i692.m_enableVertexGradient = !!i693[25]
  i692.m_colorMode = i693[26]
  i692.m_fontColorGradient = request.d('TMPro.VertexGradient', i693[27], i692.m_fontColorGradient)
  request.r(i693[28], i693[29], 0, i692, 'm_fontColorGradientPreset')
  request.r(i693[30], i693[31], 0, i692, 'm_spriteAsset')
  i692.m_tintAllSprites = !!i693[32]
  request.r(i693[33], i693[34], 0, i692, 'm_StyleSheet')
  i692.m_TextStyleHashCode = i693[35]
  i692.m_overrideHtmlColors = !!i693[36]
  i692.m_faceColor = UnityEngine.Color32.ConstructColor(i693[37], i693[38], i693[39], i693[40])
  i692.m_fontSize = i693[41]
  i692.m_fontSizeBase = i693[42]
  i692.m_fontWeight = i693[43]
  i692.m_enableAutoSizing = !!i693[44]
  i692.m_fontSizeMin = i693[45]
  i692.m_fontSizeMax = i693[46]
  i692.m_fontStyle = i693[47]
  i692.m_HorizontalAlignment = i693[48]
  i692.m_VerticalAlignment = i693[49]
  i692.m_textAlignment = i693[50]
  i692.m_characterSpacing = i693[51]
  i692.m_characterHorizontalScale = i693[52]
  i692.m_wordSpacing = i693[53]
  i692.m_lineSpacing = i693[54]
  i692.m_lineSpacingMax = i693[55]
  i692.m_paragraphSpacing = i693[56]
  i692.m_charWidthMaxAdj = i693[57]
  i692.m_TextWrappingMode = i693[58]
  i692.m_wordWrappingRatios = i693[59]
  i692.m_overflowMode = i693[60]
  request.r(i693[61], i693[62], 0, i692, 'm_linkedTextComponent')
  request.r(i693[63], i693[64], 0, i692, 'parentLinkedComponent')
  i692.m_enableKerning = !!i693[65]
  var i699 = i693[66]
  var i698 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i699.length; i += 1) {
    i698.add(i699[i + 0]);
  }
  i692.m_ActiveFontFeatures = i698
  i692.m_enableExtraPadding = !!i693[67]
  i692.checkPaddingRequired = !!i693[68]
  i692.m_isRichText = !!i693[69]
  i692.m_parseCtrlCharacters = !!i693[70]
  i692.m_isOrthographic = !!i693[71]
  i692.m_isCullingEnabled = !!i693[72]
  i692.m_horizontalMapping = i693[73]
  i692.m_verticalMapping = i693[74]
  i692.m_uvLineOffset = i693[75]
  i692.m_geometrySortingOrder = i693[76]
  i692.m_IsTextObjectScaleStatic = !!i693[77]
  i692.m_VertexBufferAutoSizeReduction = !!i693[78]
  i692.m_useMaxVisibleDescender = !!i693[79]
  i692.m_pageToDisplay = i693[80]
  i692.m_margin = new pc.Vec4( i693[81], i693[82], i693[83], i693[84] )
  i692.m_isUsingLegacyAnimationComponent = !!i693[85]
  i692.m_isVolumetricText = !!i693[86]
  request.r(i693[87], i693[88], 0, i692, 'm_Material')
  i692.m_EmojiFallbackSupport = !!i693[89]
  i692.m_Maskable = !!i693[90]
  i692.m_Color = new pc.Color(i693[91], i693[92], i693[93], i693[94])
  i692.m_RaycastTarget = !!i693[95]
  i692.m_RaycastPadding = new pc.Vec4( i693[96], i693[97], i693[98], i693[99] )
  return i692
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i702 = root || request.c( 'TMPro.VertexGradient' )
  var i703 = data
  i702.topLeft = new pc.Color(i703[0], i703[1], i703[2], i703[3])
  i702.topRight = new pc.Color(i703[4], i703[5], i703[6], i703[7])
  i702.bottomLeft = new pc.Color(i703[8], i703[9], i703[10], i703[11])
  i702.bottomRight = new pc.Color(i703[12], i703[13], i703[14], i703[15])
  return i702
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D"] = function (request, data, root) {
  var i706 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D' )
  var i707 = data
  i706.usedByComposite = !!i707[0]
  i706.autoTiling = !!i707[1]
  i706.size = new pc.Vec2( i707[2], i707[3] )
  i706.edgeRadius = i707[4]
  i706.enabled = !!i707[5]
  i706.isTrigger = !!i707[6]
  i706.usedByEffector = !!i707[7]
  i706.density = i707[8]
  i706.offset = new pc.Vec2( i707[9], i707[10] )
  request.r(i707[11], i707[12], 0, i706, 'material')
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

Deserializers["Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D"] = function (request, data, root) {
  var i710 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D' )
  var i711 = data
  i710.useLimits = !!i711[0]
  i710.limits = request.d('UnityEngine.JointAngleLimits2D', i711[1], i710.limits)
  i710.useMotor = !!i711[2]
  i710.motor = request.d('UnityEngine.JointMotor2D', i711[3], i710.motor)
  i710.anchor = new pc.Vec2( i711[4], i711[5] )
  i710.connectedAnchor = new pc.Vec2( i711[6], i711[7] )
  i710.autoConfigureConnectedAnchor = !!i711[8]
  request.r(i711[9], i711[10], 0, i710, 'connectedBody')
  i710.breakForce = i711[11]
  i710.breakTorque = i711[12]
  i710.enableCollision = !!i711[13]
  i710.enabled = !!i711[14]
  return i710
}

Deserializers["LunaController"] = function (request, data, root) {
  var i712 = root || request.c( 'LunaController' )
  var i713 = data
  i712.player1 = i713[0]
  i712.player2 = i713[1]
  i712.player3 = i713[2]
  i712.opponent1 = i713[3]
  i712.opponent2 = i713[4]
  i712.opponent3 = i713[5]
  i712.delayAttack1 = i713[6]
  i712.delayAttack2 = i713[7]
  i712.delayAttack3 = i713[8]
  i712.UseTime = !!i713[9]
  i712.TimePlay = i713[10]
  i712.LimitClick = !!i713[11]
  i712.MaxClick = i713[12]
  i712.AppName = i713[13]
  request.r(i713[14], i713[15], 0, i712, 'AppImage')
  request.r(i713[16], i713[17], 0, i712, 'BG')
  request.r(i713[18], i713[19], 0, i712, 'BGM')
  request.r(i713[20], i713[21], 0, i712, 'background')
  request.r(i713[22], i713[23], 0, i712, 'valleyBackdrop')
  request.r(i713[24], i713[25], 0, i712, 'panorama')
  request.r(i713[26], i713[27], 0, i712, 'musicSource')
  request.r(i713[28], i713[29], 0, i712, 'appNameLabel')
  request.r(i713[30], i713[31], 0, i712, 'appIcon')
  request.r(i713[32], i713[33], 0, i712, 'endCard')
  request.r(i713[34], i713[35], 0, i712, 'endUI')
  request.r(i713[36], i713[37], 0, i712, 'installSign')
  var i715 = i713[38]
  var i714 = []
  for(var i = 0; i < i715.length; i += 2) {
  request.r(i715[i + 0], i715[i + 1], 2, i714, '')
  }
  i712.ctaButtons = i714
  return i712
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i718 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i719 = data
  i718.ambientIntensity = i719[0]
  i718.reflectionIntensity = i719[1]
  i718.ambientMode = i719[2]
  i718.ambientLight = new pc.Color(i719[3], i719[4], i719[5], i719[6])
  i718.ambientSkyColor = new pc.Color(i719[7], i719[8], i719[9], i719[10])
  i718.ambientGroundColor = new pc.Color(i719[11], i719[12], i719[13], i719[14])
  i718.ambientEquatorColor = new pc.Color(i719[15], i719[16], i719[17], i719[18])
  i718.fogColor = new pc.Color(i719[19], i719[20], i719[21], i719[22])
  i718.fogEndDistance = i719[23]
  i718.fogStartDistance = i719[24]
  i718.fogDensity = i719[25]
  i718.fog = !!i719[26]
  request.r(i719[27], i719[28], 0, i718, 'skybox')
  i718.fogMode = i719[29]
  var i721 = i719[30]
  var i720 = []
  for(var i = 0; i < i721.length; i += 1) {
    i720.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i721[i + 0]) );
  }
  i718.lightmaps = i720
  i718.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i719[31], i718.lightProbes)
  i718.lightmapsMode = i719[32]
  i718.mixedBakeMode = i719[33]
  i718.environmentLightingMode = i719[34]
  i718.ambientProbe = new pc.SphericalHarmonicsL2(i719[35])
  request.r(i719[36], i719[37], 0, i718, 'customReflection')
  request.r(i719[38], i719[39], 0, i718, 'defaultReflection')
  i718.defaultReflectionMode = i719[40]
  i718.defaultReflectionResolution = i719[41]
  i718.sunLightObjectId = i719[42]
  i718.pixelLightCount = i719[43]
  i718.defaultReflectionHDR = !!i719[44]
  i718.hasLightDataAsset = !!i719[45]
  i718.hasManualGenerate = !!i719[46]
  return i718
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i724 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i725 = data
  request.r(i725[0], i725[1], 0, i724, 'lightmapColor')
  request.r(i725[2], i725[3], 0, i724, 'lightmapDirection')
  request.r(i725[4], i725[5], 0, i724, 'shadowMask')
  return i724
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i726 = root || new UnityEngine.LightProbes()
  var i727 = data
  return i726
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.PhysicsMaterial2D"] = function (request, data, root) {
  var i734 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.PhysicsMaterial2D' )
  var i735 = data
  i734.name = i735[0]
  i734.bounciness = i735[1]
  i734.friction = i735[2]
  return i734
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i736 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i737 = data
  var i739 = i737[0]
  var i738 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i739.length; i += 1) {
    i738.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i739[i + 0]));
  }
  i736.ShaderCompilationErrors = i738
  i736.name = i737[1]
  i736.guid = i737[2]
  var i741 = i737[3]
  var i740 = []
  for(var i = 0; i < i741.length; i += 1) {
    i740.push( i741[i + 0] );
  }
  i736.shaderDefinedKeywords = i740
  var i743 = i737[4]
  var i742 = []
  for(var i = 0; i < i743.length; i += 1) {
    i742.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i743[i + 0]) );
  }
  i736.passes = i742
  var i745 = i737[5]
  var i744 = []
  for(var i = 0; i < i745.length; i += 1) {
    i744.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i745[i + 0]) );
  }
  i736.usePasses = i744
  var i747 = i737[6]
  var i746 = []
  for(var i = 0; i < i747.length; i += 1) {
    i746.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i747[i + 0]) );
  }
  i736.defaultParameterValues = i746
  request.r(i737[7], i737[8], 0, i736, 'unityFallbackShader')
  i736.readDepth = !!i737[9]
  i736.hasDepthOnlyPass = !!i737[10]
  i736.isCreatedByShaderGraph = !!i737[11]
  i736.disableBatching = !!i737[12]
  i736.compiled = !!i737[13]
  return i736
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i750 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i751 = data
  i750.shaderName = i751[0]
  i750.errorMessage = i751[1]
  return i750
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i756 = root || new pc.UnityShaderPass()
  var i757 = data
  i756.id = i757[0]
  i756.subShaderIndex = i757[1]
  i756.name = i757[2]
  i756.passType = i757[3]
  i756.grabPassTextureName = i757[4]
  i756.usePass = !!i757[5]
  i756.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i757[6], i756.zTest)
  i756.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i757[7], i756.zWrite)
  i756.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i757[8], i756.culling)
  i756.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i757[9], i756.blending)
  i756.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i757[10], i756.alphaBlending)
  i756.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i757[11], i756.colorWriteMask)
  i756.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i757[12], i756.offsetUnits)
  i756.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i757[13], i756.offsetFactor)
  i756.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i757[14], i756.stencilRef)
  i756.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i757[15], i756.stencilReadMask)
  i756.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i757[16], i756.stencilWriteMask)
  i756.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i757[17], i756.stencilOp)
  i756.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i757[18], i756.stencilOpFront)
  i756.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i757[19], i756.stencilOpBack)
  var i759 = i757[20]
  var i758 = []
  for(var i = 0; i < i759.length; i += 1) {
    i758.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i759[i + 0]) );
  }
  i756.tags = i758
  var i761 = i757[21]
  var i760 = []
  for(var i = 0; i < i761.length; i += 1) {
    i760.push( i761[i + 0] );
  }
  i756.passDefinedKeywords = i760
  var i763 = i757[22]
  var i762 = []
  for(var i = 0; i < i763.length; i += 1) {
    i762.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i763[i + 0]) );
  }
  i756.passDefinedKeywordGroups = i762
  var i765 = i757[23]
  var i764 = []
  for(var i = 0; i < i765.length; i += 1) {
    i764.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i765[i + 0]) );
  }
  i756.variants = i764
  var i767 = i757[24]
  var i766 = []
  for(var i = 0; i < i767.length; i += 1) {
    i766.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i767[i + 0]) );
  }
  i756.excludedVariants = i766
  i756.hasDepthReader = !!i757[25]
  return i756
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i768 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i769 = data
  i768.val = i769[0]
  i768.name = i769[1]
  return i768
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i770 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i771 = data
  i770.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i771[0], i770.src)
  i770.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i771[1], i770.dst)
  i770.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i771[2], i770.op)
  return i770
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i772 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i773 = data
  i772.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i773[0], i772.pass)
  i772.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i773[1], i772.fail)
  i772.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i773[2], i772.zFail)
  i772.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i773[3], i772.comp)
  return i772
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i776 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i777 = data
  i776.name = i777[0]
  i776.value = i777[1]
  return i776
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i780 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i781 = data
  var i783 = i781[0]
  var i782 = []
  for(var i = 0; i < i783.length; i += 1) {
    i782.push( i783[i + 0] );
  }
  i780.keywords = i782
  i780.hasDiscard = !!i781[1]
  return i780
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i786 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i787 = data
  i786.passId = i787[0]
  i786.subShaderIndex = i787[1]
  var i789 = i787[2]
  var i788 = []
  for(var i = 0; i < i789.length; i += 1) {
    i788.push( i789[i + 0] );
  }
  i786.keywords = i788
  i786.vertexProgram = i787[3]
  i786.fragmentProgram = i787[4]
  i786.exportedForWebGl2 = !!i787[5]
  i786.readDepth = !!i787[6]
  return i786
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i792 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i793 = data
  request.r(i793[0], i793[1], 0, i792, 'shader')
  i792.pass = i793[2]
  return i792
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i796 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i797 = data
  i796.name = i797[0]
  i796.type = i797[1]
  i796.value = new pc.Vec4( i797[2], i797[3], i797[4], i797[5] )
  i796.textureValue = i797[6]
  i796.shaderPropertyFlag = i797[7]
  return i796
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i798 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i799 = data
  i798.name = i799[0]
  request.r(i799[1], i799[2], 0, i798, 'texture')
  i798.aabb = i799[3]
  i798.vertices = i799[4]
  i798.triangles = i799[5]
  i798.textureRect = UnityEngine.Rect.MinMaxRect(i799[6], i799[7], i799[8], i799[9])
  i798.packedRect = UnityEngine.Rect.MinMaxRect(i799[10], i799[11], i799[12], i799[13])
  i798.border = new pc.Vec4( i799[14], i799[15], i799[16], i799[17] )
  i798.transparency = i799[18]
  i798.bounds = i799[19]
  i798.pixelsPerUnit = i799[20]
  i798.textureWidth = i799[21]
  i798.textureHeight = i799[22]
  i798.nativeSize = new pc.Vec2( i799[23], i799[24] )
  i798.pivot = new pc.Vec2( i799[25], i799[26] )
  i798.textureRectOffset = new pc.Vec2( i799[27], i799[28] )
  return i798
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i800 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i801 = data
  i800.name = i801[0]
  return i800
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i802 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i803 = data
  i802.name = i803[0]
  i802.ascent = i803[1]
  i802.originalLineHeight = i803[2]
  i802.fontSize = i803[3]
  var i805 = i803[4]
  var i804 = []
  for(var i = 0; i < i805.length; i += 1) {
    i804.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i805[i + 0]) );
  }
  i802.characterInfo = i804
  request.r(i803[5], i803[6], 0, i802, 'texture')
  i802.originalFontSize = i803[7]
  return i802
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i808 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i809 = data
  i808.index = i809[0]
  i808.advance = i809[1]
  i808.bearing = i809[2]
  i808.glyphWidth = i809[3]
  i808.glyphHeight = i809[4]
  i808.minX = i809[5]
  i808.maxX = i809[6]
  i808.minY = i809[7]
  i808.maxY = i809[8]
  i808.uvBottomLeftX = i809[9]
  i808.uvBottomLeftY = i809[10]
  i808.uvBottomRightX = i809[11]
  i808.uvBottomRightY = i809[12]
  i808.uvTopLeftX = i809[13]
  i808.uvTopLeftY = i809[14]
  i808.uvTopRightX = i809[15]
  i808.uvTopRightY = i809[16]
  return i808
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i810 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i811 = data
  i810.name = i811[0]
  i810.bytes64 = i811[1]
  i810.data = i811[2]
  return i810
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i812 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i813 = data
  i812.normalStyle = i813[0]
  i812.normalSpacingOffset = i813[1]
  i812.boldStyle = i813[2]
  i812.boldSpacing = i813[3]
  i812.italicStyle = i813[4]
  i812.tabSize = i813[5]
  request.r(i813[6], i813[7], 0, i812, 'atlas')
  i812.m_SourceFontFileGUID = i813[8]
  i812.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i813[9], i812.m_CreationSettings)
  request.r(i813[10], i813[11], 0, i812, 'm_SourceFontFile')
  i812.m_SourceFontFilePath = i813[12]
  i812.m_AtlasPopulationMode = i813[13]
  i812.InternalDynamicOS = !!i813[14]
  var i815 = i813[15]
  var i814 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i815.length; i += 1) {
    i814.add(request.d('UnityEngine.TextCore.Glyph', i815[i + 0]));
  }
  i812.m_GlyphTable = i814
  var i817 = i813[16]
  var i816 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i817.length; i += 1) {
    i816.add(request.d('TMPro.TMP_Character', i817[i + 0]));
  }
  i812.m_CharacterTable = i816
  var i819 = i813[17]
  var i818 = []
  for(var i = 0; i < i819.length; i += 2) {
  request.r(i819[i + 0], i819[i + 1], 2, i818, '')
  }
  i812.m_AtlasTextures = i818
  i812.m_AtlasTextureIndex = i813[18]
  i812.m_IsMultiAtlasTexturesEnabled = !!i813[19]
  i812.m_GetFontFeatures = !!i813[20]
  i812.m_ClearDynamicDataOnBuild = !!i813[21]
  i812.m_AtlasWidth = i813[22]
  i812.m_AtlasHeight = i813[23]
  i812.m_AtlasPadding = i813[24]
  i812.m_AtlasRenderMode = i813[25]
  var i821 = i813[26]
  var i820 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i821.length; i += 1) {
    i820.add(request.d('UnityEngine.TextCore.GlyphRect', i821[i + 0]));
  }
  i812.m_UsedGlyphRects = i820
  var i823 = i813[27]
  var i822 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i823.length; i += 1) {
    i822.add(request.d('UnityEngine.TextCore.GlyphRect', i823[i + 0]));
  }
  i812.m_FreeGlyphRects = i822
  i812.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i813[28], i812.m_FontFeatureTable)
  i812.m_ShouldReimportFontFeatures = !!i813[29]
  var i825 = i813[30]
  var i824 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i825.length; i += 2) {
  request.r(i825[i + 0], i825[i + 1], 1, i824, '')
  }
  i812.m_FallbackFontAssetTable = i824
  var i827 = i813[31]
  var i826 = []
  for(var i = 0; i < i827.length; i += 1) {
    i826.push( request.d('TMPro.TMP_FontWeightPair', i827[i + 0]) );
  }
  i812.m_FontWeightTable = i826
  var i829 = i813[32]
  var i828 = []
  for(var i = 0; i < i829.length; i += 1) {
    i828.push( request.d('TMPro.TMP_FontWeightPair', i829[i + 0]) );
  }
  i812.fontWeights = i828
  i812.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i813[33], i812.m_fontInfo)
  var i831 = i813[34]
  var i830 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i831.length; i += 1) {
    i830.add(request.d('TMPro.TMP_Glyph', i831[i + 0]));
  }
  i812.m_glyphInfoList = i830
  i812.m_KerningTable = request.d('TMPro.KerningTable', i813[35], i812.m_KerningTable)
  var i833 = i813[36]
  var i832 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i833.length; i += 2) {
  request.r(i833[i + 0], i833[i + 1], 1, i832, '')
  }
  i812.fallbackFontAssets = i832
  i812.m_Version = i813[37]
  i812.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i813[38], i812.m_FaceInfo)
  request.r(i813[39], i813[40], 0, i812, 'm_Material')
  return i812
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i834 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i835 = data
  i834.sourceFontFileName = i835[0]
  i834.sourceFontFileGUID = i835[1]
  i834.faceIndex = i835[2]
  i834.pointSizeSamplingMode = i835[3]
  i834.pointSize = i835[4]
  i834.padding = i835[5]
  i834.paddingMode = i835[6]
  i834.packingMode = i835[7]
  i834.atlasWidth = i835[8]
  i834.atlasHeight = i835[9]
  i834.characterSetSelectionMode = i835[10]
  i834.characterSequence = i835[11]
  i834.referencedFontAssetGUID = i835[12]
  i834.referencedTextAssetGUID = i835[13]
  i834.fontStyle = i835[14]
  i834.fontStyleModifier = i835[15]
  i834.renderMode = i835[16]
  i834.includeFontFeatures = !!i835[17]
  return i834
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i838 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i839 = data
  i838.m_Index = i839[0]
  i838.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i839[1], i838.m_Metrics)
  i838.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i839[2], i838.m_GlyphRect)
  i838.m_Scale = i839[3]
  i838.m_AtlasIndex = i839[4]
  i838.m_ClassDefinitionType = i839[5]
  return i838
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i840 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i841 = data
  i840.m_Width = i841[0]
  i840.m_Height = i841[1]
  i840.m_HorizontalBearingX = i841[2]
  i840.m_HorizontalBearingY = i841[3]
  i840.m_HorizontalAdvance = i841[4]
  return i840
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i842 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i843 = data
  i842.m_X = i843[0]
  i842.m_Y = i843[1]
  i842.m_Width = i843[2]
  i842.m_Height = i843[3]
  return i842
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i846 = root || request.c( 'TMPro.TMP_Character' )
  var i847 = data
  i846.m_ElementType = i847[0]
  i846.m_Unicode = i847[1]
  i846.m_GlyphIndex = i847[2]
  i846.m_Scale = i847[3]
  return i846
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i852 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i853 = data
  var i855 = i853[0]
  var i854 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i855.length; i += 1) {
    i854.add(request.d('TMPro.MultipleSubstitutionRecord', i855[i + 0]));
  }
  i852.m_MultipleSubstitutionRecords = i854
  var i857 = i853[1]
  var i856 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i857.length; i += 1) {
    i856.add(request.d('TMPro.LigatureSubstitutionRecord', i857[i + 0]));
  }
  i852.m_LigatureSubstitutionRecords = i856
  var i859 = i853[2]
  var i858 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i859.length; i += 1) {
    i858.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i859[i + 0]));
  }
  i852.m_GlyphPairAdjustmentRecords = i858
  var i861 = i853[3]
  var i860 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i861.length; i += 1) {
    i860.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i861[i + 0]));
  }
  i852.m_MarkToBaseAdjustmentRecords = i860
  var i863 = i853[4]
  var i862 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i863.length; i += 1) {
    i862.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i863[i + 0]));
  }
  i852.m_MarkToMarkAdjustmentRecords = i862
  return i852
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i866 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i867 = data
  i866.m_TargetGlyphID = i867[0]
  i866.m_SubstituteGlyphIDs = i867[1]
  return i866
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i870 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i871 = data
  i870.m_ComponentGlyphIDs = i871[0]
  i870.m_LigatureGlyphID = i871[1]
  return i870
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i874 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i875 = data
  i874.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i875[0], i874.m_FirstAdjustmentRecord)
  i874.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i875[1], i874.m_SecondAdjustmentRecord)
  i874.m_FeatureLookupFlags = i875[2]
  return i874
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i878 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i879 = data
  i878.m_BaseGlyphID = i879[0]
  i878.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i879[1], i878.m_BaseGlyphAnchorPoint)
  i878.m_MarkGlyphID = i879[2]
  i878.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i879[3], i878.m_MarkPositionAdjustment)
  return i878
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i882 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i883 = data
  i882.m_BaseMarkGlyphID = i883[0]
  i882.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i883[1], i882.m_BaseMarkGlyphAnchorPoint)
  i882.m_CombiningMarkGlyphID = i883[2]
  i882.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i883[3], i882.m_CombiningMarkPositionAdjustment)
  return i882
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i888 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i889 = data
  request.r(i889[0], i889[1], 0, i888, 'regularTypeface')
  request.r(i889[2], i889[3], 0, i888, 'italicTypeface')
  return i888
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i890 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i891 = data
  i890.Name = i891[0]
  i890.PointSize = i891[1]
  i890.Scale = i891[2]
  i890.CharacterCount = i891[3]
  i890.LineHeight = i891[4]
  i890.Baseline = i891[5]
  i890.Ascender = i891[6]
  i890.CapHeight = i891[7]
  i890.Descender = i891[8]
  i890.CenterLine = i891[9]
  i890.SuperscriptOffset = i891[10]
  i890.SubscriptOffset = i891[11]
  i890.SubSize = i891[12]
  i890.Underline = i891[13]
  i890.UnderlineThickness = i891[14]
  i890.strikethrough = i891[15]
  i890.strikethroughThickness = i891[16]
  i890.TabWidth = i891[17]
  i890.Padding = i891[18]
  i890.AtlasWidth = i891[19]
  i890.AtlasHeight = i891[20]
  return i890
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i894 = root || request.c( 'TMPro.TMP_Glyph' )
  var i895 = data
  i894.id = i895[0]
  i894.x = i895[1]
  i894.y = i895[2]
  i894.width = i895[3]
  i894.height = i895[4]
  i894.xOffset = i895[5]
  i894.yOffset = i895[6]
  i894.xAdvance = i895[7]
  i894.scale = i895[8]
  return i894
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i896 = root || request.c( 'TMPro.KerningTable' )
  var i897 = data
  var i899 = i897[0]
  var i898 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i899.length; i += 1) {
    i898.add(request.d('TMPro.KerningPair', i899[i + 0]));
  }
  i896.kerningPairs = i898
  return i896
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i902 = root || request.c( 'TMPro.KerningPair' )
  var i903 = data
  i902.xOffset = i903[0]
  i902.m_FirstGlyph = i903[1]
  i902.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i903[2], i902.m_FirstGlyphAdjustments)
  i902.m_SecondGlyph = i903[3]
  i902.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i903[4], i902.m_SecondGlyphAdjustments)
  i902.m_IgnoreSpacingAdjustments = !!i903[5]
  return i902
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i904 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i905 = data
  i904.m_FaceIndex = i905[0]
  i904.m_FamilyName = i905[1]
  i904.m_StyleName = i905[2]
  i904.m_PointSize = i905[3]
  i904.m_Scale = i905[4]
  i904.m_UnitsPerEM = i905[5]
  i904.m_LineHeight = i905[6]
  i904.m_AscentLine = i905[7]
  i904.m_CapLine = i905[8]
  i904.m_MeanLine = i905[9]
  i904.m_Baseline = i905[10]
  i904.m_DescentLine = i905[11]
  i904.m_SuperscriptOffset = i905[12]
  i904.m_SuperscriptSize = i905[13]
  i904.m_SubscriptOffset = i905[14]
  i904.m_SubscriptSize = i905[15]
  i904.m_UnderlineOffset = i905[16]
  i904.m_UnderlineThickness = i905[17]
  i904.m_StrikethroughOffset = i905[18]
  i904.m_StrikethroughThickness = i905[19]
  i904.m_TabWidth = i905[20]
  return i904
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i906 = root || request.c( 'TMPro.TMP_Settings' )
  var i907 = data
  i906.assetVersion = i907[0]
  i906.m_TextWrappingMode = i907[1]
  i906.m_enableKerning = !!i907[2]
  var i909 = i907[3]
  var i908 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i909.length; i += 1) {
    i908.add(i909[i + 0]);
  }
  i906.m_ActiveFontFeatures = i908
  i906.m_enableExtraPadding = !!i907[4]
  i906.m_enableTintAllSprites = !!i907[5]
  i906.m_enableParseEscapeCharacters = !!i907[6]
  i906.m_EnableRaycastTarget = !!i907[7]
  i906.m_GetFontFeaturesAtRuntime = !!i907[8]
  i906.m_missingGlyphCharacter = i907[9]
  i906.m_ClearDynamicDataOnBuild = !!i907[10]
  i906.m_warningsDisabled = !!i907[11]
  request.r(i907[12], i907[13], 0, i906, 'm_defaultFontAsset')
  i906.m_defaultFontAssetPath = i907[14]
  i906.m_defaultFontSize = i907[15]
  i906.m_defaultAutoSizeMinRatio = i907[16]
  i906.m_defaultAutoSizeMaxRatio = i907[17]
  i906.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i907[18], i907[19] )
  i906.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i907[20], i907[21] )
  i906.m_autoSizeTextContainer = !!i907[22]
  i906.m_IsTextObjectScaleStatic = !!i907[23]
  var i911 = i907[24]
  var i910 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i911.length; i += 2) {
  request.r(i911[i + 0], i911[i + 1], 1, i910, '')
  }
  i906.m_fallbackFontAssets = i910
  i906.m_matchMaterialPreset = !!i907[25]
  i906.m_HideSubTextObjects = !!i907[26]
  request.r(i907[27], i907[28], 0, i906, 'm_defaultSpriteAsset')
  i906.m_defaultSpriteAssetPath = i907[29]
  i906.m_enableEmojiSupport = !!i907[30]
  i906.m_MissingCharacterSpriteUnicode = i907[31]
  var i913 = i907[32]
  var i912 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i913.length; i += 2) {
  request.r(i913[i + 0], i913[i + 1], 1, i912, '')
  }
  i906.m_EmojiFallbackTextAssets = i912
  i906.m_defaultColorGradientPresetsPath = i907[33]
  request.r(i907[34], i907[35], 0, i906, 'm_defaultStyleSheet')
  i906.m_StyleSheetsResourcePath = i907[36]
  request.r(i907[37], i907[38], 0, i906, 'm_leadingCharacters')
  request.r(i907[39], i907[40], 0, i906, 'm_followingCharacters')
  i906.m_UseModernHangulLineBreakingRules = !!i907[41]
  return i906
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i916 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i917 = data
  i916.m_GlyphIndex = i917[0]
  i916.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i917[1], i916.m_GlyphValueRecord)
  return i916
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i918 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i919 = data
  i918.m_XPlacement = i919[0]
  i918.m_YPlacement = i919[1]
  i918.m_XAdvance = i919[2]
  i918.m_YAdvance = i919[3]
  return i918
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i920 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i921 = data
  request.r(i921[0], i921[1], 0, i920, 'spriteSheet')
  var i923 = i921[2]
  var i922 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i923.length; i += 1) {
    i922.add(request.d('TMPro.TMP_Sprite', i923[i + 0]));
  }
  i920.spriteInfoList = i922
  var i925 = i921[3]
  var i924 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i925.length; i += 2) {
  request.r(i925[i + 0], i925[i + 1], 1, i924, '')
  }
  i920.fallbackSpriteAssets = i924
  var i927 = i921[4]
  var i926 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i927.length; i += 1) {
    i926.add(request.d('TMPro.TMP_SpriteCharacter', i927[i + 0]));
  }
  i920.m_SpriteCharacterTable = i926
  var i929 = i921[5]
  var i928 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i929.length; i += 1) {
    i928.add(request.d('TMPro.TMP_SpriteGlyph', i929[i + 0]));
  }
  i920.m_GlyphTable = i928
  i920.m_Version = i921[6]
  i920.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i921[7], i920.m_FaceInfo)
  request.r(i921[8], i921[9], 0, i920, 'm_Material')
  return i920
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i932 = root || request.c( 'TMPro.TMP_Sprite' )
  var i933 = data
  i932.name = i933[0]
  i932.hashCode = i933[1]
  i932.unicode = i933[2]
  i932.pivot = new pc.Vec2( i933[3], i933[4] )
  request.r(i933[5], i933[6], 0, i932, 'sprite')
  i932.id = i933[7]
  i932.x = i933[8]
  i932.y = i933[9]
  i932.width = i933[10]
  i932.height = i933[11]
  i932.xOffset = i933[12]
  i932.yOffset = i933[13]
  i932.xAdvance = i933[14]
  i932.scale = i933[15]
  return i932
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i938 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i939 = data
  i938.m_Name = i939[0]
  i938.m_ElementType = i939[1]
  i938.m_Unicode = i939[2]
  i938.m_GlyphIndex = i939[3]
  i938.m_Scale = i939[4]
  return i938
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i942 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i943 = data
  request.r(i943[0], i943[1], 0, i942, 'sprite')
  i942.m_Index = i943[2]
  i942.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i943[3], i942.m_Metrics)
  i942.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i943[4], i942.m_GlyphRect)
  i942.m_Scale = i943[5]
  i942.m_AtlasIndex = i943[6]
  i942.m_ClassDefinitionType = i943[7]
  return i942
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i944 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i945 = data
  var i947 = i945[0]
  var i946 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i947.length; i += 1) {
    i946.add(request.d('TMPro.TMP_Style', i947[i + 0]));
  }
  i944.m_StyleList = i946
  return i944
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i950 = root || request.c( 'TMPro.TMP_Style' )
  var i951 = data
  i950.m_Name = i951[0]
  i950.m_HashCode = i951[1]
  i950.m_OpeningDefinition = i951[2]
  i950.m_ClosingDefinition = i951[3]
  i950.m_OpeningTagArray = i951[4]
  i950.m_ClosingTagArray = i951[5]
  return i950
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i952 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i953 = data
  var i955 = i953[0]
  var i954 = []
  for(var i = 0; i < i955.length; i += 1) {
    i954.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i955[i + 0]) );
  }
  i952.files = i954
  i952.componentToPrefabIds = i953[1]
  return i952
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i958 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i959 = data
  i958.path = i959[0]
  request.r(i959[1], i959[2], 0, i958, 'unityObject')
  return i958
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i960 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i961 = data
  var i963 = i961[0]
  var i962 = []
  for(var i = 0; i < i963.length; i += 1) {
    i962.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i963[i + 0]) );
  }
  i960.scriptsExecutionOrder = i962
  var i965 = i961[1]
  var i964 = []
  for(var i = 0; i < i965.length; i += 1) {
    i964.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i965[i + 0]) );
  }
  i960.sortingLayers = i964
  var i967 = i961[2]
  var i966 = []
  for(var i = 0; i < i967.length; i += 1) {
    i966.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i967[i + 0]) );
  }
  i960.cullingLayers = i966
  i960.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i961[3], i960.timeSettings)
  i960.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i961[4], i960.physicsSettings)
  i960.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i961[5], i960.physics2DSettings)
  i960.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i961[6], i960.qualitySettings)
  i960.enableRealtimeShadows = !!i961[7]
  i960.enableAutoInstancing = !!i961[8]
  i960.enableStaticBatching = !!i961[9]
  i960.enableDynamicBatching = !!i961[10]
  i960.usePreservativeDynamicBatching = !!i961[11]
  i960.lightmapEncodingQuality = i961[12]
  i960.desiredColorSpace = i961[13]
  var i969 = i961[14]
  var i968 = []
  for(var i = 0; i < i969.length; i += 1) {
    i968.push( i969[i + 0] );
  }
  i960.allTags = i968
  return i960
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i972 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i973 = data
  i972.name = i973[0]
  i972.value = i973[1]
  return i972
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i976 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i977 = data
  i976.id = i977[0]
  i976.name = i977[1]
  i976.value = i977[2]
  return i976
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i980 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i981 = data
  i980.id = i981[0]
  i980.name = i981[1]
  return i980
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i982 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i983 = data
  i982.fixedDeltaTime = i983[0]
  i982.maximumDeltaTime = i983[1]
  i982.timeScale = i983[2]
  i982.maximumParticleTimestep = i983[3]
  return i982
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i984 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i985 = data
  i984.gravity = new pc.Vec3( i985[0], i985[1], i985[2] )
  i984.defaultSolverIterations = i985[3]
  i984.bounceThreshold = i985[4]
  i984.autoSyncTransforms = !!i985[5]
  i984.autoSimulation = !!i985[6]
  var i987 = i985[7]
  var i986 = []
  for(var i = 0; i < i987.length; i += 1) {
    i986.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i987[i + 0]) );
  }
  i984.collisionMatrix = i986
  return i984
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i990 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i991 = data
  i990.enabled = !!i991[0]
  i990.layerId = i991[1]
  i990.otherLayerId = i991[2]
  return i990
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i992 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i993 = data
  request.r(i993[0], i993[1], 0, i992, 'material')
  i992.gravity = new pc.Vec2( i993[2], i993[3] )
  i992.positionIterations = i993[4]
  i992.velocityIterations = i993[5]
  i992.velocityThreshold = i993[6]
  i992.maxLinearCorrection = i993[7]
  i992.maxAngularCorrection = i993[8]
  i992.maxTranslationSpeed = i993[9]
  i992.maxRotationSpeed = i993[10]
  i992.baumgarteScale = i993[11]
  i992.baumgarteTOIScale = i993[12]
  i992.timeToSleep = i993[13]
  i992.linearSleepTolerance = i993[14]
  i992.angularSleepTolerance = i993[15]
  i992.defaultContactOffset = i993[16]
  i992.autoSimulation = !!i993[17]
  i992.queriesHitTriggers = !!i993[18]
  i992.queriesStartInColliders = !!i993[19]
  i992.callbacksOnDisable = !!i993[20]
  i992.reuseCollisionCallbacks = !!i993[21]
  i992.autoSyncTransforms = !!i993[22]
  var i995 = i993[23]
  var i994 = []
  for(var i = 0; i < i995.length; i += 1) {
    i994.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i995[i + 0]) );
  }
  i992.collisionMatrix = i994
  return i992
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i998 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i999 = data
  i998.enabled = !!i999[0]
  i998.layerId = i999[1]
  i998.otherLayerId = i999[2]
  return i998
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1000 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1001 = data
  var i1003 = i1001[0]
  var i1002 = []
  for(var i = 0; i < i1003.length; i += 1) {
    i1002.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1003[i + 0]) );
  }
  i1000.qualityLevels = i1002
  var i1005 = i1001[1]
  var i1004 = []
  for(var i = 0; i < i1005.length; i += 1) {
    i1004.push( i1005[i + 0] );
  }
  i1000.names = i1004
  i1000.shadows = i1001[2]
  i1000.anisotropicFiltering = i1001[3]
  i1000.antiAliasing = i1001[4]
  i1000.lodBias = i1001[5]
  i1000.shadowCascades = i1001[6]
  i1000.shadowDistance = i1001[7]
  i1000.shadowmaskMode = i1001[8]
  i1000.shadowProjection = i1001[9]
  i1000.shadowResolution = i1001[10]
  i1000.softParticles = !!i1001[11]
  i1000.softVegetation = !!i1001[12]
  i1000.activeColorSpace = i1001[13]
  i1000.desiredColorSpace = i1001[14]
  i1000.masterTextureLimit = i1001[15]
  i1000.maxQueuedFrames = i1001[16]
  i1000.particleRaycastBudget = i1001[17]
  i1000.pixelLightCount = i1001[18]
  i1000.realtimeReflectionProbes = !!i1001[19]
  i1000.shadowCascade2Split = i1001[20]
  i1000.shadowCascade4Split = new pc.Vec3( i1001[21], i1001[22], i1001[23] )
  i1000.streamingMipmapsActive = !!i1001[24]
  i1000.vSyncCount = i1001[25]
  i1000.asyncUploadBufferSize = i1001[26]
  i1000.asyncUploadTimeSlice = i1001[27]
  i1000.billboardsFaceCameraPosition = !!i1001[28]
  i1000.shadowNearPlaneOffset = i1001[29]
  i1000.streamingMipmapsMemoryBudget = i1001[30]
  i1000.maximumLODLevel = i1001[31]
  i1000.streamingMipmapsAddAllCameras = !!i1001[32]
  i1000.streamingMipmapsMaxLevelReduction = i1001[33]
  i1000.streamingMipmapsRenderersPerFrame = i1001[34]
  i1000.resolutionScalingFixedDPIFactor = i1001[35]
  i1000.streamingMipmapsMaxFileIORequests = i1001[36]
  i1000.currentQualityLevel = i1001[37]
  return i1000
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i1008 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i1009 = data
  request.r(i1009[0], i1009[1], 0, i1008, 'm_ObjectArgument')
  i1008.m_ObjectArgumentAssemblyTypeName = i1009[2]
  i1008.m_IntArgument = i1009[3]
  i1008.m_FloatArgument = i1009[4]
  i1008.m_StringArgument = i1009[5]
  i1008.m_BoolArgument = !!i1009[6]
  return i1008
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i1010 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i1011 = data
  i1010.m_XCoordinate = i1011[0]
  i1010.m_YCoordinate = i1011[1]
  return i1010
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i1012 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i1013 = data
  i1012.m_XPositionAdjustment = i1013[0]
  i1012.m_YPositionAdjustment = i1013[1]
  return i1012
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i1014 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i1015 = data
  i1014.xPlacement = i1015[0]
  i1014.yPlacement = i1015[1]
  i1014.xAdvance = i1015[2]
  i1014.yAdvance = i1015[3]
  return i1014
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D":{"usedByComposite":0,"autoTiling":1,"size":2,"edgeRadius":4,"enabled":5,"isTrigger":6,"usedByEffector":7,"density":8,"offset":9,"material":11},"Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D":{"bodyType":0,"material":1,"simulated":3,"useAutoMass":4,"mass":5,"drag":6,"angularDrag":7,"gravityScale":8,"collisionDetectionMode":9,"sleepMode":10,"constraints":11},"Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D":{"useLimits":0,"limits":1,"useMotor":2,"motor":3,"anchor":4,"connectedAnchor":6,"autoConfigureConnectedAnchor":8,"connectedBody":9,"breakForce":11,"breakTorque":12,"enableCollision":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.PhysicsMaterial2D":{"name":0,"bounciness":1,"friction":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"40":[41],"42":[41],"43":[41],"44":[41],"45":[41],"46":[41],"47":[48],"49":[2],"50":[51],"52":[51],"53":[51],"54":[51],"55":[51],"56":[51],"57":[26],"58":[26],"59":[26],"60":[26],"61":[26],"62":[26],"27":[26],"63":[26],"64":[26],"65":[26],"66":[26],"67":[26],"68":[26],"69":[2],"70":[71],"72":[73],"74":[73],"19":[9],"75":[76],"77":[2],"78":[79],"80":[9],"81":[24,9],"82":[71],"83":[24,9],"84":[9],"85":[9],"86":[71,9],"33":[9,24],"87":[88],"89":[88],"90":[88],"91":[9],"92":[9],"21":[19],"25":[24,9],"93":[9],"20":[19],"94":[9],"95":[9],"96":[9],"97":[9],"98":[9],"99":[9],"100":[9],"101":[9],"102":[9],"23":[24,9],"103":[9],"104":[9],"105":[9],"106":[9],"28":[24,9],"107":[9],"108":[17],"109":[17],"18":[17],"110":[17],"111":[2],"112":[2]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.MonoBehaviour","GameController","DuelFighter","UnityEngine.Sprite","UnityEngine.GameObject","UnityEngine.RectTransform","UnityEngine.AudioSource","UnityEngine.AudioClip","LunaController","DuelPools","UnityEngine.BoxCollider2D","DuelHitVfx","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","LayoutController","UnityEngine.UI.RawImage","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.Rigidbody2D","UnityEngine.HingeJoint2D","UnityEngine.UI.Text","UnityEngine.Font","DuelSwipe","UnityEngine.UI.Button","UnityEngine.Material","TMPro.TextMeshProUGUI","TMPro.TMP_FontAsset","UnityEngine.PhysicsMaterial2D","TMPro.TMP_Settings","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","TMPro.TextContainer","TMPro.TextMeshPro","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.Mask","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.ScrollRect","UnityEngine.UI.Scrollbar","UnityEngine.UI.Slider","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.78f1";

Deserializers.productName = "SPS_V13";

Deserializers.lunaInitializationTime = "12/21/2026 03:19:41";

Deserializers.lunaDaysRunning = "2.1";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "";

Deserializers.lunaAppID = "42944";

Deserializers.projectId = "18f49d1199d85f9418d7f04bba2c486b";

Deserializers.packagesInfo = "com.unity.timeline: 1.8.12\ncom.unity.ugui: 2.0.0";

Deserializers.externalJsLibraries = "";

Deserializers.androidLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.androidLink?window.$environment.packageConfig.androidLink:'Empty';

Deserializers.iosLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.iosLink?window.$environment.packageConfig.iosLink:'Empty';

Deserializers.base64Enabled = "True";

Deserializers.minifyEnabled = "True";

Deserializers.isForceUncompressed = "False";

Deserializers.isAntiAliasingEnabled = "False";

Deserializers.isRuntimeAnalysisEnabledForCode = "False";

Deserializers.runtimeAnalysisExcludedClassesCount = "1708";

Deserializers.runtimeAnalysisExcludedMethodsCount = "3904";

Deserializers.runtimeAnalysisExcludedModules = "physics3d, particle-system, reflection, prefabs, mecanim-wasm";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "False";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "Android";

Deserializers.applicationIdentifier = "com.DefaultCompany.SPS_V13";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 24;

Deserializers.linearColorSpace = true;

Deserializers.buildID = "20145581-d1c0-43b6-9759-93333ea6516a";

Deserializers.runtimeInitializeOnLoadInfos = [[["Unity","PerformanceTesting","PerformanceTest","ResetStaticsOnLoad"],["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","Timeline","AnimatorBindingCache","ResetStaticsOnLoad"],["UnityEngine","Timeline","TrackAsset","ResetStaticsOnLoad"],["UnityEngine","Timeline","AnimationPreviewUtilities","ResetStaticsOnLoad"],["Unity","PerformanceTesting","Data","RunSettings","ResetStaticsOnLoad"],["Unity","PerformanceTesting","PlayerCallbacks","ResetStaticsOnLoad"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

