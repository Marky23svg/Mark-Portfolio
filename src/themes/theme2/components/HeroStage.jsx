import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { vertexShader, fragmentShader } from "./heroShaders";
import { DEPTH, WAVE } from "./heroDepth";

const RADII = [175, 150, 122, 98, 76, 56];
const REST = { x: 600, y: 500 };

const clamp = (v) => Math.max(-1, Math.min(1, v));
const smoothstep = (a, b, x) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
// Frame-rate independent easing, where k is the step per 60fps frame
const ease = (k, dt) => 1 - Math.pow(1 - k, dt * 60);

function Scene({ urls, areaRef, full, calm }) {
  const textures = useLoader(THREE.TextureLoader, urls);
  const { size, invalidate } = useThree();
  const material = useRef(null);
  const input = useRef({ x: 0, y: 0, inside: false, last: -1e4, tiltX: 0, tiltY: 0 });
  const motion = useRef({ x: 0, y: 0, vx: 0, vy: 0, hover: 0, full: 0, time: 0, dots: RADII.map(() => ({ ...REST, r: 0 })) });

  const uniforms = useMemo(() => {
    const names = ["uPortrait", "uPortraitDepth", "uHelmet", "uHelmetDepth", "uOutline", "uOutlineDepth"];
    const entries = textures.map((texture, i) => {
      const isColor = i % 2 === 0;
      texture.flipY = false;
      texture.premultiplyAlpha = isColor;
      texture.colorSpace = THREE.NoColorSpace;
      texture.generateMipmaps = true;
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      texture.anisotropy = 4;
      texture.needsUpdate = true;
      return [names[i], { value: texture }];
    });
    return {
      ...Object.fromEntries(entries),
      uView: { value: new THREE.Vector2(1, 1) },
      uPointer: { value: new THREE.Vector2() },
      uFloat: { value: new THREE.Vector2() },
      uDots: { value: RADII.map(() => new THREE.Vector3()) },
      uTime: { value: 0 },
      uHover: { value: 0 },
      uFull: { value: 0 },
      uTurn: { value: 0 },
      uParallax: { value: 0 },
      uShift: { value: new THREE.Vector2() },
      uLift: { value: 0 },
      uHelmetDepthAmt: { value: 0 },
      uShadow: { value: 0 },
      uWavePos: { value: -0.2 },
      uWaveWidth: { value: WAVE.waveWidth },
      uWaveGlow: { value: 0 },
      uWaveAlpha: { value: 1 },
    };
  }, [textures]);

  // The only input listeners for the hero
  useEffect(() => {
    const area = areaRef.current;
    if (!area) return undefined;
    const state = input.current;
    const move = (e) => {
      state.x = e.clientX;
      state.y = e.clientY;
      state.inside = true;
      state.last = performance.now();
      invalidate();
    };
    const leave = () => {
      state.inside = false;
      invalidate();
    };
    const up = (e) => e.pointerType !== "mouse" && leave();
    const orient = (e) => {
      if (e.gamma == null || e.beta == null) return;
      state.tiltX = clamp(e.gamma / 45);
      state.tiltY = clamp((e.beta - 45) / 45);
    };
    const events = [["pointermove", move], ["pointerdown", move], ["pointerleave", leave], ["pointercancel", leave], ["pointerup", up]];
    events.forEach(([name, fn]) => area.addEventListener(name, fn, { passive: true }));
    window.addEventListener("deviceorientation", orient);
    return () => {
      events.forEach(([name, fn]) => area.removeEventListener(name, fn));
      window.removeEventListener("deviceorientation", orient);
    };
  }, [areaRef, invalidate]);

  useEffect(() => invalidate(), [full, invalidate, size]);

  // The only animation loop for the hero
  useFrame(({ gl }, delta) => {
    const u = material.current?.uniforms;
    if (!u) return;
    const state = input.current;
    const m = motion.current;
    const dt = Math.min(delta, 0.05);
    if (!calm) m.time += dt;

    const canvas = gl.domElement;
    const width = canvas.clientWidth || size.width;
    const height = canvas.clientHeight || size.height;
    const side = Math.min(width, height);
    const recede = parseFloat(areaRef.current?.closest(".theme2-page")?.style.getPropertyValue("--recede") || "0") > 0.001;
    // The camera keeps looking at a resting cursor; the reveal times out
    const active = !recede && state.inside;

    // Idle: a slow figure-eight
    let px = calm || recede ? 0 : Math.sin(m.time * 0.35) * DEPTH.idle + state.tiltX;
    let py = calm || recede ? 0 : Math.sin(m.time * 0.7) * DEPTH.idle * 0.5 + state.tiltY;
    let target = REST;
    if (state.inside && !calm && !recede) {
      const area = areaRef.current.getBoundingClientRect();
      // Soft limit: movement eases off as the cursor nears the edges
      px = Math.sin(clamp(((state.x - area.left) / area.width) * 2 - 1) * Math.PI / 2);
      py = Math.sin(clamp(((state.y - area.top) / area.height) * 2 - 1) * Math.PI / 2);
    }
    if (active) {
      const rect = canvas.getBoundingClientRect();
      target = {
        x: ((state.x - rect.left - (rect.width - side) / 2) / side) * 1206,
        y: ((state.y - rect.top - (rect.height - side)) / side) * 1206,
      };
    }

    // Critically damped spring: smooth start and stop, no overshoot
    if (recede) {
      m.vx = 0;
      m.vy = 0;
    } else {
      const damping = 2 * Math.sqrt(DEPTH.stiffness);
      m.vx += ((px - m.x) * DEPTH.stiffness - m.vx * damping) * dt;
      m.vy += ((py - m.y) * DEPTH.stiffness - m.vy * damping) * dt;
      m.x = calm ? 0 : m.x + m.vx * dt;
      m.y = calm ? 0 : m.y + m.vy * dt;
    }
    m.hover += ((active ? 1 : 0) - m.hover) * (calm ? 1 : ease(0.07, dt));
    m.full += ((full ? 1 : 0) - m.full) * (calm ? 1 : ease(0.08, dt));

    let lead = target;
    m.dots.forEach((dot, i) => {
      const k = calm ? 1 : ease(0.2 - i * 0.016, dt);
      dot.x += (lead.x - dot.x) * k;
      dot.y += (lead.y - dot.y) * k;
      lead = dot;
      // Wear helmet grows the first circle until it covers the whole helmet
      const goal = full && i === 0 ? 950 : active ? RADII[i] : 0;
      dot.r += (goal - dot.r) * (calm ? 1 : ease(0.1, dt));
      u.uDots.value[i].set(dot.x, dot.y, dot.r);
    });

    u.uView.value.set(width, height);
    u.uPointer.value.set(m.x, m.y);
    u.uFloat.value.set(0, calm ? 0 : Math.sin(m.time * 1.1) * 3);
    u.uTime.value = calm ? 2.2 : m.time;
    u.uHover.value = m.hover;
    const amount = calm ? 0 : DEPTH.intensity;
    u.uTurn.value = DEPTH.turn * amount;
    u.uParallax.value = DEPTH.parallax * amount;
    const stagePerPx = 1206 / side;
    u.uShift.value.set(
      m.x * (DEPTH.shiftX ?? DEPTH.shift ?? 0) * stagePerPx * amount,
      m.y * (DEPTH.shiftY ?? DEPTH.shift ?? 0) * stagePerPx * amount,
    );
    u.uLift.value = DEPTH.lift * amount;
    u.uHelmetDepthAmt.value = DEPTH.helmetDepth * amount;
    u.uShadow.value = DEPTH.shadow;
    u.uFull.value = m.full;

    const cycle = WAVE.waveDuration + WAVE.holdDuration + WAVE.resetDuration;
    const margin = WAVE.waveWidth + 0.06;
    let wavePos = 1 + margin;
    let waveGlow = 0;
    let waveAlpha = 1;
    if (!calm) {
      const t = m.time % cycle;
      if (t < WAVE.waveDuration) {
        const k = t / WAVE.waveDuration;
        wavePos = -margin + k * (1 + 2 * margin);
        waveGlow = WAVE.waveGlow * smoothstep(0, 0.06, k) * (1 - smoothstep(0.94, 1, k));
      } else if (t < WAVE.waveDuration + WAVE.holdDuration) {
        const k = (t - WAVE.waveDuration) / Math.max(0.001, WAVE.holdDuration);
        waveGlow = WAVE.waveGlow * (1 - smoothstep(0, 0.35, k));
      } else {
        const k = (t - WAVE.waveDuration - WAVE.holdDuration) / Math.max(0.001, WAVE.resetDuration);
        waveAlpha = 1 - smoothstep(0, 1, k);
      }
    }
    u.uWavePos.value = wavePos;
    u.uWaveWidth.value = WAVE.waveWidth;
    u.uWaveGlow.value = waveGlow;
    u.uWaveAlpha.value = waveAlpha;
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial ref={material} uniforms={uniforms} vertexShader={vertexShader} fragmentShader={fragmentShader} transparent />
    </mesh>
  );
}

const hasWebGL = () => {
  const gl = document.createElement("canvas").getContext("webgl2");
  gl?.getExtension("WEBGL_lose_context")?.loseContext();
  return Boolean(gl);
};

export default function HeroStage({ urls, areaRef, full, fallbackSrc, className = "" }) {
  const wrapper = useRef(null);
  const [supported] = useState(hasWebGL);
  const [visible, setVisible] = useState(true);
  const [calm, setCalm] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setCalm(query.matches);
    query.addEventListener("change", change);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(wrapper.current);
    return () => {
      query.removeEventListener("change", change);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={wrapper} className={className} role="img" aria-label="Portrait with an interactive helmet reveal">
      {!supported ? (
        <img src={fallbackSrc} alt="" className="h-full w-full object-contain object-bottom" />
      ) : (
      <Canvas
        flat
        dpr={[1, 1.5]}
        resize={{ offsetSize: true, scroll: false }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        frameloop={!visible ? "never" : calm ? "demand" : "always"}
      >
        <Suspense fallback={null}>
          <Scene urls={urls} areaRef={areaRef} full={full} calm={calm} />
        </Suspense>
      </Canvas>
      )}
    </div>
  );
}
