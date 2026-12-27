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
  uniform vec2 uView;       // canvas size in CSS px
  uniform vec2 uPointer;    // eased, -1..1
  uniform vec2 uFloat;      // idle helmet float, stage units
  uniform vec3 uDots[6];    // x, y, radius of the reveal trail
  uniform float uTime;
  uniform float uHover;
  uniform float uFull;
  uniform float uTurn, uParallax, uLift, uHelmetDepthAmt, uShadow;
  uniform vec2 uShift;
  varying vec2 vUv;

  // Depth value of the face: it stays put while nearer and farther areas move around it
  const float FACE_DEPTH = 0.55;
  const float HELMET_FRONT = 0.8;

 const vec4 HELMET = vec4(260.0, 155.5, 684.0, 697.0);

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }

  float inside(vec2 uv) {
    vec2 s = step(vec2(0.0), uv) * step(uv, vec2(1.0));
    return s.x * s.y;
  }

  // A little camera yaw and pitch: the flat stage is projected in perspective
  vec2 perspective(vec2 q) {
    vec2 centre = vec2(603.0, 620.0);
    vec2 p = (q - centre) / 603.0;
    float w = 1.0 + dot(p, uPointer) * uTurn;
    return centre + p / w * 603.0;
  }

  // Blurred depth (mip bias) keeps eyes, nose and mouth from bending. The floor
  // gives the silhouette the same depth as the subject, so edges do not smear.
  float portraitDepth(vec2 uv) {
    return max(texture2D(uPortraitDepth, clamp(uv, 0.0, 1.0), 3.5).r, 0.38);
  }

  // Find which source pixel lands here: a few fixed-point steps, less tearing
  vec2 warpPortrait(vec2 uv) {
    vec2 move = uPointer * uParallax / 1206.0;
    vec2 source = uv;
    for (int i = 0; i < 4; i++) {
      source = uv - move * (portraitDepth(source) - FACE_DEPTH);
    }
    return source;
  }

  vec2 warpHelmet(sampler2D depthMap, vec2 uv) {
    float depth = texture2D(depthMap, clamp(uv, 0.0, 1.0), 2.5).r;
    return uv - uPointer * (depth - HELMET_FRONT) * uHelmetDepthAmt / HELMET.zw;
  }

  float smin(float a, float b, float k) {
    float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
    return mix(b, a, h) - k * h * (1.0 - h);
  }

  void main() {
    float side = min(uView.x, uView.y);
    vec2 px = vec2(vUv.x * uView.x, (1.0 - vUv.y) * uView.y);
    vec2 origin = vec2((uView.x - side) * 0.5, uView.y - side);
    vec2 q = (px - origin) / side * 1206.0;

    vec2 world = perspective(q);
    vec2 subject = uShift;

    // Portrait (premultiplied alpha). The bottom row is extended,
    // so the jacket never lifts off the edge of the screen.
    vec2 pUv = (world - subject + vec2(2.0 * 1206.0 / side, 0.0)) / 1206.0;
    pUv.y = min(pUv.y, 0.998);
    vec2 pd = warpPortrait(pUv);
    pd.y = min(pd.y, 0.998);
    vec4 face = texture2D(uPortrait, clamp(pd, 0.001, 0.999)) * inside(pUv);

    // Soft shadow on the backdrop moves against the camera, separating the layers
    vec2 behind = pUv + uPointer * vec2(0.02, 0.014) - vec2(0.0, 0.008);
    float shadow = texture2D(uPortrait, clamp(behind, 0.001, 0.999), 5.0).a * inside(behind);
    float shadowA = shadow * uShadow * (1.0 - face.a);
    vec4 acc = vec4(0.0, 0.0, 0.0, shadowA);
    acc = acc * (1.0 - face.a) + face;

    // Helmet layers follow the head, then lift a little in front of it
    vec2 shift = subject + uPointer * uLift + uFloat;
    vec2 local = (world - shift - HELMET.xy) / HELMET.zw;

    // Organic reveal trail
    float dist = 1e4;
    for (int i = 0; i < 6; i++) {
      if (uDots[i].z > 1.0) dist = smin(dist, length(q - uDots[i].xy) - uDots[i].z, 60.0);
    }
    dist += (noise(q * 0.012 + uTime * 0.35) - 0.5) * 46.0;
    float reveal = max(1.0 - smoothstep(-10.0, 14.0, dist), smoothstep(0.98, 1.0, uFull));

    // Outline with a wavy band travelling up and down
    vec2 od = warpHelmet(uOutlineDepth, local);
    float line = texture2D(uOutline, clamp(od, 0.0, 1.0)).a * inside(local);
    float y = local.y
      + 0.035 * sin(local.x * 11.0 + uTime * 1.3)
      + 0.018 * sin(local.x * 23.0 - uTime * 1.9)
      + 0.05 * (noise(local * 7.0 + uTime * 0.25) - 0.5);
    float centre = 0.5 - 0.6 * cos(uTime * 0.7);
    float band = 1.0 - smoothstep(0.08, 0.3, abs(y - centre));
    float near = 1.0 - smoothstep(80.0, 300.0, length(q - uDots[0].xy));
    float strength = clamp(0.28 + 0.72 * max(band, near * uHover), 0.0, 1.0);
    vec4 outline = vec4(vec3(0.32), line * strength * (1.0 - reveal));
    acc = acc * (1.0 - outline.a) + vec4(outline.rgb * outline.a, outline.a);

    // Colour helmet
    vec2 hd = warpHelmet(uHelmetDepth, local);
    vec4 helmet = texture2D(uHelmet, clamp(hd, 0.0, 1.0)) * inside(local) * reveal;
    acc = acc * (1.0 - helmet.a) + helmet;

    gl_FragColor = acc;
  }
`;
