import { useEffect, useRef } from "react";

export function useTilt() {
  const areaRef = useRef(null);
  const targetRef = useRef(null);

  useEffect(() => {
    const area = areaRef.current;
    const el = targetRef.current;
    if (!area || !el) return undefined;
    const ok = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!ok.matches) return undefined;

    const front = el.querySelector("[data-depth]");
    let tx = 0;
    let ty = 0;
    let ta = 0;
    let x = 0;
    let y = 0;
    let a = 0;
    let frame = 0;
    let last = performance.now();

    const move = (e) => {
      const r = area.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      ta = 1;
    };
    const leave = () => {
      tx = 0;
      ty = 0;
      ta = 0;
    };

    const tick = (now) => {
      const k = 1 - Math.exp(-(now - last) / 140);
      last = now;
      x += (tx - x) * k;
      y += (ty - y) * k;
      a += (ta - a) * k;
      el.style.transform =
        `translate3d(${x * 10}px, ${y * 8}px, 0) rotateX(${-y * 5}deg) rotateY(${x * 7}deg) scale(${1 + a * 0.04})`;
      if (front) front.style.transform = `translate3d(${x * 5}px, ${y * 4}px, 30px)`;
      frame = requestAnimationFrame(tick);
    };

    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", leave);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
      el.style.transform = "";
      if (front) front.style.transform = "";
    };
  }, []);

  return { areaRef, targetRef };
}
