var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i2180 = root || request.c( 'UnityEngine.JointSpring' )
  var i2181 = data
  i2180.spring = i2181[0]
  i2180.damper = i2181[1]
  i2180.targetPosition = i2181[2]
  return i2180
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i2182 = root || request.c( 'UnityEngine.JointMotor' )
  var i2183 = data
  i2182.m_TargetVelocity = i2183[0]
  i2182.m_Force = i2183[1]
  i2182.m_FreeSpin = i2183[2]
  return i2182
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i2184 = root || request.c( 'UnityEngine.JointLimits' )
  var i2185 = data
  i2184.m_Min = i2185[0]
  i2184.m_Max = i2185[1]
  i2184.m_Bounciness = i2185[2]
  i2184.m_BounceMinVelocity = i2185[3]
  i2184.m_ContactDistance = i2185[4]
  i2184.minBounce = i2185[5]
  i2184.maxBounce = i2185[6]
  return i2184
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i2186 = root || request.c( 'UnityEngine.JointDrive' )
  var i2187 = data
  i2186.m_PositionSpring = i2187[0]
  i2186.m_PositionDamper = i2187[1]
  i2186.m_MaximumForce = i2187[2]
  i2186.m_UseAcceleration = i2187[3]
  return i2186
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i2188 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i2189 = data
  i2188.m_Spring = i2189[0]
  i2188.m_Damper = i2189[1]
  return i2188
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i2190 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i2191 = data
  i2190.m_Limit = i2191[0]
  i2190.m_Bounciness = i2191[1]
  i2190.m_ContactDistance = i2191[2]
  return i2190
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i2192 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i2193 = data
  i2192.m_ExtremumSlip = i2193[0]
  i2192.m_ExtremumValue = i2193[1]
  i2192.m_AsymptoteSlip = i2193[2]
  i2192.m_AsymptoteValue = i2193[3]
  i2192.m_Stiffness = i2193[4]
  return i2192
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i2194 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i2195 = data
  i2194.m_LowerAngle = i2195[0]
  i2194.m_UpperAngle = i2195[1]
  return i2194
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i2196 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i2197 = data
  i2196.m_MotorSpeed = i2197[0]
  i2196.m_MaximumMotorTorque = i2197[1]
  return i2196
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i2198 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i2199 = data
  i2198.m_DampingRatio = i2199[0]
  i2198.m_Frequency = i2199[1]
  i2198.m_Angle = i2199[2]
  return i2198
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i2200 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i2201 = data
  i2200.m_LowerTranslation = i2201[0]
  i2200.m_UpperTranslation = i2201[1]
  return i2200
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i2202 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i2203 = data
  i2202.name = i2203[0]
  i2202.width = i2203[1]
  i2202.height = i2203[2]
  i2202.mipmapCount = i2203[3]
  i2202.anisoLevel = i2203[4]
  i2202.filterMode = i2203[5]
  i2202.hdr = !!i2203[6]
  i2202.format = i2203[7]
  i2202.wrapMode = i2203[8]
  i2202.alphaIsTransparency = !!i2203[9]
  i2202.alphaSource = i2203[10]
  i2202.graphicsFormat = i2203[11]
  i2202.sRGBTexture = !!i2203[12]
  i2202.desiredColorSpace = i2203[13]
  i2202.wrapU = i2203[14]
  i2202.wrapV = i2203[15]
  return i2202
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i2204 = root || new pc.UnityMaterial()
  var i2205 = data
  i2204.name = i2205[0]
  request.r(i2205[1], i2205[2], 0, i2204, 'shader')
  i2204.renderQueue = i2205[3]
  i2204.enableInstancing = !!i2205[4]
  var i2207 = i2205[5]
  var i2206 = []
  for(var i = 0; i < i2207.length; i += 1) {
    i2206.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i2207[i + 0]) );
  }
  i2204.floatParameters = i2206
  var i2209 = i2205[6]
  var i2208 = []
  for(var i = 0; i < i2209.length; i += 1) {
    i2208.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i2209[i + 0]) );
  }
  i2204.colorParameters = i2208
  var i2211 = i2205[7]
  var i2210 = []
  for(var i = 0; i < i2211.length; i += 1) {
    i2210.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i2211[i + 0]) );
  }
  i2204.vectorParameters = i2210
  var i2213 = i2205[8]
  var i2212 = []
  for(var i = 0; i < i2213.length; i += 1) {
    i2212.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i2213[i + 0]) );
  }
  i2204.textureParameters = i2212
  var i2215 = i2205[9]
  var i2214 = []
  for(var i = 0; i < i2215.length; i += 1) {
    i2214.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i2215[i + 0]) );
  }
  i2204.materialFlags = i2214
  return i2204
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i2218 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i2219 = data
  i2218.name = i2219[0]
  i2218.value = i2219[1]
  return i2218
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i2222 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i2223 = data
  i2222.name = i2223[0]
  i2222.value = new pc.Color(i2223[1], i2223[2], i2223[3], i2223[4])
  return i2222
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i2226 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i2227 = data
  i2226.name = i2227[0]
  i2226.value = new pc.Vec4( i2227[1], i2227[2], i2227[3], i2227[4] )
  return i2226
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i2230 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i2231 = data
  i2230.name = i2231[0]
  request.r(i2231[1], i2231[2], 0, i2230, 'value')
  return i2230
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i2234 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i2235 = data
  i2234.name = i2235[0]
  i2234.enabled = !!i2235[1]
  return i2234
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i2236 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i2237 = data
  i2236.name = i2237[0]
  i2236.index = i2237[1]
  i2236.startup = !!i2237[2]
  return i2236
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i2238 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i2239 = data
  i2238.aspect = i2239[0]
  i2238.orthographic = !!i2239[1]
  i2238.orthographicSize = i2239[2]
  i2238.backgroundColor = new pc.Color(i2239[3], i2239[4], i2239[5], i2239[6])
  i2238.nearClipPlane = i2239[7]
  i2238.farClipPlane = i2239[8]
  i2238.fieldOfView = i2239[9]
  i2238.depth = i2239[10]
  i2238.clearFlags = i2239[11]
  i2238.cullingMask = i2239[12]
  i2238.rect = i2239[13]
  request.r(i2239[14], i2239[15], 0, i2238, 'targetTexture')
  i2238.usePhysicalProperties = !!i2239[16]
  i2238.focalLength = i2239[17]
  i2238.sensorSize = new pc.Vec2( i2239[18], i2239[19] )
  i2238.lensShift = new pc.Vec2( i2239[20], i2239[21] )
  i2238.gateFit = i2239[22]
  i2238.commandBufferCount = i2239[23]
  i2238.cameraType = i2239[24]
  i2238.enabled = !!i2239[25]
  return i2238
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i2240 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i2241 = data
  i2240.name = i2241[0]
  i2240.tagId = i2241[1]
  i2240.enabled = !!i2241[2]
  i2240.isStatic = !!i2241[3]
  i2240.layer = i2241[4]
  return i2240
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i2242 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i2243 = data
  request.r(i2243[0], i2243[1], 0, i2242, 'm_FirstSelected')
  i2242.m_sendNavigationEvents = !!i2243[2]
  i2242.m_DragThreshold = i2243[3]
  return i2242
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i2244 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i2245 = data
  i2244.m_HorizontalAxis = i2245[0]
  i2244.m_VerticalAxis = i2245[1]
  i2244.m_SubmitButton = i2245[2]
  i2244.m_CancelButton = i2245[3]
  i2244.m_InputActionsPerSecond = i2245[4]
  i2244.m_RepeatDelay = i2245[5]
  i2244.m_ForceModuleActive = !!i2245[6]
  i2244.m_SendPointerHoverToParent = !!i2245[7]
  return i2244
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i2246 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i2247 = data
  i2246.pivot = new pc.Vec2( i2247[0], i2247[1] )
  i2246.anchorMin = new pc.Vec2( i2247[2], i2247[3] )
  i2246.anchorMax = new pc.Vec2( i2247[4], i2247[5] )
  i2246.sizeDelta = new pc.Vec2( i2247[6], i2247[7] )
  i2246.anchoredPosition3D = new pc.Vec3( i2247[8], i2247[9], i2247[10] )
  i2246.rotation = new pc.Quat(i2247[11], i2247[12], i2247[13], i2247[14])
  i2246.scale = new pc.Vec3( i2247[15], i2247[16], i2247[17] )
  return i2246
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i2248 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i2249 = data
  i2248.planeDistance = i2249[0]
  i2248.referencePixelsPerUnit = i2249[1]
  i2248.isFallbackOverlay = !!i2249[2]
  i2248.renderMode = i2249[3]
  i2248.renderOrder = i2249[4]
  i2248.sortingLayerName = i2249[5]
  i2248.sortingOrder = i2249[6]
  i2248.scaleFactor = i2249[7]
  request.r(i2249[8], i2249[9], 0, i2248, 'worldCamera')
  i2248.overrideSorting = !!i2249[10]
  i2248.pixelPerfect = !!i2249[11]
  i2248.targetDisplay = i2249[12]
  i2248.overridePixelPerfect = !!i2249[13]
  i2248.enabled = !!i2249[14]
  return i2248
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i2250 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i2251 = data
  i2250.m_UiScaleMode = i2251[0]
  i2250.m_ReferencePixelsPerUnit = i2251[1]
  i2250.m_ScaleFactor = i2251[2]
  i2250.m_ReferenceResolution = new pc.Vec2( i2251[3], i2251[4] )
  i2250.m_ScreenMatchMode = i2251[5]
  i2250.m_MatchWidthOrHeight = i2251[6]
  i2250.m_PhysicalUnit = i2251[7]
  i2250.m_FallbackScreenDPI = i2251[8]
  i2250.m_DefaultSpriteDPI = i2251[9]
  i2250.m_DynamicPixelsPerUnit = i2251[10]
  i2250.m_PresetInfoIsWorld = !!i2251[11]
  return i2250
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i2252 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i2253 = data
  i2252.m_IgnoreReversedGraphics = !!i2253[0]
  i2252.m_BlockingObjects = i2253[1]
  i2252.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i2253[2] )
  return i2252
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i2254 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i2255 = data
  i2254.cullTransparentMesh = !!i2255[0]
  return i2254
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i2256 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i2257 = data
  request.r(i2257[0], i2257[1], 0, i2256, 'm_Texture')
  i2256.m_UVRect = UnityEngine.Rect.MinMaxRect(i2257[2], i2257[3], i2257[4], i2257[5])
  request.r(i2257[6], i2257[7], 0, i2256, 'm_Material')
  i2256.m_Maskable = !!i2257[8]
  i2256.m_Color = new pc.Color(i2257[9], i2257[10], i2257[11], i2257[12])
  i2256.m_RaycastTarget = !!i2257[13]
  i2256.m_RaycastPadding = new pc.Vec4( i2257[14], i2257[15], i2257[16], i2257[17] )
  return i2256
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i2258 = root || request.c( 'UnityEngine.UI.Image' )
  var i2259 = data
  request.r(i2259[0], i2259[1], 0, i2258, 'm_Sprite')
  i2258.m_Type = i2259[2]
  i2258.m_PreserveAspect = !!i2259[3]
  i2258.m_FillCenter = !!i2259[4]
  i2258.m_FillMethod = i2259[5]
  i2258.m_FillAmount = i2259[6]
  i2258.m_FillClockwise = !!i2259[7]
  i2258.m_FillOrigin = i2259[8]
  i2258.m_UseSpriteMesh = !!i2259[9]
  i2258.m_PixelsPerUnitMultiplier = i2259[10]
  request.r(i2259[11], i2259[12], 0, i2258, 'm_Material')
  i2258.m_Maskable = !!i2259[13]
  i2258.m_Color = new pc.Color(i2259[14], i2259[15], i2259[16], i2259[17])
  i2258.m_RaycastTarget = !!i2259[18]
  i2258.m_RaycastPadding = new pc.Vec4( i2259[19], i2259[20], i2259[21], i2259[22] )
  return i2258
}

Deserializers["UnityEngine.UI.ScrollRect"] = function (request, data, root) {
  var i2260 = root || request.c( 'UnityEngine.UI.ScrollRect' )
  var i2261 = data
  request.r(i2261[0], i2261[1], 0, i2260, 'm_Content')
  i2260.m_Horizontal = !!i2261[2]
  i2260.m_Vertical = !!i2261[3]
  i2260.m_MovementType = i2261[4]
  i2260.m_Elasticity = i2261[5]
  i2260.m_Inertia = !!i2261[6]
  i2260.m_DecelerationRate = i2261[7]
  i2260.m_ScrollSensitivity = i2261[8]
  request.r(i2261[9], i2261[10], 0, i2260, 'm_Viewport')
  request.r(i2261[11], i2261[12], 0, i2260, 'm_HorizontalScrollbar')
  request.r(i2261[13], i2261[14], 0, i2260, 'm_VerticalScrollbar')
  i2260.m_HorizontalScrollbarVisibility = i2261[15]
  i2260.m_VerticalScrollbarVisibility = i2261[16]
  i2260.m_HorizontalScrollbarSpacing = i2261[17]
  i2260.m_VerticalScrollbarSpacing = i2261[18]
  i2260.m_OnValueChanged = request.d('UnityEngine.UI.ScrollRect+ScrollRectEvent', i2261[19], i2260.m_OnValueChanged)
  return i2260
}

Deserializers["UnityEngine.UI.ScrollRect+ScrollRectEvent"] = function (request, data, root) {
  var i2262 = root || request.c( 'UnityEngine.UI.ScrollRect+ScrollRectEvent' )
  var i2263 = data
  i2262.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i2263[0], i2262.m_PersistentCalls)
  return i2262
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i2264 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i2265 = data
  var i2267 = i2265[0]
  var i2266 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i2267.length; i += 1) {
    i2266.add(request.d('UnityEngine.Events.PersistentCall', i2267[i + 0]));
  }
  i2264.m_Calls = i2266
  return i2264
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i2270 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i2271 = data
  request.r(i2271[0], i2271[1], 0, i2270, 'm_Target')
  i2270.m_TargetAssemblyTypeName = i2271[2]
  i2270.m_MethodName = i2271[3]
  i2270.m_Mode = i2271[4]
  i2270.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i2271[5], i2270.m_Arguments)
  i2270.m_CallState = i2271[6]
  return i2270
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i2272 = root || request.c( 'UnityEngine.UI.Button' )
  var i2273 = data
  i2272.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i2273[0], i2272.m_OnClick)
  i2272.m_Navigation = request.d('UnityEngine.UI.Navigation', i2273[1], i2272.m_Navigation)
  i2272.m_Transition = i2273[2]
  i2272.m_Colors = request.d('UnityEngine.UI.ColorBlock', i2273[3], i2272.m_Colors)
  i2272.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i2273[4], i2272.m_SpriteState)
  i2272.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i2273[5], i2272.m_AnimationTriggers)
  i2272.m_Interactable = !!i2273[6]
  request.r(i2273[7], i2273[8], 0, i2272, 'm_TargetGraphic')
  return i2272
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i2274 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i2275 = data
  i2274.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i2275[0], i2274.m_PersistentCalls)
  return i2274
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i2276 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i2277 = data
  i2276.m_Mode = i2277[0]
  i2276.m_WrapAround = !!i2277[1]
  request.r(i2277[2], i2277[3], 0, i2276, 'm_SelectOnUp')
  request.r(i2277[4], i2277[5], 0, i2276, 'm_SelectOnDown')
  request.r(i2277[6], i2277[7], 0, i2276, 'm_SelectOnLeft')
  request.r(i2277[8], i2277[9], 0, i2276, 'm_SelectOnRight')
  return i2276
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i2278 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i2279 = data
  i2278.m_NormalColor = new pc.Color(i2279[0], i2279[1], i2279[2], i2279[3])
  i2278.m_HighlightedColor = new pc.Color(i2279[4], i2279[5], i2279[6], i2279[7])
  i2278.m_PressedColor = new pc.Color(i2279[8], i2279[9], i2279[10], i2279[11])
  i2278.m_SelectedColor = new pc.Color(i2279[12], i2279[13], i2279[14], i2279[15])
  i2278.m_DisabledColor = new pc.Color(i2279[16], i2279[17], i2279[18], i2279[19])
  i2278.m_ColorMultiplier = i2279[20]
  i2278.m_FadeDuration = i2279[21]
  return i2278
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i2280 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i2281 = data
  request.r(i2281[0], i2281[1], 0, i2280, 'm_HighlightedSprite')
  request.r(i2281[2], i2281[3], 0, i2280, 'm_PressedSprite')
  request.r(i2281[4], i2281[5], 0, i2280, 'm_SelectedSprite')
  request.r(i2281[6], i2281[7], 0, i2280, 'm_DisabledSprite')
  return i2280
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i2282 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i2283 = data
  i2282.m_NormalTrigger = i2283[0]
  i2282.m_HighlightedTrigger = i2283[1]
  i2282.m_PressedTrigger = i2283[2]
  i2282.m_SelectedTrigger = i2283[3]
  i2282.m_DisabledTrigger = i2283[4]
  return i2282
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i2284 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i2285 = data
  i2284.m_hasFontAssetChanged = !!i2285[0]
  request.r(i2285[1], i2285[2], 0, i2284, 'm_baseMaterial')
  i2284.m_maskOffset = new pc.Vec4( i2285[3], i2285[4], i2285[5], i2285[6] )
  i2284.m_text = i2285[7]
  i2284.m_isRightToLeft = !!i2285[8]
  request.r(i2285[9], i2285[10], 0, i2284, 'm_fontAsset')
  request.r(i2285[11], i2285[12], 0, i2284, 'm_sharedMaterial')
  var i2287 = i2285[13]
  var i2286 = []
  for(var i = 0; i < i2287.length; i += 2) {
  request.r(i2287[i + 0], i2287[i + 1], 2, i2286, '')
  }
  i2284.m_fontSharedMaterials = i2286
  request.r(i2285[14], i2285[15], 0, i2284, 'm_fontMaterial')
  var i2289 = i2285[16]
  var i2288 = []
  for(var i = 0; i < i2289.length; i += 2) {
  request.r(i2289[i + 0], i2289[i + 1], 2, i2288, '')
  }
  i2284.m_fontMaterials = i2288
  i2284.m_fontColor32 = UnityEngine.Color32.ConstructColor(i2285[17], i2285[18], i2285[19], i2285[20])
  i2284.m_fontColor = new pc.Color(i2285[21], i2285[22], i2285[23], i2285[24])
  i2284.m_enableVertexGradient = !!i2285[25]
  i2284.m_colorMode = i2285[26]
  i2284.m_fontColorGradient = request.d('TMPro.VertexGradient', i2285[27], i2284.m_fontColorGradient)
  request.r(i2285[28], i2285[29], 0, i2284, 'm_fontColorGradientPreset')
  request.r(i2285[30], i2285[31], 0, i2284, 'm_spriteAsset')
  i2284.m_tintAllSprites = !!i2285[32]
  request.r(i2285[33], i2285[34], 0, i2284, 'm_StyleSheet')
  i2284.m_TextStyleHashCode = i2285[35]
  i2284.m_overrideHtmlColors = !!i2285[36]
  i2284.m_faceColor = UnityEngine.Color32.ConstructColor(i2285[37], i2285[38], i2285[39], i2285[40])
  i2284.m_fontSize = i2285[41]
  i2284.m_fontSizeBase = i2285[42]
  i2284.m_fontWeight = i2285[43]
  i2284.m_enableAutoSizing = !!i2285[44]
  i2284.m_fontSizeMin = i2285[45]
  i2284.m_fontSizeMax = i2285[46]
  i2284.m_fontStyle = i2285[47]
  i2284.m_HorizontalAlignment = i2285[48]
  i2284.m_VerticalAlignment = i2285[49]
  i2284.m_textAlignment = i2285[50]
  i2284.m_characterSpacing = i2285[51]
  i2284.m_wordSpacing = i2285[52]
  i2284.m_lineSpacing = i2285[53]
  i2284.m_lineSpacingMax = i2285[54]
  i2284.m_paragraphSpacing = i2285[55]
  i2284.m_charWidthMaxAdj = i2285[56]
  i2284.m_TextWrappingMode = i2285[57]
  i2284.m_wordWrappingRatios = i2285[58]
  i2284.m_overflowMode = i2285[59]
  request.r(i2285[60], i2285[61], 0, i2284, 'm_linkedTextComponent')
  request.r(i2285[62], i2285[63], 0, i2284, 'parentLinkedComponent')
  i2284.m_enableKerning = !!i2285[64]
  var i2291 = i2285[65]
  var i2290 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i2291.length; i += 1) {
    i2290.add(i2291[i + 0]);
  }
  i2284.m_ActiveFontFeatures = i2290
  i2284.m_enableExtraPadding = !!i2285[66]
  i2284.checkPaddingRequired = !!i2285[67]
  i2284.m_isRichText = !!i2285[68]
  i2284.m_parseCtrlCharacters = !!i2285[69]
  i2284.m_isOrthographic = !!i2285[70]
  i2284.m_isCullingEnabled = !!i2285[71]
  i2284.m_horizontalMapping = i2285[72]
  i2284.m_verticalMapping = i2285[73]
  i2284.m_uvLineOffset = i2285[74]
  i2284.m_geometrySortingOrder = i2285[75]
  i2284.m_IsTextObjectScaleStatic = !!i2285[76]
  i2284.m_VertexBufferAutoSizeReduction = !!i2285[77]
  i2284.m_useMaxVisibleDescender = !!i2285[78]
  i2284.m_pageToDisplay = i2285[79]
  i2284.m_margin = new pc.Vec4( i2285[80], i2285[81], i2285[82], i2285[83] )
  i2284.m_isUsingLegacyAnimationComponent = !!i2285[84]
  i2284.m_isVolumetricText = !!i2285[85]
  request.r(i2285[86], i2285[87], 0, i2284, 'm_Material')
  i2284.m_EmojiFallbackSupport = !!i2285[88]
  i2284.m_Maskable = !!i2285[89]
  i2284.m_Color = new pc.Color(i2285[90], i2285[91], i2285[92], i2285[93])
  i2284.m_RaycastTarget = !!i2285[94]
  i2284.m_RaycastPadding = new pc.Vec4( i2285[95], i2285[96], i2285[97], i2285[98] )
  return i2284
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i2294 = root || request.c( 'TMPro.VertexGradient' )
  var i2295 = data
  i2294.topLeft = new pc.Color(i2295[0], i2295[1], i2295[2], i2295[3])
  i2294.topRight = new pc.Color(i2295[4], i2295[5], i2295[6], i2295[7])
  i2294.bottomLeft = new pc.Color(i2295[8], i2295[9], i2295[10], i2295[11])
  i2294.bottomRight = new pc.Color(i2295[12], i2295[13], i2295[14], i2295[15])
  return i2294
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i2298 = root || request.c( 'UnityEngine.UI.Mask' )
  var i2299 = data
  i2298.m_ShowMaskGraphic = !!i2299[0]
  return i2298
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i2300 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i2301 = data
  i2300.m_Alpha = i2301[0]
  i2300.m_Interactable = !!i2301[1]
  i2300.m_BlocksRaycasts = !!i2301[2]
  i2300.m_IgnoreParentGroups = !!i2301[3]
  i2300.enabled = !!i2301[4]
  return i2300
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i2302 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i2303 = data
  request.r(i2303[0], i2303[1], 0, i2302, 'clip')
  request.r(i2303[2], i2303[3], 0, i2302, 'outputAudioMixerGroup')
  i2302.playOnAwake = !!i2303[4]
  i2302.loop = !!i2303[5]
  i2302.time = i2303[6]
  i2302.volume = i2303[7]
  i2302.pitch = i2303[8]
  i2302.enabled = !!i2303[9]
  return i2302
}

Deserializers["MelonAd.WeaponInventoryPLA"] = function (request, data, root) {
  var i2304 = root || request.c( 'MelonAd.WeaponInventoryPLA' )
  var i2305 = data
  request.r(i2305[0], i2305[1], 0, i2304, 'BGTexture')
  request.r(i2305[2], i2305[3], 0, i2304, 'BGM')
  i2304.EndTime = i2305[4]
  request.r(i2305[5], i2305[6], 0, i2304, 'scaler')
  request.r(i2305[7], i2305[8], 0, i2304, 'background')
  request.r(i2305[9], i2305[10], 0, i2304, 'inventoryPanel')
  request.r(i2305[11], i2305[12], 0, i2304, 'header')
  request.r(i2305[13], i2305[14], 0, i2304, 'scroll')
  request.r(i2305[15], i2305[16], 0, i2304, 'viewport')
  request.r(i2305[17], i2305[18], 0, i2304, 'content')
  var i2307 = i2305[19]
  var i2306 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.RectTransform')))
  for(var i = 0; i < i2307.length; i += 2) {
  request.r(i2307[i + 0], i2307[i + 1], 1, i2306, '')
  }
  i2304.slots = i2306
  request.r(i2305[20], i2305[21], 0, i2304, 'tabInventory')
  request.r(i2305[22], i2305[23], 0, i2304, 'tabLab')
  request.r(i2305[24], i2305[25], 0, i2304, 'tabInventoryBg')
  request.r(i2305[26], i2305[27], 0, i2304, 'tabLabBg')
  request.r(i2305[28], i2305[29], 0, i2304, 'tabInventoryLabel')
  request.r(i2305[30], i2305[31], 0, i2304, 'tabLabLabel')
  request.r(i2305[32], i2305[33], 0, i2304, 'tabOnSprite')
  request.r(i2305[34], i2305[35], 0, i2304, 'tabOffSprite')
  i2304.tabOnText = new pc.Color(i2305[36], i2305[37], i2305[38], i2305[39])
  i2304.tabOffText = new pc.Color(i2305[40], i2305[41], i2305[42], i2305[43])
  i2304.startOnLab = !!i2305[44]
  request.r(i2305[45], i2305[46], 0, i2304, 'selectFrame')
  i2304.selectFrameOutset = i2305[47]
  request.r(i2305[48], i2305[49], 0, i2304, 'labContent')
  var i2309 = i2305[50]
  var i2308 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.RectTransform')))
  for(var i = 0; i < i2309.length; i += 2) {
  request.r(i2309[i + 0], i2309[i + 1], 1, i2308, '')
  }
  i2304.labItems = i2308
  var i2311 = i2305[51]
  var i2310 = new (System.Collections.Generic.List$1(Bridge.ns('System.Boolean')))
  for(var i = 0; i < i2311.length; i += 1) {
    i2310.add(!!i2311[i + 0]);
  }
  i2304.labIsHeader = i2310
  i2304.sectionHeaderHeight = i2305[52]
  request.r(i2305[53], i2305[54], 0, i2304, 'ctaArea')
  request.r(i2305[55], i2305[56], 0, i2304, 'title')
  request.r(i2305[57], i2305[58], 0, i2304, 'startButton')
  request.r(i2305[59], i2305[60], 0, i2304, 'startLabel')
  request.r(i2305[61], i2305[62], 0, i2304, 'bgmSource')
  request.r(i2305[63], i2305[64], 0, i2304, 'endcard')
  request.r(i2305[65], i2305[66], 0, i2304, 'endcardLogo')
  request.r(i2305[67], i2305[68], 0, i2304, 'endcardTitle')
  request.r(i2305[69], i2305[70], 0, i2304, 'endcardButton')
  request.r(i2305[71], i2305[72], 0, i2304, 'endcardButtonLabel')
  request.r(i2305[73], i2305[74], 0, i2304, 'endcardGroup')
  request.r(i2305[75], i2305[76], 0, i2304, 'safeRoot')
  i2304.minTopPortrait = i2305[77]
  i2304.minBottomPortrait = i2305[78]
  i2304.minSideLandscape = i2305[79]
  i2304.minBottomLandscape = i2305[80]
  i2304.targetCell = i2305[81]
  i2304.targetCellLandscape = i2305[82]
  i2304.gap = i2305[83]
  i2304.pad = i2305[84]
  i2304.nameHeight = i2305[85]
  i2304.minColumns = i2305[86]
  i2304.maxColumns = i2305[87]
  request.r(i2305[88], i2305[89], 0, i2304, 'hand')
  request.r(i2305[90], i2305[91], 0, i2304, 'handImage')
  i2304.handSwipeUp = !!i2305[92]
  i2304.hintDelay = i2305[93]
  i2304.idleRepeat = i2305[94]
  i2304.loopPause = i2305[95]
  i2304.hintDistance = i2305[96]
  var i2313 = i2305[97]
  var i2312 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.AudioSource')))
  for(var i = 0; i < i2313.length; i += 2) {
  request.r(i2313[i + 0], i2313[i + 1], 1, i2312, '')
  }
  i2304.sfxSources = i2312
  request.r(i2305[98], i2305[99], 0, i2304, 'clickSfx')
  request.r(i2305[100], i2305[101], 0, i2304, 'selectSfx')
  i2304.bgmVolume = i2305[102]
  i2304.sfxVolume = i2305[103]
  return i2304
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i2320 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i2321 = data
  i2320.ambientIntensity = i2321[0]
  i2320.reflectionIntensity = i2321[1]
  i2320.ambientMode = i2321[2]
  i2320.ambientLight = new pc.Color(i2321[3], i2321[4], i2321[5], i2321[6])
  i2320.ambientSkyColor = new pc.Color(i2321[7], i2321[8], i2321[9], i2321[10])
  i2320.ambientGroundColor = new pc.Color(i2321[11], i2321[12], i2321[13], i2321[14])
  i2320.ambientEquatorColor = new pc.Color(i2321[15], i2321[16], i2321[17], i2321[18])
  i2320.fogColor = new pc.Color(i2321[19], i2321[20], i2321[21], i2321[22])
  i2320.fogEndDistance = i2321[23]
  i2320.fogStartDistance = i2321[24]
  i2320.fogDensity = i2321[25]
  i2320.fog = !!i2321[26]
  request.r(i2321[27], i2321[28], 0, i2320, 'skybox')
  i2320.fogMode = i2321[29]
  var i2323 = i2321[30]
  var i2322 = []
  for(var i = 0; i < i2323.length; i += 1) {
    i2322.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i2323[i + 0]) );
  }
  i2320.lightmaps = i2322
  i2320.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i2321[31], i2320.lightProbes)
  i2320.lightmapsMode = i2321[32]
  i2320.mixedBakeMode = i2321[33]
  i2320.environmentLightingMode = i2321[34]
  i2320.ambientProbe = new pc.SphericalHarmonicsL2(i2321[35])
  request.r(i2321[36], i2321[37], 0, i2320, 'customReflection')
  request.r(i2321[38], i2321[39], 0, i2320, 'defaultReflection')
  i2320.defaultReflectionMode = i2321[40]
  i2320.defaultReflectionResolution = i2321[41]
  i2320.sunLightObjectId = i2321[42]
  i2320.pixelLightCount = i2321[43]
  i2320.defaultReflectionHDR = !!i2321[44]
  i2320.hasLightDataAsset = !!i2321[45]
  i2320.hasManualGenerate = !!i2321[46]
  return i2320
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i2326 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i2327 = data
  request.r(i2327[0], i2327[1], 0, i2326, 'lightmapColor')
  request.r(i2327[2], i2327[3], 0, i2326, 'lightmapDirection')
  request.r(i2327[4], i2327[5], 0, i2326, 'shadowMask')
  return i2326
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i2328 = root || new UnityEngine.LightProbes()
  var i2329 = data
  return i2328
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i2336 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i2337 = data
  var i2339 = i2337[0]
  var i2338 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i2339.length; i += 1) {
    i2338.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i2339[i + 0]));
  }
  i2336.ShaderCompilationErrors = i2338
  i2336.name = i2337[1]
  i2336.guid = i2337[2]
  var i2341 = i2337[3]
  var i2340 = []
  for(var i = 0; i < i2341.length; i += 1) {
    i2340.push( i2341[i + 0] );
  }
  i2336.shaderDefinedKeywords = i2340
  var i2343 = i2337[4]
  var i2342 = []
  for(var i = 0; i < i2343.length; i += 1) {
    i2342.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i2343[i + 0]) );
  }
  i2336.passes = i2342
  var i2345 = i2337[5]
  var i2344 = []
  for(var i = 0; i < i2345.length; i += 1) {
    i2344.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i2345[i + 0]) );
  }
  i2336.usePasses = i2344
  var i2347 = i2337[6]
  var i2346 = []
  for(var i = 0; i < i2347.length; i += 1) {
    i2346.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i2347[i + 0]) );
  }
  i2336.defaultParameterValues = i2346
  request.r(i2337[7], i2337[8], 0, i2336, 'unityFallbackShader')
  i2336.readDepth = !!i2337[9]
  i2336.hasDepthOnlyPass = !!i2337[10]
  i2336.isCreatedByShaderGraph = !!i2337[11]
  i2336.disableBatching = !!i2337[12]
  i2336.compiled = !!i2337[13]
  return i2336
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i2350 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i2351 = data
  i2350.shaderName = i2351[0]
  i2350.errorMessage = i2351[1]
  return i2350
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i2356 = root || new pc.UnityShaderPass()
  var i2357 = data
  i2356.id = i2357[0]
  i2356.subShaderIndex = i2357[1]
  i2356.name = i2357[2]
  i2356.passType = i2357[3]
  i2356.grabPassTextureName = i2357[4]
  i2356.usePass = !!i2357[5]
  i2356.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2357[6], i2356.zTest)
  i2356.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2357[7], i2356.zWrite)
  i2356.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2357[8], i2356.culling)
  i2356.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i2357[9], i2356.blending)
  i2356.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i2357[10], i2356.alphaBlending)
  i2356.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2357[11], i2356.colorWriteMask)
  i2356.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2357[12], i2356.offsetUnits)
  i2356.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2357[13], i2356.offsetFactor)
  i2356.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2357[14], i2356.stencilRef)
  i2356.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2357[15], i2356.stencilReadMask)
  i2356.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2357[16], i2356.stencilWriteMask)
  i2356.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2357[17], i2356.stencilOp)
  i2356.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2357[18], i2356.stencilOpFront)
  i2356.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2357[19], i2356.stencilOpBack)
  var i2359 = i2357[20]
  var i2358 = []
  for(var i = 0; i < i2359.length; i += 1) {
    i2358.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i2359[i + 0]) );
  }
  i2356.tags = i2358
  var i2361 = i2357[21]
  var i2360 = []
  for(var i = 0; i < i2361.length; i += 1) {
    i2360.push( i2361[i + 0] );
  }
  i2356.passDefinedKeywords = i2360
  var i2363 = i2357[22]
  var i2362 = []
  for(var i = 0; i < i2363.length; i += 1) {
    i2362.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i2363[i + 0]) );
  }
  i2356.passDefinedKeywordGroups = i2362
  var i2365 = i2357[23]
  var i2364 = []
  for(var i = 0; i < i2365.length; i += 1) {
    i2364.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i2365[i + 0]) );
  }
  i2356.variants = i2364
  var i2367 = i2357[24]
  var i2366 = []
  for(var i = 0; i < i2367.length; i += 1) {
    i2366.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i2367[i + 0]) );
  }
  i2356.excludedVariants = i2366
  i2356.hasDepthReader = !!i2357[25]
  return i2356
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i2368 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i2369 = data
  i2368.val = i2369[0]
  i2368.name = i2369[1]
  return i2368
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i2370 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i2371 = data
  i2370.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2371[0], i2370.src)
  i2370.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2371[1], i2370.dst)
  i2370.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2371[2], i2370.op)
  return i2370
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i2372 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i2373 = data
  i2372.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2373[0], i2372.pass)
  i2372.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2373[1], i2372.fail)
  i2372.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2373[2], i2372.zFail)
  i2372.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2373[3], i2372.comp)
  return i2372
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i2376 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i2377 = data
  i2376.name = i2377[0]
  i2376.value = i2377[1]
  return i2376
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i2380 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i2381 = data
  var i2383 = i2381[0]
  var i2382 = []
  for(var i = 0; i < i2383.length; i += 1) {
    i2382.push( i2383[i + 0] );
  }
  i2380.keywords = i2382
  i2380.hasDiscard = !!i2381[1]
  return i2380
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i2386 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i2387 = data
  i2386.passId = i2387[0]
  i2386.subShaderIndex = i2387[1]
  var i2389 = i2387[2]
  var i2388 = []
  for(var i = 0; i < i2389.length; i += 1) {
    i2388.push( i2389[i + 0] );
  }
  i2386.keywords = i2388
  i2386.vertexProgram = i2387[3]
  i2386.fragmentProgram = i2387[4]
  i2386.exportedForWebGl2 = !!i2387[5]
  i2386.readDepth = !!i2387[6]
  return i2386
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i2392 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i2393 = data
  request.r(i2393[0], i2393[1], 0, i2392, 'shader')
  i2392.pass = i2393[2]
  return i2392
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i2396 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i2397 = data
  i2396.name = i2397[0]
  i2396.type = i2397[1]
  i2396.value = new pc.Vec4( i2397[2], i2397[3], i2397[4], i2397[5] )
  i2396.textureValue = i2397[6]
  i2396.shaderPropertyFlag = i2397[7]
  return i2396
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i2398 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i2399 = data
  i2398.name = i2399[0]
  request.r(i2399[1], i2399[2], 0, i2398, 'texture')
  i2398.aabb = i2399[3]
  i2398.vertices = i2399[4]
  i2398.triangles = i2399[5]
  i2398.textureRect = UnityEngine.Rect.MinMaxRect(i2399[6], i2399[7], i2399[8], i2399[9])
  i2398.packedRect = UnityEngine.Rect.MinMaxRect(i2399[10], i2399[11], i2399[12], i2399[13])
  i2398.border = new pc.Vec4( i2399[14], i2399[15], i2399[16], i2399[17] )
  i2398.transparency = i2399[18]
  i2398.bounds = i2399[19]
  i2398.pixelsPerUnit = i2399[20]
  i2398.textureWidth = i2399[21]
  i2398.textureHeight = i2399[22]
  i2398.nativeSize = new pc.Vec2( i2399[23], i2399[24] )
  i2398.pivot = new pc.Vec2( i2399[25], i2399[26] )
  i2398.textureRectOffset = new pc.Vec2( i2399[27], i2399[28] )
  return i2398
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i2400 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i2401 = data
  i2400.name = i2401[0]
  return i2400
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i2402 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i2403 = data
  i2402.name = i2403[0]
  i2402.ascent = i2403[1]
  i2402.originalLineHeight = i2403[2]
  i2402.fontSize = i2403[3]
  var i2405 = i2403[4]
  var i2404 = []
  for(var i = 0; i < i2405.length; i += 1) {
    i2404.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i2405[i + 0]) );
  }
  i2402.characterInfo = i2404
  request.r(i2403[5], i2403[6], 0, i2402, 'texture')
  i2402.originalFontSize = i2403[7]
  return i2402
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i2408 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i2409 = data
  i2408.index = i2409[0]
  i2408.advance = i2409[1]
  i2408.bearing = i2409[2]
  i2408.glyphWidth = i2409[3]
  i2408.glyphHeight = i2409[4]
  i2408.minX = i2409[5]
  i2408.maxX = i2409[6]
  i2408.minY = i2409[7]
  i2408.maxY = i2409[8]
  i2408.uvBottomLeftX = i2409[9]
  i2408.uvBottomLeftY = i2409[10]
  i2408.uvBottomRightX = i2409[11]
  i2408.uvBottomRightY = i2409[12]
  i2408.uvTopLeftX = i2409[13]
  i2408.uvTopLeftY = i2409[14]
  i2408.uvTopRightX = i2409[15]
  i2408.uvTopRightY = i2409[16]
  return i2408
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i2410 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i2411 = data
  i2410.name = i2411[0]
  i2410.bytes64 = i2411[1]
  i2410.data = i2411[2]
  return i2410
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i2412 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i2413 = data
  i2412.normalStyle = i2413[0]
  i2412.normalSpacingOffset = i2413[1]
  i2412.boldStyle = i2413[2]
  i2412.boldSpacing = i2413[3]
  i2412.italicStyle = i2413[4]
  i2412.tabSize = i2413[5]
  request.r(i2413[6], i2413[7], 0, i2412, 'atlas')
  i2412.m_SourceFontFileGUID = i2413[8]
  i2412.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i2413[9], i2412.m_CreationSettings)
  request.r(i2413[10], i2413[11], 0, i2412, 'm_SourceFontFile')
  i2412.m_SourceFontFilePath = i2413[12]
  i2412.m_AtlasPopulationMode = i2413[13]
  i2412.InternalDynamicOS = !!i2413[14]
  var i2415 = i2413[15]
  var i2414 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i2415.length; i += 1) {
    i2414.add(request.d('UnityEngine.TextCore.Glyph', i2415[i + 0]));
  }
  i2412.m_GlyphTable = i2414
  var i2417 = i2413[16]
  var i2416 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i2417.length; i += 1) {
    i2416.add(request.d('TMPro.TMP_Character', i2417[i + 0]));
  }
  i2412.m_CharacterTable = i2416
  var i2419 = i2413[17]
  var i2418 = []
  for(var i = 0; i < i2419.length; i += 2) {
  request.r(i2419[i + 0], i2419[i + 1], 2, i2418, '')
  }
  i2412.m_AtlasTextures = i2418
  i2412.m_AtlasTextureIndex = i2413[18]
  i2412.m_IsMultiAtlasTexturesEnabled = !!i2413[19]
  i2412.m_GetFontFeatures = !!i2413[20]
  i2412.m_ClearDynamicDataOnBuild = !!i2413[21]
  i2412.m_AtlasWidth = i2413[22]
  i2412.m_AtlasHeight = i2413[23]
  i2412.m_AtlasPadding = i2413[24]
  i2412.m_AtlasRenderMode = i2413[25]
  var i2421 = i2413[26]
  var i2420 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i2421.length; i += 1) {
    i2420.add(request.d('UnityEngine.TextCore.GlyphRect', i2421[i + 0]));
  }
  i2412.m_UsedGlyphRects = i2420
  var i2423 = i2413[27]
  var i2422 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i2423.length; i += 1) {
    i2422.add(request.d('UnityEngine.TextCore.GlyphRect', i2423[i + 0]));
  }
  i2412.m_FreeGlyphRects = i2422
  i2412.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i2413[28], i2412.m_FontFeatureTable)
  i2412.m_ShouldReimportFontFeatures = !!i2413[29]
  var i2425 = i2413[30]
  var i2424 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i2425.length; i += 2) {
  request.r(i2425[i + 0], i2425[i + 1], 1, i2424, '')
  }
  i2412.m_FallbackFontAssetTable = i2424
  var i2427 = i2413[31]
  var i2426 = []
  for(var i = 0; i < i2427.length; i += 1) {
    i2426.push( request.d('TMPro.TMP_FontWeightPair', i2427[i + 0]) );
  }
  i2412.m_FontWeightTable = i2426
  var i2429 = i2413[32]
  var i2428 = []
  for(var i = 0; i < i2429.length; i += 1) {
    i2428.push( request.d('TMPro.TMP_FontWeightPair', i2429[i + 0]) );
  }
  i2412.fontWeights = i2428
  i2412.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i2413[33], i2412.m_fontInfo)
  var i2431 = i2413[34]
  var i2430 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i2431.length; i += 1) {
    i2430.add(request.d('TMPro.TMP_Glyph', i2431[i + 0]));
  }
  i2412.m_glyphInfoList = i2430
  i2412.m_KerningTable = request.d('TMPro.KerningTable', i2413[35], i2412.m_KerningTable)
  var i2433 = i2413[36]
  var i2432 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i2433.length; i += 2) {
  request.r(i2433[i + 0], i2433[i + 1], 1, i2432, '')
  }
  i2412.fallbackFontAssets = i2432
  i2412.m_Version = i2413[37]
  i2412.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i2413[38], i2412.m_FaceInfo)
  request.r(i2413[39], i2413[40], 0, i2412, 'm_Material')
  return i2412
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i2434 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i2435 = data
  i2434.sourceFontFileName = i2435[0]
  i2434.sourceFontFileGUID = i2435[1]
  i2434.faceIndex = i2435[2]
  i2434.pointSizeSamplingMode = i2435[3]
  i2434.pointSize = i2435[4]
  i2434.padding = i2435[5]
  i2434.paddingMode = i2435[6]
  i2434.packingMode = i2435[7]
  i2434.atlasWidth = i2435[8]
  i2434.atlasHeight = i2435[9]
  i2434.characterSetSelectionMode = i2435[10]
  i2434.characterSequence = i2435[11]
  i2434.referencedFontAssetGUID = i2435[12]
  i2434.referencedTextAssetGUID = i2435[13]
  i2434.fontStyle = i2435[14]
  i2434.fontStyleModifier = i2435[15]
  i2434.renderMode = i2435[16]
  i2434.includeFontFeatures = !!i2435[17]
  return i2434
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i2438 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i2439 = data
  i2438.m_Index = i2439[0]
  i2438.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i2439[1], i2438.m_Metrics)
  i2438.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i2439[2], i2438.m_GlyphRect)
  i2438.m_Scale = i2439[3]
  i2438.m_AtlasIndex = i2439[4]
  i2438.m_ClassDefinitionType = i2439[5]
  return i2438
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i2440 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i2441 = data
  i2440.m_Width = i2441[0]
  i2440.m_Height = i2441[1]
  i2440.m_HorizontalBearingX = i2441[2]
  i2440.m_HorizontalBearingY = i2441[3]
  i2440.m_HorizontalAdvance = i2441[4]
  return i2440
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i2442 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i2443 = data
  i2442.m_X = i2443[0]
  i2442.m_Y = i2443[1]
  i2442.m_Width = i2443[2]
  i2442.m_Height = i2443[3]
  return i2442
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i2446 = root || request.c( 'TMPro.TMP_Character' )
  var i2447 = data
  i2446.m_ElementType = i2447[0]
  i2446.m_Unicode = i2447[1]
  i2446.m_GlyphIndex = i2447[2]
  i2446.m_Scale = i2447[3]
  return i2446
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i2452 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i2453 = data
  var i2455 = i2453[0]
  var i2454 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i2455.length; i += 1) {
    i2454.add(request.d('TMPro.MultipleSubstitutionRecord', i2455[i + 0]));
  }
  i2452.m_MultipleSubstitutionRecords = i2454
  var i2457 = i2453[1]
  var i2456 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i2457.length; i += 1) {
    i2456.add(request.d('TMPro.LigatureSubstitutionRecord', i2457[i + 0]));
  }
  i2452.m_LigatureSubstitutionRecords = i2456
  var i2459 = i2453[2]
  var i2458 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i2459.length; i += 1) {
    i2458.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i2459[i + 0]));
  }
  i2452.m_GlyphPairAdjustmentRecords = i2458
  var i2461 = i2453[3]
  var i2460 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i2461.length; i += 1) {
    i2460.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i2461[i + 0]));
  }
  i2452.m_MarkToBaseAdjustmentRecords = i2460
  var i2463 = i2453[4]
  var i2462 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i2463.length; i += 1) {
    i2462.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i2463[i + 0]));
  }
  i2452.m_MarkToMarkAdjustmentRecords = i2462
  return i2452
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i2466 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i2467 = data
  i2466.m_TargetGlyphID = i2467[0]
  i2466.m_SubstituteGlyphIDs = i2467[1]
  return i2466
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i2470 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i2471 = data
  i2470.m_ComponentGlyphIDs = i2471[0]
  i2470.m_LigatureGlyphID = i2471[1]
  return i2470
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i2474 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i2475 = data
  i2474.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i2475[0], i2474.m_FirstAdjustmentRecord)
  i2474.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i2475[1], i2474.m_SecondAdjustmentRecord)
  i2474.m_FeatureLookupFlags = i2475[2]
  return i2474
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i2478 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i2479 = data
  i2478.m_BaseGlyphID = i2479[0]
  i2478.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i2479[1], i2478.m_BaseGlyphAnchorPoint)
  i2478.m_MarkGlyphID = i2479[2]
  i2478.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i2479[3], i2478.m_MarkPositionAdjustment)
  return i2478
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i2482 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i2483 = data
  i2482.m_BaseMarkGlyphID = i2483[0]
  i2482.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i2483[1], i2482.m_BaseMarkGlyphAnchorPoint)
  i2482.m_CombiningMarkGlyphID = i2483[2]
  i2482.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i2483[3], i2482.m_CombiningMarkPositionAdjustment)
  return i2482
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i2488 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i2489 = data
  request.r(i2489[0], i2489[1], 0, i2488, 'regularTypeface')
  request.r(i2489[2], i2489[3], 0, i2488, 'italicTypeface')
  return i2488
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i2490 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i2491 = data
  i2490.Name = i2491[0]
  i2490.PointSize = i2491[1]
  i2490.Scale = i2491[2]
  i2490.CharacterCount = i2491[3]
  i2490.LineHeight = i2491[4]
  i2490.Baseline = i2491[5]
  i2490.Ascender = i2491[6]
  i2490.CapHeight = i2491[7]
  i2490.Descender = i2491[8]
  i2490.CenterLine = i2491[9]
  i2490.SuperscriptOffset = i2491[10]
  i2490.SubscriptOffset = i2491[11]
  i2490.SubSize = i2491[12]
  i2490.Underline = i2491[13]
  i2490.UnderlineThickness = i2491[14]
  i2490.strikethrough = i2491[15]
  i2490.strikethroughThickness = i2491[16]
  i2490.TabWidth = i2491[17]
  i2490.Padding = i2491[18]
  i2490.AtlasWidth = i2491[19]
  i2490.AtlasHeight = i2491[20]
  return i2490
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i2494 = root || request.c( 'TMPro.TMP_Glyph' )
  var i2495 = data
  i2494.id = i2495[0]
  i2494.x = i2495[1]
  i2494.y = i2495[2]
  i2494.width = i2495[3]
  i2494.height = i2495[4]
  i2494.xOffset = i2495[5]
  i2494.yOffset = i2495[6]
  i2494.xAdvance = i2495[7]
  i2494.scale = i2495[8]
  return i2494
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i2496 = root || request.c( 'TMPro.KerningTable' )
  var i2497 = data
  var i2499 = i2497[0]
  var i2498 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i2499.length; i += 1) {
    i2498.add(request.d('TMPro.KerningPair', i2499[i + 0]));
  }
  i2496.kerningPairs = i2498
  return i2496
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i2502 = root || request.c( 'TMPro.KerningPair' )
  var i2503 = data
  i2502.xOffset = i2503[0]
  i2502.m_FirstGlyph = i2503[1]
  i2502.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i2503[2], i2502.m_FirstGlyphAdjustments)
  i2502.m_SecondGlyph = i2503[3]
  i2502.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i2503[4], i2502.m_SecondGlyphAdjustments)
  i2502.m_IgnoreSpacingAdjustments = !!i2503[5]
  return i2502
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i2504 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i2505 = data
  i2504.m_FaceIndex = i2505[0]
  i2504.m_FamilyName = i2505[1]
  i2504.m_StyleName = i2505[2]
  i2504.m_PointSize = i2505[3]
  i2504.m_Scale = i2505[4]
  i2504.m_UnitsPerEM = i2505[5]
  i2504.m_LineHeight = i2505[6]
  i2504.m_AscentLine = i2505[7]
  i2504.m_CapLine = i2505[8]
  i2504.m_MeanLine = i2505[9]
  i2504.m_Baseline = i2505[10]
  i2504.m_DescentLine = i2505[11]
  i2504.m_SuperscriptOffset = i2505[12]
  i2504.m_SuperscriptSize = i2505[13]
  i2504.m_SubscriptOffset = i2505[14]
  i2504.m_SubscriptSize = i2505[15]
  i2504.m_UnderlineOffset = i2505[16]
  i2504.m_UnderlineThickness = i2505[17]
  i2504.m_StrikethroughOffset = i2505[18]
  i2504.m_StrikethroughThickness = i2505[19]
  i2504.m_TabWidth = i2505[20]
  return i2504
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i2506 = root || request.c( 'TMPro.TMP_Settings' )
  var i2507 = data
  i2506.assetVersion = i2507[0]
  i2506.m_TextWrappingMode = i2507[1]
  i2506.m_enableKerning = !!i2507[2]
  var i2509 = i2507[3]
  var i2508 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i2509.length; i += 1) {
    i2508.add(i2509[i + 0]);
  }
  i2506.m_ActiveFontFeatures = i2508
  i2506.m_enableExtraPadding = !!i2507[4]
  i2506.m_enableTintAllSprites = !!i2507[5]
  i2506.m_enableParseEscapeCharacters = !!i2507[6]
  i2506.m_EnableRaycastTarget = !!i2507[7]
  i2506.m_GetFontFeaturesAtRuntime = !!i2507[8]
  i2506.m_missingGlyphCharacter = i2507[9]
  i2506.m_ClearDynamicDataOnBuild = !!i2507[10]
  i2506.m_warningsDisabled = !!i2507[11]
  request.r(i2507[12], i2507[13], 0, i2506, 'm_defaultFontAsset')
  i2506.m_defaultFontAssetPath = i2507[14]
  i2506.m_defaultFontSize = i2507[15]
  i2506.m_defaultAutoSizeMinRatio = i2507[16]
  i2506.m_defaultAutoSizeMaxRatio = i2507[17]
  i2506.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i2507[18], i2507[19] )
  i2506.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i2507[20], i2507[21] )
  i2506.m_autoSizeTextContainer = !!i2507[22]
  i2506.m_IsTextObjectScaleStatic = !!i2507[23]
  var i2511 = i2507[24]
  var i2510 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i2511.length; i += 2) {
  request.r(i2511[i + 0], i2511[i + 1], 1, i2510, '')
  }
  i2506.m_fallbackFontAssets = i2510
  i2506.m_matchMaterialPreset = !!i2507[25]
  i2506.m_HideSubTextObjects = !!i2507[26]
  request.r(i2507[27], i2507[28], 0, i2506, 'm_defaultSpriteAsset')
  i2506.m_defaultSpriteAssetPath = i2507[29]
  i2506.m_enableEmojiSupport = !!i2507[30]
  i2506.m_MissingCharacterSpriteUnicode = i2507[31]
  var i2513 = i2507[32]
  var i2512 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i2513.length; i += 2) {
  request.r(i2513[i + 0], i2513[i + 1], 1, i2512, '')
  }
  i2506.m_EmojiFallbackTextAssets = i2512
  i2506.m_defaultColorGradientPresetsPath = i2507[33]
  request.r(i2507[34], i2507[35], 0, i2506, 'm_defaultStyleSheet')
  i2506.m_StyleSheetsResourcePath = i2507[36]
  request.r(i2507[37], i2507[38], 0, i2506, 'm_leadingCharacters')
  request.r(i2507[39], i2507[40], 0, i2506, 'm_followingCharacters')
  i2506.m_UseModernHangulLineBreakingRules = !!i2507[41]
  return i2506
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i2516 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i2517 = data
  i2516.m_GlyphIndex = i2517[0]
  i2516.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i2517[1], i2516.m_GlyphValueRecord)
  return i2516
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i2518 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i2519 = data
  i2518.m_XPlacement = i2519[0]
  i2518.m_YPlacement = i2519[1]
  i2518.m_XAdvance = i2519[2]
  i2518.m_YAdvance = i2519[3]
  return i2518
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i2520 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i2521 = data
  request.r(i2521[0], i2521[1], 0, i2520, 'spriteSheet')
  var i2523 = i2521[2]
  var i2522 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i2523.length; i += 1) {
    i2522.add(request.d('TMPro.TMP_Sprite', i2523[i + 0]));
  }
  i2520.spriteInfoList = i2522
  var i2525 = i2521[3]
  var i2524 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i2525.length; i += 2) {
  request.r(i2525[i + 0], i2525[i + 1], 1, i2524, '')
  }
  i2520.fallbackSpriteAssets = i2524
  var i2527 = i2521[4]
  var i2526 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i2527.length; i += 1) {
    i2526.add(request.d('TMPro.TMP_SpriteCharacter', i2527[i + 0]));
  }
  i2520.m_SpriteCharacterTable = i2526
  var i2529 = i2521[5]
  var i2528 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i2529.length; i += 1) {
    i2528.add(request.d('TMPro.TMP_SpriteGlyph', i2529[i + 0]));
  }
  i2520.m_GlyphTable = i2528
  i2520.m_Version = i2521[6]
  i2520.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i2521[7], i2520.m_FaceInfo)
  request.r(i2521[8], i2521[9], 0, i2520, 'm_Material')
  return i2520
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i2532 = root || request.c( 'TMPro.TMP_Sprite' )
  var i2533 = data
  i2532.name = i2533[0]
  i2532.hashCode = i2533[1]
  i2532.unicode = i2533[2]
  i2532.pivot = new pc.Vec2( i2533[3], i2533[4] )
  request.r(i2533[5], i2533[6], 0, i2532, 'sprite')
  i2532.id = i2533[7]
  i2532.x = i2533[8]
  i2532.y = i2533[9]
  i2532.width = i2533[10]
  i2532.height = i2533[11]
  i2532.xOffset = i2533[12]
  i2532.yOffset = i2533[13]
  i2532.xAdvance = i2533[14]
  i2532.scale = i2533[15]
  return i2532
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i2538 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i2539 = data
  i2538.m_Name = i2539[0]
  i2538.m_ElementType = i2539[1]
  i2538.m_Unicode = i2539[2]
  i2538.m_GlyphIndex = i2539[3]
  i2538.m_Scale = i2539[4]
  return i2538
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i2542 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i2543 = data
  request.r(i2543[0], i2543[1], 0, i2542, 'sprite')
  i2542.m_Index = i2543[2]
  i2542.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i2543[3], i2542.m_Metrics)
  i2542.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i2543[4], i2542.m_GlyphRect)
  i2542.m_Scale = i2543[5]
  i2542.m_AtlasIndex = i2543[6]
  i2542.m_ClassDefinitionType = i2543[7]
  return i2542
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i2544 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i2545 = data
  var i2547 = i2545[0]
  var i2546 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i2547.length; i += 1) {
    i2546.add(request.d('TMPro.TMP_Style', i2547[i + 0]));
  }
  i2544.m_StyleList = i2546
  return i2544
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i2550 = root || request.c( 'TMPro.TMP_Style' )
  var i2551 = data
  i2550.m_Name = i2551[0]
  i2550.m_HashCode = i2551[1]
  i2550.m_OpeningDefinition = i2551[2]
  i2550.m_ClosingDefinition = i2551[3]
  i2550.m_OpeningTagArray = i2551[4]
  i2550.m_ClosingTagArray = i2551[5]
  return i2550
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i2552 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i2553 = data
  var i2555 = i2553[0]
  var i2554 = []
  for(var i = 0; i < i2555.length; i += 1) {
    i2554.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i2555[i + 0]) );
  }
  i2552.files = i2554
  i2552.componentToPrefabIds = i2553[1]
  return i2552
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i2558 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i2559 = data
  i2558.path = i2559[0]
  request.r(i2559[1], i2559[2], 0, i2558, 'unityObject')
  return i2558
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i2560 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i2561 = data
  var i2563 = i2561[0]
  var i2562 = []
  for(var i = 0; i < i2563.length; i += 1) {
    i2562.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i2563[i + 0]) );
  }
  i2560.scriptsExecutionOrder = i2562
  var i2565 = i2561[1]
  var i2564 = []
  for(var i = 0; i < i2565.length; i += 1) {
    i2564.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i2565[i + 0]) );
  }
  i2560.sortingLayers = i2564
  var i2567 = i2561[2]
  var i2566 = []
  for(var i = 0; i < i2567.length; i += 1) {
    i2566.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i2567[i + 0]) );
  }
  i2560.cullingLayers = i2566
  i2560.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i2561[3], i2560.timeSettings)
  i2560.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i2561[4], i2560.physicsSettings)
  i2560.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i2561[5], i2560.physics2DSettings)
  i2560.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i2561[6], i2560.qualitySettings)
  i2560.enableRealtimeShadows = !!i2561[7]
  i2560.enableAutoInstancing = !!i2561[8]
  i2560.enableStaticBatching = !!i2561[9]
  i2560.enableDynamicBatching = !!i2561[10]
  i2560.usePreservativeDynamicBatching = !!i2561[11]
  i2560.lightmapEncodingQuality = i2561[12]
  i2560.desiredColorSpace = i2561[13]
  var i2569 = i2561[14]
  var i2568 = []
  for(var i = 0; i < i2569.length; i += 1) {
    i2568.push( i2569[i + 0] );
  }
  i2560.allTags = i2568
  return i2560
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i2572 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i2573 = data
  i2572.name = i2573[0]
  i2572.value = i2573[1]
  return i2572
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i2576 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i2577 = data
  i2576.id = i2577[0]
  i2576.name = i2577[1]
  i2576.value = i2577[2]
  return i2576
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i2580 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i2581 = data
  i2580.id = i2581[0]
  i2580.name = i2581[1]
  return i2580
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i2582 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i2583 = data
  i2582.fixedDeltaTime = i2583[0]
  i2582.maximumDeltaTime = i2583[1]
  i2582.timeScale = i2583[2]
  i2582.maximumParticleTimestep = i2583[3]
  return i2582
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i2584 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i2585 = data
  i2584.gravity = new pc.Vec3( i2585[0], i2585[1], i2585[2] )
  i2584.defaultSolverIterations = i2585[3]
  i2584.bounceThreshold = i2585[4]
  i2584.autoSyncTransforms = !!i2585[5]
  i2584.autoSimulation = !!i2585[6]
  var i2587 = i2585[7]
  var i2586 = []
  for(var i = 0; i < i2587.length; i += 1) {
    i2586.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i2587[i + 0]) );
  }
  i2584.collisionMatrix = i2586
  return i2584
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i2590 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i2591 = data
  i2590.enabled = !!i2591[0]
  i2590.layerId = i2591[1]
  i2590.otherLayerId = i2591[2]
  return i2590
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i2592 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i2593 = data
  request.r(i2593[0], i2593[1], 0, i2592, 'material')
  i2592.gravity = new pc.Vec2( i2593[2], i2593[3] )
  i2592.positionIterations = i2593[4]
  i2592.velocityIterations = i2593[5]
  i2592.velocityThreshold = i2593[6]
  i2592.maxLinearCorrection = i2593[7]
  i2592.maxAngularCorrection = i2593[8]
  i2592.maxTranslationSpeed = i2593[9]
  i2592.maxRotationSpeed = i2593[10]
  i2592.baumgarteScale = i2593[11]
  i2592.baumgarteTOIScale = i2593[12]
  i2592.timeToSleep = i2593[13]
  i2592.linearSleepTolerance = i2593[14]
  i2592.angularSleepTolerance = i2593[15]
  i2592.defaultContactOffset = i2593[16]
  i2592.autoSimulation = !!i2593[17]
  i2592.queriesHitTriggers = !!i2593[18]
  i2592.queriesStartInColliders = !!i2593[19]
  i2592.callbacksOnDisable = !!i2593[20]
  i2592.reuseCollisionCallbacks = !!i2593[21]
  i2592.autoSyncTransforms = !!i2593[22]
  var i2595 = i2593[23]
  var i2594 = []
  for(var i = 0; i < i2595.length; i += 1) {
    i2594.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i2595[i + 0]) );
  }
  i2592.collisionMatrix = i2594
  return i2592
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i2598 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i2599 = data
  i2598.enabled = !!i2599[0]
  i2598.layerId = i2599[1]
  i2598.otherLayerId = i2599[2]
  return i2598
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i2600 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i2601 = data
  var i2603 = i2601[0]
  var i2602 = []
  for(var i = 0; i < i2603.length; i += 1) {
    i2602.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i2603[i + 0]) );
  }
  i2600.qualityLevels = i2602
  var i2605 = i2601[1]
  var i2604 = []
  for(var i = 0; i < i2605.length; i += 1) {
    i2604.push( i2605[i + 0] );
  }
  i2600.names = i2604
  i2600.shadows = i2601[2]
  i2600.anisotropicFiltering = i2601[3]
  i2600.antiAliasing = i2601[4]
  i2600.lodBias = i2601[5]
  i2600.shadowCascades = i2601[6]
  i2600.shadowDistance = i2601[7]
  i2600.shadowmaskMode = i2601[8]
  i2600.shadowProjection = i2601[9]
  i2600.shadowResolution = i2601[10]
  i2600.softParticles = !!i2601[11]
  i2600.softVegetation = !!i2601[12]
  i2600.activeColorSpace = i2601[13]
  i2600.desiredColorSpace = i2601[14]
  i2600.masterTextureLimit = i2601[15]
  i2600.maxQueuedFrames = i2601[16]
  i2600.particleRaycastBudget = i2601[17]
  i2600.pixelLightCount = i2601[18]
  i2600.realtimeReflectionProbes = !!i2601[19]
  i2600.shadowCascade2Split = i2601[20]
  i2600.shadowCascade4Split = new pc.Vec3( i2601[21], i2601[22], i2601[23] )
  i2600.streamingMipmapsActive = !!i2601[24]
  i2600.vSyncCount = i2601[25]
  i2600.asyncUploadBufferSize = i2601[26]
  i2600.asyncUploadTimeSlice = i2601[27]
  i2600.billboardsFaceCameraPosition = !!i2601[28]
  i2600.shadowNearPlaneOffset = i2601[29]
  i2600.streamingMipmapsMemoryBudget = i2601[30]
  i2600.maximumLODLevel = i2601[31]
  i2600.streamingMipmapsAddAllCameras = !!i2601[32]
  i2600.streamingMipmapsMaxLevelReduction = i2601[33]
  i2600.streamingMipmapsRenderersPerFrame = i2601[34]
  i2600.resolutionScalingFixedDPIFactor = i2601[35]
  i2600.streamingMipmapsMaxFileIORequests = i2601[36]
  i2600.currentQualityLevel = i2601[37]
  return i2600
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i2608 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i2609 = data
  request.r(i2609[0], i2609[1], 0, i2608, 'm_ObjectArgument')
  i2608.m_ObjectArgumentAssemblyTypeName = i2609[2]
  i2608.m_IntArgument = i2609[3]
  i2608.m_FloatArgument = i2609[4]
  i2608.m_StringArgument = i2609[5]
  i2608.m_BoolArgument = !!i2609[6]
  return i2608
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i2610 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i2611 = data
  i2610.m_XCoordinate = i2611[0]
  i2610.m_YCoordinate = i2611[1]
  return i2610
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i2612 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i2613 = data
  i2612.m_XPositionAdjustment = i2613[0]
  i2612.m_YPositionAdjustment = i2613[1]
  return i2612
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i2614 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i2615 = data
  i2614.xPlacement = i2615[0]
  i2614.yPlacement = i2615[1]
  i2614.xAdvance = i2615[2]
  i2614.yAdvance = i2615[3]
  return i2614
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.CanvasGroup":{"m_Alpha":0,"m_Interactable":1,"m_BlocksRaycasts":2,"m_IgnoreParentGroups":3,"enabled":4},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"31":[32],"33":[32],"34":[32],"35":[32],"36":[32],"37":[32],"38":[39],"40":[2],"41":[42],"43":[42],"44":[42],"45":[42],"46":[42],"47":[42],"48":[49],"50":[49],"51":[49],"52":[49],"53":[49],"54":[49],"55":[49],"56":[49],"57":[49],"58":[49],"59":[49],"60":[49],"61":[49],"62":[2],"63":[64],"65":[66],"67":[66],"8":[7],"68":[2],"69":[13],"70":[71],"72":[2],"73":[74],"75":[5],"76":[8],"77":[7],"78":[64,7],"17":[7,11],"79":[7],"80":[11,7],"81":[64],"82":[11,7],"83":[7],"84":[85],"86":[85],"87":[85],"88":[7],"89":[7],"10":[8],"13":[11,7],"90":[7],"9":[8],"91":[7],"92":[7],"93":[7],"94":[7],"95":[7],"96":[7],"97":[7],"20":[7],"98":[7],"12":[11,7],"99":[7],"100":[7],"15":[7],"101":[7],"102":[11,7],"103":[7],"104":[5],"105":[5],"6":[5],"106":[5],"107":[2],"108":[2]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.RawImage","UnityEngine.UI.Image","UnityEngine.Sprite","UnityEngine.UI.ScrollRect","UnityEngine.UI.Button","TMPro.TextMeshProUGUI","TMPro.TMP_FontAsset","UnityEngine.Material","UnityEngine.UI.Mask","UnityEngine.CanvasGroup","UnityEngine.AudioSource","UnityEngine.AudioClip","UnityEngine.MonoBehaviour","MelonAd.WeaponInventoryPLA","TMPro.TMP_Settings","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.Font","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","MelonAd.CameraFit","MelonAd.CtaOverlay","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","UnityEngine.InputSystem.UI.InputSystemUIInputModule","UnityEngine.InputSystem.UI.TrackedDeviceRaycaster","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.Scrollbar","UnityEngine.UI.Slider","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.60f1";

Deserializers.productName = "SRP_V05";

Deserializers.lunaInitializationTime = "10/12/2026 09:00:17";

Deserializers.lunaDaysRunning = "58.1";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2611_HuyNQ_PSF_V08_YenTTH";

Deserializers.lunaAppID = "43647";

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

Deserializers.runtimeAnalysisExcludedClassesCount = "1685";

Deserializers.runtimeAnalysisExcludedMethodsCount = "3756";

Deserializers.runtimeAnalysisExcludedModules = "physics3d, particle-system, reflection, mecanim-wasm";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "False";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "StandaloneWindows64";

Deserializers.applicationIdentifier = "com.DefaultCompany.2D-Project";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 24;

Deserializers.linearColorSpace = false;

Deserializers.buildID = "dc269bde-e1fb-490b-ad17-7e6d011e4cae";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","InputSystem","InputSystem","RunInitialUpdate"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","InputSystem","Plugins","InputForUI","InputSystemProvider","Bootstrap"],["UnityEngine","InputSystem","UI","InputSystemUIInputModule","ResetDefaultActions"],["UnityEngine","InputSystem","InputSystem","RunInitializeInPlayer"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

