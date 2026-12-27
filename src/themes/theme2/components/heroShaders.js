
export const vertexShader = `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy * 2.0, 0.0, 1.0);
  }
`;

// All coordinates are in the 1206 x 1206 "stage" space, origin top-left.
export const fragmentShader = `
  uniform sampler2D uPortrait, uPortraitDepth, uHelmet, uHelmetDepth, uOutline, uOutlineDepth;
  uniform vec2 uView;
  uniform vec2 uPointer;
  uniform vec2 uFloat;
  uniform vec3 uDots[6];
  uniform float uTime;
  uniform float uHover;
  uniform float uFull;
  uniform float uTurn, uParallax, uLift, uHelmetDepthAmt, uShadow;
  uniform vec2 uShift;

  varying vec2 vUv;

  const float FACE_DEPTH = 0.55;
  const float HELMET_FRONT = 0.8;

  const vec4 HELMET = vec4(245.0, 140.0, 700.0, 713.0);

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);

    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  float inside(vec2 uv) {
    vec2 s = step(vec2(0.0), uv) * step(uv, vec2(1.0));
    return s.x * s.y;
  }

  // Perspective camera movement
  vec2 perspective(vec2 q) {
    vec2 centre = vec2(603.0, 620.0);
    vec2 p = (q - centre) / 603.0;

    float w = 1.0 + dot(p, uPointer) * uTurn;

    return centre + p / w * 603.0;
  }

  // Portrait depth
  float portraitDepth(vec2 uv) {
    return max(
      texture2D(uPortraitDepth, clamp(uv, 0.0, 1.0), 3.5).r,
      0.38
    );
  }

  // Portrait parallax
  vec2 warpPortrait(vec2 uv) {
    vec2 move = uPointer * uParallax / 1206.0;
    vec2 source = uv;

    for (int i = 0; i < 4; i++) {
      source = uv - move * (portraitDepth(source) - FACE_DEPTH);
    }

    return source;
  }

  // Helmet depth displacement
  vec2 warpHelmet(sampler2D depthMap, vec2 uv) {
    float depth = texture2D(
      depthMap,
      clamp(uv, 0.0, 1.0),
      2.5
    ).r;

    return uv - uPointer * (depth - HELMET_FRONT)
      * uHelmetDepthAmt / HELMET.zw;
  }

  // Smooth minimum for organic cursor reveal
  float smin(float a, float b, float k) {
    float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);

    return mix(b, a, h) - k * h * (1.0 - h);
  }

  // Smooth automatic cursor movement
  vec2 splashPath(float t) {
    return vec2(
      0.5 + sin(t * 0.55) * 0.28 + sin(t * 0.25) * 0.08,
      0.5 + cos(t * 0.42) * 0.20 + sin(t * 0.65) * 0.06
    );
  }

  // Idle reveal using the same shape and softness as the hover cursor
  float idleSplashReveal(vec2 uv) {
    float t = uTime * 0.8;

    // Automatic cursor position
    vec2 center = splashPath(t);

    // Same distance calculation as the hover cursor
    float dist = length((uv - center) * HELMET.zw);

    // Same organic edge distortion
    dist += (
      noise(uv * 12.0 + t * 0.35) - 0.5
    ) * 46.0;

    // Same soft edge as the hover cursor
    float reveal = 1.0 - smoothstep(-10.0, 14.0, dist);

    return reveal;
  }

  void main() {
    float side = min(uView.x, uView.y);

    vec2 px = vec2(
      vUv.x * uView.x,
      (1.0 - vUv.y) * uView.y
    );

    vec2 origin = vec2(
      (uView.x - side) * 0.5,
      uView.y - side
    );

    vec2 q = (px - origin) / side * 1206.0;

    vec2 world = perspective(q);
    vec2 subject = uShift;

    // Portrait
    vec2 pUv = (
      world - subject + vec2(2.0 * 1206.0 / side, 0.0)
    ) / 1206.0;

    pUv.y = min(pUv.y, 0.998);

    vec2 pd = warpPortrait(pUv);
    pd.y = min(pd.y, 0.998);

    vec4 face = texture2D(
      uPortrait,
      clamp(pd, 0.001, 0.999)
    ) * inside(pUv);

    // Portrait shadow
    vec2 behind = pUv
      + uPointer * vec2(0.02, 0.014)
      - vec2(0.0, 0.008);

    float shadow = texture2D(
      uPortrait,
      clamp(behind, 0.001, 0.999),
      5.0
    ).a * inside(behind);

    float shadowA = shadow * uShadow * (1.0 - face.a);

    vec4 acc = vec4(0.0, 0.0, 0.0, shadowA);

    acc = acc * (1.0 - face.a) + face;

    // Helmet positioning
    vec2 shift = subject + uPointer * uLift + uFloat;

    vec2 local = (world - shift - HELMET.xy) / HELMET.zw;

    // Cursor reveal
    float dist = 1e4;

    for (int i = 0; i < 6; i++) {
      if (uDots[i].z > 1.0) {
        dist = smin(
          dist,
          length(q - uDots[i].xy) - uDots[i].z,
          60.0
        );
      }
    }

    dist += (
      noise(q * 0.012 + uTime * 0.35) - 0.5
    ) * 46.0;

    float cursorReveal = 1.0 - smoothstep(-10.0, 14.0, dist);

    // Idle splash animation
    float idleReveal = idleSplashReveal(local);

    // Fade idle animation when mouse is active
    float idleVisibility = 1.0 - smoothstep(0.0, 0.25, uHover);

    // Mouse reveal takes priority
    float reveal = max(
      idleReveal * idleVisibility,
      cursorReveal
    );

    // Full helmet reveal
    reveal = max(
      reveal,
      smoothstep(0.98, 1.0, uFull)
    );

    // Helmet outline
    vec2 od = warpHelmet(uOutlineDepth, local);

    float line = texture2D(
      uOutline,
      clamp(od, 0.0, 1.0)
    ).a * inside(local);

    // Continuous scanner — instantly resets at the bottom
    float waveDuration = 0.8;
    float wavePos = mod(uTime, waveDuration) / waveDuration;

    // Scanner thickness
    float waveWidth = 0.25;
    float edgeSoftness = 0.012;

    // Only the area directly underneath the scanner becomes invisible
    float scannerMask = 1.0 - smoothstep(
      waveWidth * 0.5,
      waveWidth,
      abs(local.y - wavePos)
    );

    // Everything except the scanner area remains visible
    float outlineVisibility = 1.0 - scannerMask;

    // Outline opacity
    float outlineOpacity = 0.2;

    float finalOutlineAlpha =
      line * outlineOpacity * outlineVisibility * (1.0 - reveal);

    vec4 outline = vec4(
      vec3(0.32),
      finalOutlineAlpha
    );

    acc = acc * (1.0 - outline.a)
      + vec4(outline.rgb * outline.a, outline.a);

    // Colored helmet
    vec2 hd = warpHelmet(uHelmetDepth, local);

    vec4 helmet = texture2D(
      uHelmet,
      clamp(hd, 0.0, 1.0)
    ) * inside(local) * reveal;

    acc = acc * (1.0 - helmet.a) + helmet;

    gl_FragColor = acc;
  }
`;
