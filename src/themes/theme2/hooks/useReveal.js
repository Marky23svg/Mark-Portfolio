import { useEffect, useRef } from "react";

const RADII = [175, 150, 122, 98, 76, 56];
const SAMPLE = 32;

function loadDepthProfile(url) {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = SAMPLE;
      canvas.height = SAMPLE;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) {
        resolve({ mean: 0.5, gx: 0, gy: 0 });
        return;
      }
      ctx.drawImage(image, 0, 0, SAMPLE, SAMPLE);
      const { data } = ctx.getImageData(0, 0, SAMPLE, SAMPLE);
      let sum = 0;
      let left = 0;
      let right = 0;
      let top = 0;
      let bottom = 0;
      for (let y = 0; y < SAMPLE; y++) {
        for (let x = 0; x < SAMPLE; x++) {
          const v = data[(y * SAMPLE + x) * 4] / 255;
          sum += v;
          if (x < SAMPLE / 2) left += v;
          else right += v;
          if (y < SAMPLE / 2) top += v;
          else bottom += v;
        }
      }
      const count = SAMPLE * SAMPLE;
      resolve({
        mean: sum / count,
        gx: (right - left) / Math.max(sum, 1),
        gy: (bottom - top) / Math.max(sum, 1),
      });
    };
    image.onerror = () => resolve({ mean: 0.5, gx: 0, gy: 0 });
    image.src = url;
  });
}

export function useReveal({
  full,
  pointerClientRef,
  pointerRef,
  helmetRef,
  helmetDepthUrl,
  outlineDepthUrl,
}) {
  const svgRef = useRef(null);
  const dotsRef = useRef([]);
  const outlineBaseRef = useRef(null);
  const outlineHoverRef = useRef(null);
  const outlineMaskCircleRef = useRef(null);
  const outlineDisplaceRef = useRef(null);
  const outlineBreatheRef = useRef(null);
  const fullRef = useRef(full);

  useEffect(() => {
    fullRef.current = full;
  }, [full]);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || !pointerClientRef) return undefined;
    let cancelled = false;
    let helmetProfile = { mean: 0.5, gx: 0, gy: 0 };
    let outlineProfile = { mean: 0.5, gx: 0, gy: 0 };

    Promise.all([loadDepthProfile(helmetDepthUrl), loadDepthProfile(outlineDepthUrl)])
      .then(([helmet, outline]) => {
        if (cancelled) return;
        helmetProfile = helmet;
        outlineProfile = outline;
      });

    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dots = RADII.map(() => ({ x: 600, y: 500, s: 0 }));
    let tx = 600;
    let ty = 500;
    let last = -1e4;
    let seen = -1;
    let hover = 0;
    let frame = 0;

    const tick = (t) => {
      const pointer = pointerClientRef.current;
      const inside = Boolean(pointer?.inside);
      if (pointer && inside && pointer.last !== seen) {
        const matrix = svg.getScreenCTM();
        if (matrix) {
          const p = new DOMPoint(pointer.clientX, pointer.clientY).matrixTransform(matrix.inverse());
          tx = p.x;
          ty = p.y;
          last = pointer.last;
          seen = pointer.last;
        }
      }

      const idle = !inside || t - last > 3000;
      const active = inside && t - last < 900;
      if (idle && !calm) {
        tx = 600 + Math.sin(t / 1600) * 45;
        ty = 500 + Math.cos(t / 2100) * 35;
      }

      hover += ((active ? 1 : 0) - hover) * (calm ? 1 : active ? 0.055 : 0.08);

      let px = tx;
      let py = ty;
      dots.forEach((d, i) => {
        const k = calm ? 1 : 0.2 - i * 0.016;
        d.x += (px - d.x) * k;
        d.y += (py - d.y) * k;
        px = d.x;
        py = d.y;
        const goal = fullRef.current ? (i ? RADII[i] : 950) : calm && idle ? 0 : RADII[i];
        d.s += (goal - d.s) * (calm ? 1 : 0.1);
        const c = dotsRef.current[i];
        c?.setAttribute("cx", String(d.x));
        c?.setAttribute("cy", String(d.y));
        c?.setAttribute("r", String(d.s));
      });

      const p = pointerRef?.current || { x: 0, y: 0, active: 0 };
      const calmPointer = calm ? 0 : 1;
      const helmetX = (p.x * 1.5 + helmetProfile.gx * 1.2) * calmPointer;
      const helmetY = (p.y * 1.1 + helmetProfile.gy * 1.2) * calmPointer;
      const outlineX = (p.x * 2.1 + outlineProfile.gx * 1.5) * calmPointer;
      const outlineY = (p.y * 1.6 + outlineProfile.gy * 1.5) * calmPointer;

      const helmet = helmetRef?.current;
      if (helmet) {
        helmet.style.transform = `translate(${helmetX.toFixed(2)}px, ${helmetY.toFixed(2)}px)`;
      }

      const base = outlineBaseRef.current;
      const hoverLayer = outlineHoverRef.current;
      const maskCircle = outlineMaskCircleRef.current;
      const disp = outlineDisplaceRef.current;
      const breathe = outlineBreatheRef.current;
      const pulse = calm ? 0.85 : 0.78 + (Math.sin(t / 1400) * 0.5 + 0.5) * 0.18;
      const pulseScale = calm ? 1 : 1 + (Math.sin(t / 1400) * 0.5 + 0.5) * 0.006;
      const ox = (dots[0].x - 600) * 0.01;
      const oy = (dots[0].y - 500) * 0.01;

      if (breathe) {
        const phase = calm ? 0.5 : 0.5 - 0.5 * Math.cos(t / 1400);
        const centerY = 120 + phase * 860;
        const band = calm ? 300 : 200;
        breathe.setAttribute("y1", String((centerY - band).toFixed(1)));
        breathe.setAttribute("y2", String((centerY + band).toFixed(1)));
      }

      if (base) {
        base.style.opacity = String(pulse * (1 - hover * 0.2));
        base.style.transform = `translate(${(outlineX + ox * hover * 0.3).toFixed(2)}px, ${(outlineY + oy * hover * 0.3).toFixed(2)}px) scale(${pulseScale.toFixed(4)})`;
        base.style.transformOrigin = "600px 494px";
      }
      if (hoverLayer) {
        hoverLayer.style.opacity = String(0.22 + hover * 0.7);
        hoverLayer.style.transform = `translate(${(outlineX + ox * hover * 0.6).toFixed(2)}px, ${(outlineY + oy * hover * 0.6).toFixed(2)}px)`;
      }
      if (maskCircle) {
        maskCircle.setAttribute("cx", String(dots[0].x));
        maskCircle.setAttribute("cy", String(dots[0].y));
        maskCircle.setAttribute("r", String(120 + hover * 180));
      }
      if (disp) {
        disp.setAttribute("scale", String((calm ? 0 : hover * (1.6 + Math.sin(t / 190) * 0.4)).toFixed(2)));
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [helmetDepthUrl, outlineDepthUrl, helmetRef, pointerClientRef, pointerRef]);

  return { svgRef, dotsRef, outlineBaseRef, outlineHoverRef, outlineMaskCircleRef, outlineDisplaceRef, outlineBreatheRef, count: RADII.length };
}
