var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i1914 = root || request.c( 'UnityEngine.JointSpring' )
  var i1915 = data
  i1914.spring = i1915[0]
  i1914.damper = i1915[1]
  i1914.targetPosition = i1915[2]
  return i1914
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i1916 = root || request.c( 'UnityEngine.JointMotor' )
  var i1917 = data
  i1916.m_TargetVelocity = i1917[0]
  i1916.m_Force = i1917[1]
  i1916.m_FreeSpin = i1917[2]
  return i1916
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i1918 = root || request.c( 'UnityEngine.JointLimits' )
  var i1919 = data
  i1918.m_Min = i1919[0]
  i1918.m_Max = i1919[1]
  i1918.m_Bounciness = i1919[2]
  i1918.m_BounceMinVelocity = i1919[3]
  i1918.m_ContactDistance = i1919[4]
  i1918.minBounce = i1919[5]
  i1918.maxBounce = i1919[6]
  return i1918
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i1920 = root || request.c( 'UnityEngine.JointDrive' )
  var i1921 = data
  i1920.m_PositionSpring = i1921[0]
  i1920.m_PositionDamper = i1921[1]
  i1920.m_MaximumForce = i1921[2]
  i1920.m_UseAcceleration = i1921[3]
  return i1920
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i1922 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i1923 = data
  i1922.m_Spring = i1923[0]
  i1922.m_Damper = i1923[1]
  return i1922
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i1924 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i1925 = data
  i1924.m_Limit = i1925[0]
  i1924.m_Bounciness = i1925[1]
  i1924.m_ContactDistance = i1925[2]
  return i1924
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i1926 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i1927 = data
  i1926.m_ExtremumSlip = i1927[0]
  i1926.m_ExtremumValue = i1927[1]
  i1926.m_AsymptoteSlip = i1927[2]
  i1926.m_AsymptoteValue = i1927[3]
  i1926.m_Stiffness = i1927[4]
  return i1926
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i1928 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i1929 = data
  i1928.m_LowerAngle = i1929[0]
  i1928.m_UpperAngle = i1929[1]
  return i1928
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i1930 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i1931 = data
  i1930.m_MotorSpeed = i1931[0]
  i1930.m_MaximumMotorTorque = i1931[1]
  return i1930
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i1932 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i1933 = data
  i1932.m_DampingRatio = i1933[0]
  i1932.m_Frequency = i1933[1]
  i1932.m_Angle = i1933[2]
  return i1932
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i1934 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i1935 = data
  i1934.m_LowerTranslation = i1935[0]
  i1934.m_UpperTranslation = i1935[1]
  return i1934
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i1936 = root || new pc.UnityMaterial()
  var i1937 = data
  i1936.name = i1937[0]
  request.r(i1937[1], i1937[2], 0, i1936, 'shader')
  i1936.renderQueue = i1937[3]
  i1936.enableInstancing = !!i1937[4]
  var i1939 = i1937[5]
  var i1938 = []
  for(var i = 0; i < i1939.length; i += 1) {
    i1938.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i1939[i + 0]) );
  }
  i1936.floatParameters = i1938
  var i1941 = i1937[6]
  var i1940 = []
  for(var i = 0; i < i1941.length; i += 1) {
    i1940.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i1941[i + 0]) );
  }
  i1936.colorParameters = i1940
  var i1943 = i1937[7]
  var i1942 = []
  for(var i = 0; i < i1943.length; i += 1) {
    i1942.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i1943[i + 0]) );
  }
  i1936.vectorParameters = i1942
  var i1945 = i1937[8]
  var i1944 = []
  for(var i = 0; i < i1945.length; i += 1) {
    i1944.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i1945[i + 0]) );
  }
  i1936.textureParameters = i1944
  var i1947 = i1937[9]
  var i1946 = []
  for(var i = 0; i < i1947.length; i += 1) {
    i1946.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i1947[i + 0]) );
  }
  i1936.materialFlags = i1946
  return i1936
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i1950 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i1951 = data
  i1950.name = i1951[0]
  i1950.value = i1951[1]
  return i1950
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i1954 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i1955 = data
  i1954.name = i1955[0]
  i1954.value = new pc.Color(i1955[1], i1955[2], i1955[3], i1955[4])
  return i1954
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i1958 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i1959 = data
  i1958.name = i1959[0]
  i1958.value = new pc.Vec4( i1959[1], i1959[2], i1959[3], i1959[4] )
  return i1958
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i1962 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i1963 = data
  i1962.name = i1963[0]
  request.r(i1963[1], i1963[2], 0, i1962, 'value')
  return i1962
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i1966 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i1967 = data
  i1966.name = i1967[0]
  i1966.enabled = !!i1967[1]
  return i1966
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i1968 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i1969 = data
  i1968.name = i1969[0]
  i1968.width = i1969[1]
  i1968.height = i1969[2]
  i1968.mipmapCount = i1969[3]
  i1968.anisoLevel = i1969[4]
  i1968.filterMode = i1969[5]
  i1968.hdr = !!i1969[6]
  i1968.format = i1969[7]
  i1968.wrapMode = i1969[8]
  i1968.alphaIsTransparency = !!i1969[9]
  i1968.alphaSource = i1969[10]
  i1968.graphicsFormat = i1969[11]
  i1968.sRGBTexture = !!i1969[12]
  i1968.desiredColorSpace = i1969[13]
  i1968.wrapU = i1969[14]
  i1968.wrapV = i1969[15]
  return i1968
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i1970 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i1971 = data
  i1970.position = new pc.Vec3( i1971[0], i1971[1], i1971[2] )
  i1970.scale = new pc.Vec3( i1971[3], i1971[4], i1971[5] )
  i1970.rotation = new pc.Quat(i1971[6], i1971[7], i1971[8], i1971[9])
  return i1970
}

Deserializers["SspMan"] = function (request, data, root) {
  var i1972 = root || request.c( 'SspMan' )
  var i1973 = data
  var i1975 = i1973[0]
  var i1974 = []
  for(var i = 0; i < i1975.length; i += 1) {
    i1974.push( request.d('SspMan+Part', i1975[i + 0]) );
  }
  i1972.parts = i1974
  i1972.footDepth = i1973[1]
  i1972.standForce = i1973[2]
  i1972.xDamping = i1973[3]
  i1972.breakable = !!i1973[4]
  i1972.breakSpeed = i1973[5]
  i1972.hitSpeed = i1973[6]
  i1972.jointsToDie = i1973[7]
  i1972.sortBase = i1973[8]
  return i1972
}

Deserializers["SspMan+Part"] = function (request, data, root) {
  var i1978 = root || request.c( 'SspMan+Part' )
  var i1979 = data
  request.r(i1979[0], i1979[1], 0, i1978, 'body')
  request.r(i1979[2], i1979[3], 0, i1978, 'joint')
  request.r(i1979[4], i1979[5], 0, i1978, 'col')
  request.r(i1979[6], i1979[7], 0, i1978, 'sr')
  request.r(i1979[8], i1979[9], 0, i1978, 'normal')
  request.r(i1979[10], i1979[11], 0, i1978, 'zombie')
  i1978.forcePoint = new pc.Vec2( i1979[12], i1979[13] )
  i1978.sortOffset = i1979[14]
  return i1978
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i1980 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i1981 = data
  i1980.color = new pc.Color(i1981[0], i1981[1], i1981[2], i1981[3])
  request.r(i1981[4], i1981[5], 0, i1980, 'sprite')
  i1980.flipX = !!i1981[6]
  i1980.flipY = !!i1981[7]
  i1980.drawMode = i1981[8]
  i1980.size = new pc.Vec2( i1981[9], i1981[10] )
  i1980.tileMode = i1981[11]
  i1980.adaptiveModeThreshold = i1981[12]
  i1980.maskInteraction = i1981[13]
  i1980.spriteSortPoint = i1981[14]
  i1980.enabled = !!i1981[15]
  request.r(i1981[16], i1981[17], 0, i1980, 'sharedMaterial')
  var i1983 = i1981[18]
  var i1982 = []
  for(var i = 0; i < i1983.length; i += 2) {
  request.r(i1983[i + 0], i1983[i + 1], 2, i1982, '')
  }
  i1980.sharedMaterials = i1982
  i1980.receiveShadows = !!i1981[19]
  i1980.shadowCastingMode = i1981[20]
  i1980.sortingLayerID = i1981[21]
  i1980.sortingOrder = i1981[22]
  i1980.lightmapIndex = i1981[23]
  i1980.lightmapSceneIndex = i1981[24]
  i1980.lightmapScaleOffset = new pc.Vec4( i1981[25], i1981[26], i1981[27], i1981[28] )
  i1980.lightProbeUsage = i1981[29]
  i1980.reflectionProbeUsage = i1981[30]
  return i1980
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D"] = function (request, data, root) {
  var i1986 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D' )
  var i1987 = data
  i1986.bodyType = i1987[0]
  request.r(i1987[1], i1987[2], 0, i1986, 'material')
  i1986.simulated = !!i1987[3]
  i1986.useAutoMass = !!i1987[4]
  i1986.mass = i1987[5]
  i1986.drag = i1987[6]
  i1986.angularDrag = i1987[7]
  i1986.gravityScale = i1987[8]
  i1986.collisionDetectionMode = i1987[9]
  i1986.sleepMode = i1987[10]
  i1986.constraints = i1987[11]
  return i1986
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D"] = function (request, data, root) {
  var i1988 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D' )
  var i1989 = data
  i1988.usedByComposite = !!i1989[0]
  i1988.autoTiling = !!i1989[1]
  i1988.size = new pc.Vec2( i1989[2], i1989[3] )
  i1988.edgeRadius = i1989[4]
  i1988.enabled = !!i1989[5]
  i1988.isTrigger = !!i1989[6]
  i1988.usedByEffector = !!i1989[7]
  i1988.density = i1989[8]
  i1988.offset = new pc.Vec2( i1989[9], i1989[10] )
  request.r(i1989[11], i1989[12], 0, i1988, 'material')
  return i1988
}

Deserializers["SspPartHit"] = function (request, data, root) {
  var i1990 = root || request.c( 'SspPartHit' )
  var i1991 = data
  request.r(i1991[0], i1991[1], 0, i1990, 'man')
  i1990.index = i1991[2]
  return i1990
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i1992 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i1993 = data
  i1992.name = i1993[0]
  i1992.tagId = i1993[1]
  i1992.enabled = !!i1993[2]
  i1992.isStatic = !!i1993[3]
  i1992.layer = i1993[4]
  return i1992
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.PolygonCollider2D"] = function (request, data, root) {
  var i1994 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.PolygonCollider2D' )
  var i1995 = data
  i1994.usedByComposite = !!i1995[0]
  i1994.autoTiling = !!i1995[1]
  var i1997 = i1995[2]
  var i1996 = []
  for(var i = 0; i < i1997.length; i += 1) {
  var i1999 = i1997[i + 0]
  var i1998 = []
  for(var i = 0; i < i1999.length; i += 2) {
    i1998.push( new pc.Vec2( i1999[i + 0], i1999[i + 1] ) );
  }
    i1996.push( i1998 );
  }
  i1994.points = i1996
  i1994.enabled = !!i1995[3]
  i1994.isTrigger = !!i1995[4]
  i1994.usedByEffector = !!i1995[5]
  i1994.density = i1995[6]
  i1994.offset = new pc.Vec2( i1995[7], i1995[8] )
  request.r(i1995[9], i1995[10], 0, i1994, 'material')
  return i1994
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D"] = function (request, data, root) {
  var i2006 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D' )
  var i2007 = data
  i2006.useLimits = !!i2007[0]
  i2006.limits = request.d('UnityEngine.JointAngleLimits2D', i2007[1], i2006.limits)
  i2006.useMotor = !!i2007[2]
  i2006.motor = request.d('UnityEngine.JointMotor2D', i2007[3], i2006.motor)
  i2006.anchor = new pc.Vec2( i2007[4], i2007[5] )
  i2006.connectedAnchor = new pc.Vec2( i2007[6], i2007[7] )
  i2006.autoConfigureConnectedAnchor = !!i2007[8]
  request.r(i2007[9], i2007[10], 0, i2006, 'connectedBody')
  i2006.breakForce = i2007[11]
  i2006.breakTorque = i2007[12]
  i2006.enableCollision = !!i2007[13]
  i2006.enabled = !!i2007[14]
  return i2006
}

Deserializers["FxSprite"] = function (request, data, root) {
  var i2008 = root || request.c( 'FxSprite' )
  var i2009 = data
  request.r(i2009[0], i2009[1], 0, i2008, 'sr')
  return i2008
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i2010 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i2011 = data
  i2010.name = i2011[0]
  i2010.index = i2011[1]
  i2010.startup = !!i2011[2]
  return i2010
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i2012 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i2013 = data
  i2012.aspect = i2013[0]
  i2012.orthographic = !!i2013[1]
  i2012.orthographicSize = i2013[2]
  i2012.backgroundColor = new pc.Color(i2013[3], i2013[4], i2013[5], i2013[6])
  i2012.nearClipPlane = i2013[7]
  i2012.farClipPlane = i2013[8]
  i2012.fieldOfView = i2013[9]
  i2012.depth = i2013[10]
  i2012.clearFlags = i2013[11]
  i2012.cullingMask = i2013[12]
  i2012.rect = i2013[13]
  request.r(i2013[14], i2013[15], 0, i2012, 'targetTexture')
  i2012.usePhysicalProperties = !!i2013[16]
  i2012.focalLength = i2013[17]
  i2012.sensorSize = new pc.Vec2( i2013[18], i2013[19] )
  i2012.lensShift = new pc.Vec2( i2013[20], i2013[21] )
  i2012.gateFit = i2013[22]
  i2012.commandBufferCount = i2013[23]
  i2012.cameraType = i2013[24]
  i2012.enabled = !!i2013[25]
  return i2012
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i2014 = root || request.c( 'LayoutController' )
  var i2015 = data
  request.r(i2015[0], i2015[1], 0, i2014, 'cam')
  request.r(i2015[2], i2015[3], 0, i2014, 'game')
  i2014.size = i2015[4]
  i2014.startPosition = new pc.Vec2( i2015[5], i2015[6] )
  i2014.followOffset = new pc.Vec2( i2015[7], i2015[8] )
  i2014.followSpeed = i2015[9]
  return i2014
}

Deserializers["Snowfall"] = function (request, data, root) {
  var i2016 = root || request.c( 'Snowfall' )
  var i2017 = data
  var i2019 = i2017[0]
  var i2018 = []
  for(var i = 0; i < i2019.length; i += 2) {
  request.r(i2019[i + 0], i2019[i + 1], 2, i2018, '')
  }
  i2016.flakes = i2018
  i2016.area = UnityEngine.Rect.MinMaxRect(i2017[1], i2017[2], i2017[3], i2017[4])
  i2016.fallSpeed = new pc.Vec2( i2017[5], i2017[6] )
  i2016.sway = i2017[7]
  return i2016
}

Deserializers["Potion"] = function (request, data, root) {
  var i2022 = root || request.c( 'Potion' )
  var i2023 = data
  request.r(i2023[0], i2023[1], 0, i2022, 'game')
  return i2022
}

Deserializers["FollowHint"] = function (request, data, root) {
  var i2024 = root || request.c( 'FollowHint' )
  var i2025 = data
  request.r(i2025[0], i2025[1], 0, i2024, 'target')
  i2024.offset = new pc.Vec3( i2025[2], i2025[3], i2025[4] )
  i2024.amplitude = i2025[5]
  i2024.duration = i2025[6]
  return i2024
}

Deserializers["Fx"] = function (request, data, root) {
  var i2026 = root || request.c( 'Fx' )
  var i2027 = data
  request.r(i2027[0], i2027[1], 0, i2026, 'bloodPrefab')
  request.r(i2027[2], i2027[3], 0, i2026, 'splashPrefab')
  request.r(i2027[4], i2027[5], 0, i2026, 'smokePrefab')
  request.r(i2027[6], i2027[7], 0, i2026, 'pool')
  i2026.bloodBreak = i2027[8]
  i2026.bloodHit = i2027[9]
  i2026.bloodSize = new pc.Vec2( i2027[10], i2027[11] )
  i2026.bloodSpeed = new pc.Vec2( i2027[12], i2027[13] )
  i2026.bloodInherit = i2027[14]
  i2026.bloodLife = i2027[15]
  i2026.gravity = i2027[16]
  i2026.bloodDark = new pc.Color(i2027[17], i2027[18], i2027[19], i2027[20])
  i2026.bloodLight = new pc.Color(i2027[21], i2027[22], i2027[23], i2027[24])
  i2026.splashCount = i2027[25]
  i2026.smokeCount = i2027[26]
  return i2026
}

Deserializers["GameAudio"] = function (request, data, root) {
  var i2028 = root || request.c( 'GameAudio' )
  var i2029 = data
  var i2031 = i2029[0]
  var i2030 = []
  for(var i = 0; i < i2031.length; i += 2) {
  request.r(i2031[i + 0], i2031[i + 1], 2, i2030, '')
  }
  i2028.voices = i2030
  request.r(i2029[1], i2029[2], 0, i2028, 'ui')
  request.r(i2029[3], i2029[4], 0, i2028, 'hit')
  request.r(i2029[5], i2029[6], 0, i2028, 'breakBone')
  request.r(i2029[7], i2029[8], 0, i2028, 'death')
  request.r(i2029[9], i2029[10], 0, i2028, 'potion')
  request.r(i2029[11], i2029[12], 0, i2028, 'click')
  i2028.hitCooldown = i2029[13]
  return i2028
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i2034 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i2035 = data
  request.r(i2035[0], i2035[1], 0, i2034, 'clip')
  request.r(i2035[2], i2035[3], 0, i2034, 'outputAudioMixerGroup')
  i2034.playOnAwake = !!i2035[4]
  i2034.loop = !!i2035[5]
  i2034.time = i2035[6]
  i2034.volume = i2035[7]
  i2034.pitch = i2035[8]
  i2034.enabled = !!i2035[9]
  return i2034
}

Deserializers["GameController"] = function (request, data, root) {
  var i2036 = root || request.c( 'GameController' )
  var i2037 = data
  i2036.OnTap = request.d('System.Action', i2037[0], i2036.OnTap)
  request.r(i2037[1], i2037[2], 0, i2036, 'cam')
  request.r(i2037[3], i2037[4], 0, i2036, 'world')
  request.r(i2037[5], i2037[6], 0, i2036, 'playerSpawn')
  var i2039 = i2037[7]
  var i2038 = []
  for(var i = 0; i < i2039.length; i += 2) {
  request.r(i2039[i + 0], i2039[i + 1], 2, i2038, '')
  }
  i2036.monsterSpawns = i2038
  var i2041 = i2037[8]
  var i2040 = []
  for(var i = 0; i < i2041.length; i += 2) {
  request.r(i2041[i + 0], i2041[i + 1], 2, i2040, '')
  }
  i2036.skinPrefabs = i2040
  i2036.monsterSkins = i2037[9]
  request.r(i2037[10], i2037[11], 0, i2036, 'potionBody')
  var i2043 = i2037[12]
  var i2042 = []
  for(var i = 0; i < i2043.length; i += 2) {
  request.r(i2043[i + 0], i2043[i + 1], 2, i2042, '')
  }
  i2036.looseOnZombie = i2042
  request.r(i2037[13], i2037[14], 0, i2036, 'fx')
  request.r(i2037[15], i2037[16], 0, i2036, 'sfx')
  request.r(i2037[17], i2037[18], 0, i2036, 'tut')
  request.r(i2037[19], i2037[20], 0, i2036, 'potionHint')
  var i2045 = i2037[21]
  var i2044 = []
  for(var i = 0; i < i2045.length; i += 2) {
  request.r(i2045[i + 0], i2045[i + 1], 2, i2044, '')
  }
  i2036.monsterHints = i2044
  request.r(i2037[22], i2037[23], 0, i2036, 'tut2')
  request.r(i2037[24], i2037[25], 0, i2036, 'endUI')
  i2036.playerLayer = i2037[26]
  i2036.followMaxSpeed = i2037[27]
  i2036.dragBounds = UnityEngine.Rect.MinMaxRect(i2037[28], i2037[29], i2037[30], i2037[31])
  i2036.endDelay = i2037[32]
  return i2036
}

Deserializers["System.Action"] = function (request, data, root) {
  var i2046 = root || request.c( 'System.Action' )
  var i2047 = data
  return i2046
}

Deserializers["LunaController"] = function (request, data, root) {
  var i2054 = root || request.c( 'LunaController' )
  var i2055 = data
  i2054.Player = i2055[0]
  i2054.Monster1 = i2055[1]
  i2054.Monster2 = i2055[2]
  i2054.Monster3 = i2055[3]
  i2054.LimitTimePlay = !!i2055[4]
  i2054.TimePlay = i2055[5]
  i2054.LimitClick = !!i2055[6]
  i2054.MaxClick = i2055[7]
  request.r(i2055[8], i2055[9], 0, i2054, 'BGM')
  request.r(i2055[10], i2055[11], 0, i2054, 'BGTexture')
  i2054.CustomWinter = !!i2055[12]
  request.r(i2055[13], i2055[14], 0, i2054, 'LogoTexture')
  i2054.AppName = i2055[15]
  request.r(i2055[16], i2055[17], 0, i2054, 'game')
  request.r(i2055[18], i2055[19], 0, i2054, 'sfx')
  request.r(i2055[20], i2055[21], 0, i2054, 'musicSource')
  i2054.musicVolume = i2055[22]
  request.r(i2055[23], i2055[24], 0, i2054, 'BGImage')
  request.r(i2055[25], i2055[26], 0, i2054, 'mapTheme')
  request.r(i2055[27], i2055[28], 0, i2054, 'logo')
  request.r(i2055[29], i2055[30], 0, i2054, 'nameText')
  var i2057 = i2055[31]
  var i2056 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i2057.length; i += 2) {
  request.r(i2057[i + 0], i2057[i + 1], 1, i2056, '')
  }
  i2054.CTA = i2056
  request.r(i2055[32], i2055[33], 0, i2054, 'endCard')
  return i2054
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i2060 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i2061 = data
  i2060.pivot = new pc.Vec2( i2061[0], i2061[1] )
  i2060.anchorMin = new pc.Vec2( i2061[2], i2061[3] )
  i2060.anchorMax = new pc.Vec2( i2061[4], i2061[5] )
  i2060.sizeDelta = new pc.Vec2( i2061[6], i2061[7] )
  i2060.anchoredPosition3D = new pc.Vec3( i2061[8], i2061[9], i2061[10] )
  i2060.rotation = new pc.Quat(i2061[11], i2061[12], i2061[13], i2061[14])
  i2060.scale = new pc.Vec3( i2061[15], i2061[16], i2061[17] )
  return i2060
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i2062 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i2063 = data
  i2062.planeDistance = i2063[0]
  i2062.referencePixelsPerUnit = i2063[1]
  i2062.isFallbackOverlay = !!i2063[2]
  i2062.renderMode = i2063[3]
  i2062.renderOrder = i2063[4]
  i2062.sortingLayerName = i2063[5]
  i2062.sortingOrder = i2063[6]
  i2062.scaleFactor = i2063[7]
  request.r(i2063[8], i2063[9], 0, i2062, 'worldCamera')
  i2062.overrideSorting = !!i2063[10]
  i2062.pixelPerfect = !!i2063[11]
  i2062.targetDisplay = i2063[12]
  i2062.overridePixelPerfect = !!i2063[13]
  i2062.enabled = !!i2063[14]
  return i2062
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i2064 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i2065 = data
  i2064.m_UiScaleMode = i2065[0]
  i2064.m_ReferencePixelsPerUnit = i2065[1]
  i2064.m_ScaleFactor = i2065[2]
  i2064.m_ReferenceResolution = new pc.Vec2( i2065[3], i2065[4] )
  i2064.m_ScreenMatchMode = i2065[5]
  i2064.m_MatchWidthOrHeight = i2065[6]
  i2064.m_PhysicalUnit = i2065[7]
  i2064.m_FallbackScreenDPI = i2065[8]
  i2064.m_DefaultSpriteDPI = i2065[9]
  i2064.m_DynamicPixelsPerUnit = i2065[10]
  i2064.m_PresetInfoIsWorld = !!i2065[11]
  return i2064
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i2066 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i2067 = data
  i2066.m_IgnoreReversedGraphics = !!i2067[0]
  i2066.m_BlockingObjects = i2067[1]
  i2066.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i2067[2] )
  return i2066
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i2068 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i2069 = data
  i2068.cullTransparentMesh = !!i2069[0]
  return i2068
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i2070 = root || request.c( 'UnityEngine.UI.Image' )
  var i2071 = data
  request.r(i2071[0], i2071[1], 0, i2070, 'm_Sprite')
  i2070.m_Type = i2071[2]
  i2070.m_PreserveAspect = !!i2071[3]
  i2070.m_FillCenter = !!i2071[4]
  i2070.m_FillMethod = i2071[5]
  i2070.m_FillAmount = i2071[6]
  i2070.m_FillClockwise = !!i2071[7]
  i2070.m_FillOrigin = i2071[8]
  i2070.m_UseSpriteMesh = !!i2071[9]
  i2070.m_PixelsPerUnitMultiplier = i2071[10]
  request.r(i2071[11], i2071[12], 0, i2070, 'm_Material')
  i2070.m_Maskable = !!i2071[13]
  i2070.m_Color = new pc.Color(i2071[14], i2071[15], i2071[16], i2071[17])
  i2070.m_RaycastTarget = !!i2071[18]
  i2070.m_RaycastPadding = new pc.Vec4( i2071[19], i2071[20], i2071[21], i2071[22] )
  return i2070
}

Deserializers["DragZone"] = function (request, data, root) {
  var i2072 = root || request.c( 'DragZone' )
  var i2073 = data
  request.r(i2073[0], i2073[1], 0, i2072, 'game')
  return i2072
}

Deserializers["UiTween"] = function (request, data, root) {
  var i2074 = root || request.c( 'UiTween' )
  var i2075 = data
  i2074.mode = i2075[0]
  i2074.duration = i2075[1]
  i2074.endScale = i2075[2]
  i2074.endPosition = new pc.Vec2( i2075[3], i2075[4] )
  i2074.endColor = new pc.Color(i2075[5], i2075[6], i2075[7], i2075[8])
  request.r(i2075[9], i2075[10], 0, i2074, 'rect')
  request.r(i2075[11], i2075[12], 0, i2074, 'graphic')
  return i2074
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i2076 = root || request.c( 'UnityEngine.UI.Text' )
  var i2077 = data
  i2076.m_FontData = request.d('UnityEngine.UI.FontData', i2077[0], i2076.m_FontData)
  i2076.m_Text = i2077[1]
  request.r(i2077[2], i2077[3], 0, i2076, 'm_Material')
  i2076.m_Maskable = !!i2077[4]
  i2076.m_Color = new pc.Color(i2077[5], i2077[6], i2077[7], i2077[8])
  i2076.m_RaycastTarget = !!i2077[9]
  i2076.m_RaycastPadding = new pc.Vec4( i2077[10], i2077[11], i2077[12], i2077[13] )
  return i2076
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i2078 = root || request.c( 'UnityEngine.UI.FontData' )
  var i2079 = data
  request.r(i2079[0], i2079[1], 0, i2078, 'm_Font')
  i2078.m_FontSize = i2079[2]
  i2078.m_FontStyle = i2079[3]
  i2078.m_BestFit = !!i2079[4]
  i2078.m_MinSize = i2079[5]
  i2078.m_MaxSize = i2079[6]
  i2078.m_Alignment = i2079[7]
  i2078.m_AlignByGeometry = !!i2079[8]
  i2078.m_RichText = !!i2079[9]
  i2078.m_HorizontalOverflow = i2079[10]
  i2078.m_VerticalOverflow = i2079[11]
  i2078.m_LineSpacing = i2079[12]
  return i2078
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i2080 = root || request.c( 'UnityEngine.UI.Button' )
  var i2081 = data
  i2080.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i2081[0], i2080.m_OnClick)
  i2080.m_Navigation = request.d('UnityEngine.UI.Navigation', i2081[1], i2080.m_Navigation)
  i2080.m_Transition = i2081[2]
  i2080.m_Colors = request.d('UnityEngine.UI.ColorBlock', i2081[3], i2080.m_Colors)
  i2080.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i2081[4], i2080.m_SpriteState)
  i2080.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i2081[5], i2080.m_AnimationTriggers)
  i2080.m_Interactable = !!i2081[6]
  request.r(i2081[7], i2081[8], 0, i2080, 'm_TargetGraphic')
  return i2080
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i2082 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i2083 = data
  i2082.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i2083[0], i2082.m_PersistentCalls)
  return i2082
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i2084 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i2085 = data
  var i2087 = i2085[0]
  var i2086 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i2087.length; i += 1) {
    i2086.add(request.d('UnityEngine.Events.PersistentCall', i2087[i + 0]));
  }
  i2084.m_Calls = i2086
  return i2084
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i2090 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i2091 = data
  request.r(i2091[0], i2091[1], 0, i2090, 'm_Target')
  i2090.m_TargetAssemblyTypeName = i2091[2]
  i2090.m_MethodName = i2091[3]
  i2090.m_Mode = i2091[4]
  i2090.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i2091[5], i2090.m_Arguments)
  i2090.m_CallState = i2091[6]
  return i2090
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i2092 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i2093 = data
  i2092.m_Mode = i2093[0]
  i2092.m_WrapAround = !!i2093[1]
  request.r(i2093[2], i2093[3], 0, i2092, 'm_SelectOnUp')
  request.r(i2093[4], i2093[5], 0, i2092, 'm_SelectOnDown')
  request.r(i2093[6], i2093[7], 0, i2092, 'm_SelectOnLeft')
  request.r(i2093[8], i2093[9], 0, i2092, 'm_SelectOnRight')
  return i2092
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i2094 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i2095 = data
  i2094.m_NormalColor = new pc.Color(i2095[0], i2095[1], i2095[2], i2095[3])
  i2094.m_HighlightedColor = new pc.Color(i2095[4], i2095[5], i2095[6], i2095[7])
  i2094.m_PressedColor = new pc.Color(i2095[8], i2095[9], i2095[10], i2095[11])
  i2094.m_SelectedColor = new pc.Color(i2095[12], i2095[13], i2095[14], i2095[15])
  i2094.m_DisabledColor = new pc.Color(i2095[16], i2095[17], i2095[18], i2095[19])
  i2094.m_ColorMultiplier = i2095[20]
  i2094.m_FadeDuration = i2095[21]
  return i2094
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i2096 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i2097 = data
  request.r(i2097[0], i2097[1], 0, i2096, 'm_HighlightedSprite')
  request.r(i2097[2], i2097[3], 0, i2096, 'm_PressedSprite')
  request.r(i2097[4], i2097[5], 0, i2096, 'm_SelectedSprite')
  request.r(i2097[6], i2097[7], 0, i2096, 'm_DisabledSprite')
  return i2096
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i2098 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i2099 = data
  i2098.m_NormalTrigger = i2099[0]
  i2098.m_HighlightedTrigger = i2099[1]
  i2098.m_PressedTrigger = i2099[2]
  i2098.m_SelectedTrigger = i2099[3]
  i2098.m_DisabledTrigger = i2099[4]
  return i2098
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i2100 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i2101 = data
  request.r(i2101[0], i2101[1], 0, i2100, 'm_Texture')
  i2100.m_UVRect = UnityEngine.Rect.MinMaxRect(i2101[2], i2101[3], i2101[4], i2101[5])
  request.r(i2101[6], i2101[7], 0, i2100, 'm_Material')
  i2100.m_Maskable = !!i2101[8]
  i2100.m_Color = new pc.Color(i2101[9], i2101[10], i2101[11], i2101[12])
  i2100.m_RaycastTarget = !!i2101[13]
  i2100.m_RaycastPadding = new pc.Vec4( i2101[14], i2101[15], i2101[16], i2101[17] )
  return i2100
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i2102 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i2103 = data
  request.r(i2103[0], i2103[1], 0, i2102, 'm_FirstSelected')
  i2102.m_sendNavigationEvents = !!i2103[2]
  i2102.m_DragThreshold = i2103[3]
  return i2102
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i2104 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i2105 = data
  i2104.m_HorizontalAxis = i2105[0]
  i2104.m_VerticalAxis = i2105[1]
  i2104.m_SubmitButton = i2105[2]
  i2104.m_CancelButton = i2105[3]
  i2104.m_InputActionsPerSecond = i2105[4]
  i2104.m_RepeatDelay = i2105[5]
  i2104.m_ForceModuleActive = !!i2105[6]
  i2104.m_SendPointerHoverToParent = !!i2105[7]
  return i2104
}

Deserializers["MapTheme"] = function (request, data, root) {
  var i2106 = root || request.c( 'MapTheme' )
  var i2107 = data
  var i2109 = i2107[0]
  var i2108 = []
  for(var i = 0; i < i2109.length; i += 2) {
  request.r(i2109[i + 0], i2109[i + 1], 2, i2108, '')
  }
  i2106.normalObjects = i2108
  var i2111 = i2107[1]
  var i2110 = []
  for(var i = 0; i < i2111.length; i += 2) {
  request.r(i2111[i + 0], i2111[i + 1], 2, i2110, '')
  }
  i2106.winterObjects = i2110
  var i2113 = i2107[2]
  var i2112 = []
  for(var i = 0; i < i2113.length; i += 2) {
  request.r(i2113[i + 0], i2113[i + 1], 2, i2112, '')
  }
  i2106.normalRenderers = i2112
  request.r(i2107[3], i2107[4], 0, i2106, 'cam')
  i2106.normalBackground = new pc.Color(i2107[5], i2107[6], i2107[7], i2107[8])
  i2106.winterBackground = new pc.Color(i2107[9], i2107[10], i2107[11], i2107[12])
  return i2106
}

Deserializers["UnityEngine.UI.AspectRatioFitter"] = function (request, data, root) {
  var i2118 = root || request.c( 'UnityEngine.UI.AspectRatioFitter' )
  var i2119 = data
  i2118.m_AspectMode = i2119[0]
  i2118.m_AspectRatio = i2119[1]
  return i2118
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i2120 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i2121 = data
  i2120.ambientIntensity = i2121[0]
  i2120.reflectionIntensity = i2121[1]
  i2120.ambientMode = i2121[2]
  i2120.ambientLight = new pc.Color(i2121[3], i2121[4], i2121[5], i2121[6])
  i2120.ambientSkyColor = new pc.Color(i2121[7], i2121[8], i2121[9], i2121[10])
  i2120.ambientGroundColor = new pc.Color(i2121[11], i2121[12], i2121[13], i2121[14])
  i2120.ambientEquatorColor = new pc.Color(i2121[15], i2121[16], i2121[17], i2121[18])
  i2120.fogColor = new pc.Color(i2121[19], i2121[20], i2121[21], i2121[22])
  i2120.fogEndDistance = i2121[23]
  i2120.fogStartDistance = i2121[24]
  i2120.fogDensity = i2121[25]
  i2120.fog = !!i2121[26]
  request.r(i2121[27], i2121[28], 0, i2120, 'skybox')
  i2120.fogMode = i2121[29]
  var i2123 = i2121[30]
  var i2122 = []
  for(var i = 0; i < i2123.length; i += 1) {
    i2122.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i2123[i + 0]) );
  }
  i2120.lightmaps = i2122
  i2120.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i2121[31], i2120.lightProbes)
  i2120.lightmapsMode = i2121[32]
  i2120.mixedBakeMode = i2121[33]
  i2120.environmentLightingMode = i2121[34]
  i2120.ambientProbe = new pc.SphericalHarmonicsL2(i2121[35])
  request.r(i2121[36], i2121[37], 0, i2120, 'customReflection')
  request.r(i2121[38], i2121[39], 0, i2120, 'defaultReflection')
  i2120.defaultReflectionMode = i2121[40]
  i2120.defaultReflectionResolution = i2121[41]
  i2120.sunLightObjectId = i2121[42]
  i2120.pixelLightCount = i2121[43]
  i2120.defaultReflectionHDR = !!i2121[44]
  i2120.hasLightDataAsset = !!i2121[45]
  i2120.hasManualGenerate = !!i2121[46]
  return i2120
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i2126 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i2127 = data
  request.r(i2127[0], i2127[1], 0, i2126, 'lightmapColor')
  request.r(i2127[2], i2127[3], 0, i2126, 'lightmapDirection')
  request.r(i2127[4], i2127[5], 0, i2126, 'shadowMask')
  return i2126
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i2128 = root || new UnityEngine.LightProbes()
  var i2129 = data
  return i2128
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i2136 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i2137 = data
  var i2139 = i2137[0]
  var i2138 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i2139.length; i += 1) {
    i2138.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i2139[i + 0]));
  }
  i2136.ShaderCompilationErrors = i2138
  i2136.name = i2137[1]
  i2136.guid = i2137[2]
  var i2141 = i2137[3]
  var i2140 = []
  for(var i = 0; i < i2141.length; i += 1) {
    i2140.push( i2141[i + 0] );
  }
  i2136.shaderDefinedKeywords = i2140
  var i2143 = i2137[4]
  var i2142 = []
  for(var i = 0; i < i2143.length; i += 1) {
    i2142.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i2143[i + 0]) );
  }
  i2136.passes = i2142
  var i2145 = i2137[5]
  var i2144 = []
  for(var i = 0; i < i2145.length; i += 1) {
    i2144.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i2145[i + 0]) );
  }
  i2136.usePasses = i2144
  var i2147 = i2137[6]
  var i2146 = []
  for(var i = 0; i < i2147.length; i += 1) {
    i2146.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i2147[i + 0]) );
  }
  i2136.defaultParameterValues = i2146
  request.r(i2137[7], i2137[8], 0, i2136, 'unityFallbackShader')
  i2136.readDepth = !!i2137[9]
  i2136.hasDepthOnlyPass = !!i2137[10]
  i2136.isCreatedByShaderGraph = !!i2137[11]
  i2136.disableBatching = !!i2137[12]
  i2136.compiled = !!i2137[13]
  return i2136
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i2150 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i2151 = data
  i2150.shaderName = i2151[0]
  i2150.errorMessage = i2151[1]
  return i2150
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i2156 = root || new pc.UnityShaderPass()
  var i2157 = data
  i2156.id = i2157[0]
  i2156.subShaderIndex = i2157[1]
  i2156.name = i2157[2]
  i2156.passType = i2157[3]
  i2156.grabPassTextureName = i2157[4]
  i2156.usePass = !!i2157[5]
  i2156.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2157[6], i2156.zTest)
  i2156.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2157[7], i2156.zWrite)
  i2156.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2157[8], i2156.culling)
  i2156.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i2157[9], i2156.blending)
  i2156.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i2157[10], i2156.alphaBlending)
  i2156.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2157[11], i2156.colorWriteMask)
  i2156.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2157[12], i2156.offsetUnits)
  i2156.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2157[13], i2156.offsetFactor)
  i2156.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2157[14], i2156.stencilRef)
  i2156.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2157[15], i2156.stencilReadMask)
  i2156.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2157[16], i2156.stencilWriteMask)
  i2156.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2157[17], i2156.stencilOp)
  i2156.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2157[18], i2156.stencilOpFront)
  i2156.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2157[19], i2156.stencilOpBack)
  var i2159 = i2157[20]
  var i2158 = []
  for(var i = 0; i < i2159.length; i += 1) {
    i2158.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i2159[i + 0]) );
  }
  i2156.tags = i2158
  var i2161 = i2157[21]
  var i2160 = []
  for(var i = 0; i < i2161.length; i += 1) {
    i2160.push( i2161[i + 0] );
  }
  i2156.passDefinedKeywords = i2160
  var i2163 = i2157[22]
  var i2162 = []
  for(var i = 0; i < i2163.length; i += 1) {
    i2162.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i2163[i + 0]) );
  }
  i2156.passDefinedKeywordGroups = i2162
  var i2165 = i2157[23]
  var i2164 = []
  for(var i = 0; i < i2165.length; i += 1) {
    i2164.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i2165[i + 0]) );
  }
  i2156.variants = i2164
  var i2167 = i2157[24]
  var i2166 = []
  for(var i = 0; i < i2167.length; i += 1) {
    i2166.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i2167[i + 0]) );
  }
  i2156.excludedVariants = i2166
  i2156.hasDepthReader = !!i2157[25]
  return i2156
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i2168 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i2169 = data
  i2168.val = i2169[0]
  i2168.name = i2169[1]
  return i2168
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i2170 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i2171 = data
  i2170.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2171[0], i2170.src)
  i2170.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2171[1], i2170.dst)
  i2170.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2171[2], i2170.op)
  return i2170
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i2172 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i2173 = data
  i2172.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2173[0], i2172.pass)
  i2172.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2173[1], i2172.fail)
  i2172.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2173[2], i2172.zFail)
  i2172.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2173[3], i2172.comp)
  return i2172
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i2176 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i2177 = data
  i2176.name = i2177[0]
  i2176.value = i2177[1]
  return i2176
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i2180 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i2181 = data
  var i2183 = i2181[0]
  var i2182 = []
  for(var i = 0; i < i2183.length; i += 1) {
    i2182.push( i2183[i + 0] );
  }
  i2180.keywords = i2182
  i2180.hasDiscard = !!i2181[1]
  return i2180
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i2186 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i2187 = data
  i2186.passId = i2187[0]
  i2186.subShaderIndex = i2187[1]
  var i2189 = i2187[2]
  var i2188 = []
  for(var i = 0; i < i2189.length; i += 1) {
    i2188.push( i2189[i + 0] );
  }
  i2186.keywords = i2188
  i2186.vertexProgram = i2187[3]
  i2186.fragmentProgram = i2187[4]
  i2186.exportedForWebGl2 = !!i2187[5]
  i2186.readDepth = !!i2187[6]
  return i2186
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i2192 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i2193 = data
  request.r(i2193[0], i2193[1], 0, i2192, 'shader')
  i2192.pass = i2193[2]
  return i2192
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i2196 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i2197 = data
  i2196.name = i2197[0]
  i2196.type = i2197[1]
  i2196.value = new pc.Vec4( i2197[2], i2197[3], i2197[4], i2197[5] )
  i2196.textureValue = i2197[6]
  i2196.shaderPropertyFlag = i2197[7]
  return i2196
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i2198 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i2199 = data
  i2198.name = i2199[0]
  request.r(i2199[1], i2199[2], 0, i2198, 'texture')
  i2198.aabb = i2199[3]
  i2198.vertices = i2199[4]
  i2198.triangles = i2199[5]
  i2198.textureRect = UnityEngine.Rect.MinMaxRect(i2199[6], i2199[7], i2199[8], i2199[9])
  i2198.packedRect = UnityEngine.Rect.MinMaxRect(i2199[10], i2199[11], i2199[12], i2199[13])
  i2198.border = new pc.Vec4( i2199[14], i2199[15], i2199[16], i2199[17] )
  i2198.transparency = i2199[18]
  i2198.bounds = i2199[19]
  i2198.pixelsPerUnit = i2199[20]
  i2198.textureWidth = i2199[21]
  i2198.textureHeight = i2199[22]
  i2198.nativeSize = new pc.Vec2( i2199[23], i2199[24] )
  i2198.pivot = new pc.Vec2( i2199[25], i2199[26] )
  i2198.textureRectOffset = new pc.Vec2( i2199[27], i2199[28] )
  return i2198
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i2200 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i2201 = data
  i2200.name = i2201[0]
  return i2200
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i2202 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i2203 = data
  i2202.name = i2203[0]
  i2202.ascent = i2203[1]
  i2202.originalLineHeight = i2203[2]
  i2202.fontSize = i2203[3]
  var i2205 = i2203[4]
  var i2204 = []
  for(var i = 0; i < i2205.length; i += 1) {
    i2204.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i2205[i + 0]) );
  }
  i2202.characterInfo = i2204
  request.r(i2203[5], i2203[6], 0, i2202, 'texture')
  i2202.originalFontSize = i2203[7]
  return i2202
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i2208 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i2209 = data
  i2208.index = i2209[0]
  i2208.advance = i2209[1]
  i2208.bearing = i2209[2]
  i2208.glyphWidth = i2209[3]
  i2208.glyphHeight = i2209[4]
  i2208.minX = i2209[5]
  i2208.maxX = i2209[6]
  i2208.minY = i2209[7]
  i2208.maxY = i2209[8]
  i2208.uvBottomLeftX = i2209[9]
  i2208.uvBottomLeftY = i2209[10]
  i2208.uvBottomRightX = i2209[11]
  i2208.uvBottomRightY = i2209[12]
  i2208.uvTopLeftX = i2209[13]
  i2208.uvTopLeftY = i2209[14]
  i2208.uvTopRightX = i2209[15]
  i2208.uvTopRightY = i2209[16]
  return i2208
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i2210 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i2211 = data
  var i2213 = i2211[0]
  var i2212 = []
  for(var i = 0; i < i2213.length; i += 1) {
    i2212.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i2213[i + 0]) );
  }
  i2210.files = i2212
  i2210.componentToPrefabIds = i2211[1]
  return i2210
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i2216 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i2217 = data
  i2216.path = i2217[0]
  request.r(i2217[1], i2217[2], 0, i2216, 'unityObject')
  return i2216
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i2218 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i2219 = data
  var i2221 = i2219[0]
  var i2220 = []
  for(var i = 0; i < i2221.length; i += 1) {
    i2220.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i2221[i + 0]) );
  }
  i2218.scriptsExecutionOrder = i2220
  var i2223 = i2219[1]
  var i2222 = []
  for(var i = 0; i < i2223.length; i += 1) {
    i2222.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i2223[i + 0]) );
  }
  i2218.sortingLayers = i2222
  var i2225 = i2219[2]
  var i2224 = []
  for(var i = 0; i < i2225.length; i += 1) {
    i2224.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i2225[i + 0]) );
  }
  i2218.cullingLayers = i2224
  i2218.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i2219[3], i2218.timeSettings)
  i2218.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i2219[4], i2218.physicsSettings)
  i2218.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i2219[5], i2218.physics2DSettings)
  i2218.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i2219[6], i2218.qualitySettings)
  i2218.enableRealtimeShadows = !!i2219[7]
  i2218.enableAutoInstancing = !!i2219[8]
  i2218.enableStaticBatching = !!i2219[9]
  i2218.enableDynamicBatching = !!i2219[10]
  i2218.usePreservativeDynamicBatching = !!i2219[11]
  i2218.lightmapEncodingQuality = i2219[12]
  i2218.desiredColorSpace = i2219[13]
  var i2227 = i2219[14]
  var i2226 = []
  for(var i = 0; i < i2227.length; i += 1) {
    i2226.push( i2227[i + 0] );
  }
  i2218.allTags = i2226
  return i2218
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i2230 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i2231 = data
  i2230.name = i2231[0]
  i2230.value = i2231[1]
  return i2230
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i2234 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i2235 = data
  i2234.id = i2235[0]
  i2234.name = i2235[1]
  i2234.value = i2235[2]
  return i2234
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i2238 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i2239 = data
  i2238.id = i2239[0]
  i2238.name = i2239[1]
  return i2238
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i2240 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i2241 = data
  i2240.fixedDeltaTime = i2241[0]
  i2240.maximumDeltaTime = i2241[1]
  i2240.timeScale = i2241[2]
  i2240.maximumParticleTimestep = i2241[3]
  return i2240
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i2242 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i2243 = data
  i2242.gravity = new pc.Vec3( i2243[0], i2243[1], i2243[2] )
  i2242.defaultSolverIterations = i2243[3]
  i2242.bounceThreshold = i2243[4]
  i2242.autoSyncTransforms = !!i2243[5]
  i2242.autoSimulation = !!i2243[6]
  var i2245 = i2243[7]
  var i2244 = []
  for(var i = 0; i < i2245.length; i += 1) {
    i2244.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i2245[i + 0]) );
  }
  i2242.collisionMatrix = i2244
  return i2242
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i2248 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i2249 = data
  i2248.enabled = !!i2249[0]
  i2248.layerId = i2249[1]
  i2248.otherLayerId = i2249[2]
  return i2248
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i2250 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i2251 = data
  request.r(i2251[0], i2251[1], 0, i2250, 'material')
  i2250.gravity = new pc.Vec2( i2251[2], i2251[3] )
  i2250.positionIterations = i2251[4]
  i2250.velocityIterations = i2251[5]
  i2250.velocityThreshold = i2251[6]
  i2250.maxLinearCorrection = i2251[7]
  i2250.maxAngularCorrection = i2251[8]
  i2250.maxTranslationSpeed = i2251[9]
  i2250.maxRotationSpeed = i2251[10]
  i2250.baumgarteScale = i2251[11]
  i2250.baumgarteTOIScale = i2251[12]
  i2250.timeToSleep = i2251[13]
  i2250.linearSleepTolerance = i2251[14]
  i2250.angularSleepTolerance = i2251[15]
  i2250.defaultContactOffset = i2251[16]
  i2250.autoSimulation = !!i2251[17]
  i2250.queriesHitTriggers = !!i2251[18]
  i2250.queriesStartInColliders = !!i2251[19]
  i2250.callbacksOnDisable = !!i2251[20]
  i2250.reuseCollisionCallbacks = !!i2251[21]
  i2250.autoSyncTransforms = !!i2251[22]
  var i2253 = i2251[23]
  var i2252 = []
  for(var i = 0; i < i2253.length; i += 1) {
    i2252.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i2253[i + 0]) );
  }
  i2250.collisionMatrix = i2252
  return i2250
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i2256 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i2257 = data
  i2256.enabled = !!i2257[0]
  i2256.layerId = i2257[1]
  i2256.otherLayerId = i2257[2]
  return i2256
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i2258 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i2259 = data
  var i2261 = i2259[0]
  var i2260 = []
  for(var i = 0; i < i2261.length; i += 1) {
    i2260.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i2261[i + 0]) );
  }
  i2258.qualityLevels = i2260
  var i2263 = i2259[1]
  var i2262 = []
  for(var i = 0; i < i2263.length; i += 1) {
    i2262.push( i2263[i + 0] );
  }
  i2258.names = i2262
  i2258.shadows = i2259[2]
  i2258.anisotropicFiltering = i2259[3]
  i2258.antiAliasing = i2259[4]
  i2258.lodBias = i2259[5]
  i2258.shadowCascades = i2259[6]
  i2258.shadowDistance = i2259[7]
  i2258.shadowmaskMode = i2259[8]
  i2258.shadowProjection = i2259[9]
  i2258.shadowResolution = i2259[10]
  i2258.softParticles = !!i2259[11]
  i2258.softVegetation = !!i2259[12]
  i2258.activeColorSpace = i2259[13]
  i2258.desiredColorSpace = i2259[14]
  i2258.masterTextureLimit = i2259[15]
  i2258.maxQueuedFrames = i2259[16]
  i2258.particleRaycastBudget = i2259[17]
  i2258.pixelLightCount = i2259[18]
  i2258.realtimeReflectionProbes = !!i2259[19]
  i2258.shadowCascade2Split = i2259[20]
  i2258.shadowCascade4Split = new pc.Vec3( i2259[21], i2259[22], i2259[23] )
  i2258.streamingMipmapsActive = !!i2259[24]
  i2258.vSyncCount = i2259[25]
  i2258.asyncUploadBufferSize = i2259[26]
  i2258.asyncUploadTimeSlice = i2259[27]
  i2258.billboardsFaceCameraPosition = !!i2259[28]
  i2258.shadowNearPlaneOffset = i2259[29]
  i2258.streamingMipmapsMemoryBudget = i2259[30]
  i2258.maximumLODLevel = i2259[31]
  i2258.streamingMipmapsAddAllCameras = !!i2259[32]
  i2258.streamingMipmapsMaxLevelReduction = i2259[33]
  i2258.streamingMipmapsRenderersPerFrame = i2259[34]
  i2258.resolutionScalingFixedDPIFactor = i2259[35]
  i2258.streamingMipmapsMaxFileIORequests = i2259[36]
  i2258.currentQualityLevel = i2259[37]
  return i2258
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i2266 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i2267 = data
  request.r(i2267[0], i2267[1], 0, i2266, 'm_ObjectArgument')
  i2266.m_ObjectArgumentAssemblyTypeName = i2267[2]
  i2266.m_IntArgument = i2267[3]
  i2266.m_FloatArgument = i2267[4]
  i2266.m_StringArgument = i2267[5]
  i2266.m_BoolArgument = !!i2267[6]
  return i2266
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer":{"color":0,"sprite":4,"flipX":6,"flipY":7,"drawMode":8,"size":9,"tileMode":11,"adaptiveModeThreshold":12,"maskInteraction":13,"spriteSortPoint":14,"enabled":15,"sharedMaterial":16,"sharedMaterials":18,"receiveShadows":19,"shadowCastingMode":20,"sortingLayerID":21,"sortingOrder":22,"lightmapIndex":23,"lightmapSceneIndex":24,"lightmapScaleOffset":25,"lightProbeUsage":29,"reflectionProbeUsage":30},"Luna.Unity.DTO.UnityEngine.Components.Rigidbody2D":{"bodyType":0,"material":1,"simulated":3,"useAutoMass":4,"mass":5,"drag":6,"angularDrag":7,"gravityScale":8,"collisionDetectionMode":9,"sleepMode":10,"constraints":11},"Luna.Unity.DTO.UnityEngine.Components.BoxCollider2D":{"usedByComposite":0,"autoTiling":1,"size":2,"edgeRadius":4,"enabled":5,"isTrigger":6,"usedByEffector":7,"density":8,"offset":9,"material":11},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.PolygonCollider2D":{"usedByComposite":0,"autoTiling":1,"points":2,"enabled":3,"isTrigger":4,"usedByEffector":5,"density":6,"offset":7,"material":9},"Luna.Unity.DTO.UnityEngine.Components.HingeJoint2D":{"useLimits":0,"limits":1,"useMotor":2,"motor":3,"anchor":4,"connectedAnchor":6,"autoConfigureConnectedAnchor":8,"connectedBody":9,"breakForce":11,"breakTorque":12,"enableCollision":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"44":[45],"46":[45],"47":[45],"48":[45],"49":[45],"50":[45],"51":[52],"53":[13],"54":[55],"56":[55],"57":[55],"58":[55],"59":[55],"60":[55],"61":[4],"62":[4],"63":[4],"64":[4],"65":[4],"66":[4],"8":[4],"67":[4],"68":[4],"69":[4],"70":[4],"71":[4],"72":[4],"73":[13],"74":[75],"76":[77],"78":[77],"32":[31],"79":[6],"80":[13],"81":[82],"83":[31],"84":[36,31],"85":[75],"86":[36,31],"87":[31],"88":[31],"89":[75,31],"90":[31,36],"91":[92],"93":[92],"94":[92],"95":[31],"96":[31],"35":[32],"37":[36,31],"43":[31],"34":[32],"97":[31],"98":[31],"99":[31],"100":[31],"101":[31],"102":[31],"103":[31],"104":[31],"105":[31],"27":[36,31],"106":[31],"107":[31],"108":[31],"109":[31],"29":[36,31],"110":[31],"111":[41],"112":[41],"42":[41],"113":[41],"114":[13],"115":[13]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Transform","UnityEngine.MonoBehaviour","SspMan","UnityEngine.Rigidbody2D","UnityEngine.BoxCollider2D","UnityEngine.SpriteRenderer","UnityEngine.Sprite","UnityEngine.HingeJoint2D","UnityEngine.PolygonCollider2D","UnityEngine.Material","SspPartHit","FxSprite","UnityEngine.Camera","UnityEngine.AudioListener","LayoutController","GameController","Snowfall","Potion","FollowHint","Fx","GameAudio","UnityEngine.AudioSource","UnityEngine.AudioClip","UnityEngine.GameObject","LunaController","UnityEngine.Texture2D","UnityEngine.UI.RawImage","MapTheme","UnityEngine.UI.Text","UnityEngine.UI.Button","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","DragZone","UiTween","UnityEngine.Font","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.UI.AspectRatioFitter","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.Mask","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.ScrollRect","UnityEngine.UI.Scrollbar","UnityEngine.UI.Slider","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.78f1";

Deserializers.productName = "SSP_V10";

Deserializers.lunaInitializationTime = "11/26/2026 08:21:17";

Deserializers.lunaDaysRunning = "0.1";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2611_TamNTM_RSNM_V07_YenTTH";

Deserializers.lunaAppID = "42071";

Deserializers.projectId = "b40b1a120fb8e82458c4fb3d775da064";

Deserializers.packagesInfo = "com.unity.timeline: 1.8.12\ncom.unity.ugui: 2.0.0";

Deserializers.externalJsLibraries = "";

Deserializers.androidLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.androidLink?window.$environment.packageConfig.androidLink:'Empty';

Deserializers.iosLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.iosLink?window.$environment.packageConfig.iosLink:'Empty';

Deserializers.base64Enabled = "True";

Deserializers.minifyEnabled = "True";

Deserializers.isForceUncompressed = "False";

Deserializers.isAntiAliasingEnabled = "False";

Deserializers.isRuntimeAnalysisEnabledForCode = "False";

Deserializers.runtimeAnalysisExcludedClassesCount = "1769";

Deserializers.runtimeAnalysisExcludedMethodsCount = "3490";

Deserializers.runtimeAnalysisExcludedModules = "physics3d, particle-system, reflection, mecanim-wasm";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "False";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "Android";

Deserializers.applicationIdentifier = "com.DefaultCompany.SSP_V10";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 24;

Deserializers.linearColorSpace = false;

Deserializers.buildID = "1cc61489-6e64-408a-8862-df41bc9a2fc1";

Deserializers.runtimeInitializeOnLoadInfos = [[["Unity","PerformanceTesting","PerformanceTest","ResetStaticsOnLoad"],["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","Timeline","AnimatorBindingCache","ResetStaticsOnLoad"],["UnityEngine","Timeline","TrackAsset","ResetStaticsOnLoad"],["UnityEngine","Timeline","AnimationPreviewUtilities","ResetStaticsOnLoad"],["Unity","PerformanceTesting","Data","RunSettings","ResetStaticsOnLoad"],["Unity","PerformanceTesting","PlayerCallbacks","ResetStaticsOnLoad"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

