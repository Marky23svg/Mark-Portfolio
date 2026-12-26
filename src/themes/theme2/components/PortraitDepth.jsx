import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = `
  uniform sampler2D uDepth;
  uniform vec2 uPointer;
  uniform vec2 uResolution;
  uniform float uImageAspect;
  uniform float uShiftX;
  uniform float uStrength;
  varying vec2 vUv;

  vec2 meetUv(vec2 uv, vec2 res, float imageAspect, float shiftX) {
    float viewAspect = res.x / max(res.y, 1.0);
    vec2 rect = vec2(min(1.0, imageAspect / viewAspect), min(1.0, viewAspect / imageAspect));
    vec2 start = vec2((1.0 - rect.x) * 0.5 + shiftX, 0.0);
    return (uv - start) / rect;
  }

  void main() {
    vUv = uv;
    vec2 baseUv = meetUv(uv, uResolution, uImageAspect, uShiftX);
    float inside = step(0.0, baseUv.x) * step(baseUv.x, 1.0) * step(0.0, baseUv.y) * step(baseUv.y, 1.0);
    float edge = smoothstep(0.0, 0.14, baseUv.x) * smoothstep(0.0, 0.14, 1.0 - baseUv.x)
               * smoothstep(0.0, 0.14, baseUv.y) * smoothstep(0.0, 0.14, 1.0 - baseUv.y);
    float depth = texture2D(uDepth, clamp(baseUv, 0.002, 0.998)).r;
    vec3 pos = position;
    pos.z += (depth - 0.5) * uStrength * inside * edge;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragmentShader = `
  uniform sampler2D uImage;
  uniform sampler2D uDepth;
  uniform vec2 uPointer;
  uniform vec2 uResolution;
  uniform float uImageAspect;
  uniform float uShiftX;
  uniform float uParallax;

  varying vec2 vUv;

  vec2 meetUv(vec2 uv, vec2 res, float imageAspect, float shiftX) {
    float viewAspect = res.x / max(res.y, 1.0);
    vec2 rect = vec2(min(1.0, imageAspect / viewAspect), min(1.0, viewAspect / imageAspect));
    vec2 start = vec2((1.0 - rect.x) * 0.5 + shiftX, 0.0);
    return (uv - start) / rect;
  }

  void main() {
    vec2 baseUv = meetUv(vUv, uResolution, uImageAspect, uShiftX);
    if (baseUv.x < 0.0 || baseUv.x > 1.0 || baseUv.y < 0.0 || baseUv.y > 1.0) {
      gl_FragColor = vec4(1.0);
      return;
    }

    float depth = texture2D(uDepth, clamp(baseUv, 0.002, 0.998)).r;
    vec2 offset = uPointer * (depth - 0.5) * uParallax;
    vec2 sampleUv = clamp(baseUv + offset, 0.001, 0.999);
    vec4 color = texture2D(uImage, sampleUv);
    gl_FragColor = vec4(mix(vec3(1.0), color.rgb, color.a), 1.0);
  }
`;

function usePortraitTextures(imageUrl, depthUrl) {
  const textures = useMemo(() => {
    const loader = new THREE.TextureLoader();
    const image = loader.load(imageUrl);
    const depth = loader.load(depthUrl);
    image.colorSpace = THREE.NoColorSpace;
    image.minFilter = THREE.LinearFilter;
    image.magFilter = THREE.LinearFilter;
    image.generateMipmaps = false;
    depth.colorSpace = THREE.NoColorSpace;
    depth.minFilter = THREE.LinearFilter;
    depth.magFilter = THREE.LinearFilter;
    depth.generateMipmaps = false;
    return { image, depth };
  }, [imageUrl, depthUrl]);

  useEffect(() => () => {
    textures.image.dispose();
    textures.depth.dispose();
  }, [textures]);

  return textures;
}

function Scene({ imageUrl, depthUrl, pointerRef, reduce }) {
  const { viewport, size } = useThree();
  const { image, depth } = usePortraitTextures(imageUrl, depthUrl);
  const material = useRef(null);

  useFrame((state) => {
    const uniforms = material.current?.uniforms;
    if (!uniforms) return;
    const p = pointerRef?.current || { x: 0, y: 0, active: 0 };
    const t = state.clock.elapsedTime;
    const idleX = reduce ? 0 : Math.sin(t * 0.22) * 0.035 * (1 - Math.min(1, p.active));
    const idleY = reduce ? 0 : Math.cos(t * 0.18) * 0.025 * (1 - Math.min(1, p.active));
    const x = THREE.MathUtils.clamp(p.x + idleX, -1, 1);
    const y = THREE.MathUtils.clamp(p.y + idleY, -1, 1);

    uniforms.uPointer.value.set(x, y);
    uniforms.uResolution.value.set(size.width, size.height);
    uniforms.uShiftX.value = -2 / Math.max(size.width, 1);
    if (image.image?.width && image.image?.height) {
      uniforms.uImageAspect.value = image.image.width / image.image.height;
    }
  });

  return (
    <mesh scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1, 96, 96]} />
      <shaderMaterial
        ref={material}
        uniforms={{
          uImage: { value: image },
          uDepth: { value: depth },
          uPointer: { value: new THREE.Vector2(0, 0) },
          uResolution: { value: new THREE.Vector2(1, 1) },
          uImageAspect: { value: 1 },
          uShiftX: { value: 0 },
          uStrength: { value: 0.06 },
          uParallax: { value: 0.0035 },
        }}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
      />
    </mesh>
  );
}

export default function PortraitDepth({ imageUrl, depthUrl, pointerRef, className = "" }) {
  const reduce =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <div className={className} aria-hidden="true">
      <Canvas
        flat
        camera={{ position: [0, 0, 1.2], fov: 35 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        frameloop={reduce ? "demand" : "always"}
      >
        <Suspense fallback={null}>
          <Scene imageUrl={imageUrl} depthUrl={depthUrl} pointerRef={pointerRef} reduce={reduce} />
        </Suspense>
      </Canvas>
    </div>
  );
}
