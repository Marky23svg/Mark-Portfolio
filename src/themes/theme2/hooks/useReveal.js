import { useEffect, useRef } from "react";

const RADII = [175, 150, 122, 98, 76, 56];

export function useReveal(area, full) {
  const svgRef = useRef(null);
  const dotsRef = useRef([]);
  const fullRef = useRef(full);

  useEffect(() => {
    fullRef.current = full;
  }, [full]);

  useEffect(() => {
    const stage = area.current;
    const svg = svgRef.current;
    if (!stage || !svg) return undefined;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dots = RADII.map(() => ({ x: 600, y: 500, s: 0 }));
    let tx = 600;
    let ty = 500;
    let last = -1e4;
    let inside = false;
    let frame = 0;

    const move = (e) => {
      const matrix = svg.getScreenCTM();
      if (!matrix) return;
      const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse());
      tx = p.x;
      ty = p.y;
      inside = true;
      last = performance.now();
    };
    const leave = () => {
      inside = false;
    };

    const tick = (t) => {
      const idle = !inside || t - last > 3000;
      if (idle && !calm) {
        tx = 600 + Math.sin(t / 900) * 260;
        ty = 500 + Math.cos(t / 1300) * 220;
      }
      let px = tx;
      let py = ty;
      dots.forEach((d, i) => {
        const k = calm ? 1 : 0.22 - i * 0.018;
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
      frame = requestAnimationFrame(tick);
    };

    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerdown", move);
    stage.addEventListener("pointerleave", leave);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerdown", move);
      stage.removeEventListener("pointerleave", leave);
    };
  }, [area]);

  return { svgRef, dotsRef, count: RADII.length };
}
