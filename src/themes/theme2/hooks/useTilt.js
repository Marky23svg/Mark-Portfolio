import { useEffect, useRef } from "react";

export function useTilt() {
  const areaRef = useRef(null);
  const targetRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, tx: 0, ty: 0, active: 0 });
  const pointerClientRef = useRef({ clientX: 600, clientY: 500, inside: false, last: -1e4 });

  useEffect(() => {
    const area = areaRef.current;
    const el = targetRef.current;
    if (!area || !el) return undefined;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    const front = () => el.querySelector("[data-depth]");
    const p = pointerRef.current;
    const c = pointerClientRef.current;

    let tx = 0;
    let ty = 0;
    let ta = 0;
    let x = 0;
    let y = 0;
    let a = 0;
    let frame = 0;
    let last = performance.now();
    let usingOrientation = false;
    let touchUntil = 0;

    const setTarget = (nx, ny, active) => {
      tx = Math.max(-1, Math.min(1, nx));
      ty = Math.max(-1, Math.min(1, ny));
      ta = active;
    };

    const move = (e) => {
      c.clientX = e.clientX;
      c.clientY = e.clientY;
      c.inside = true;
      c.last = performance.now();

      if (e.pointerType === "touch") {
        touchUntil = performance.now() + 1800;
        return;
      }
      const r = area.getBoundingClientRect();
      setTarget(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1, 1);
    };

    const leave = () => {
      c.inside = false;
      tx = 0;
      ty = 0;
      ta = 0;
    };

    const up = (e) => {
      if (e.pointerType !== "mouse") leave();
    };

    const onOrient = (e) => {
      if (e.gamma == null || e.beta == null) return;
      usingOrientation = true;
      setTarget(e.gamma / 45, (e.beta - 45) / 45, 1);
    };

    const tick = (now) => {
      if (reduce) {
        p.x = 0;
        p.y = 0;
        p.tx = 0;
        p.ty = 0;
        p.active = 0;
        frame = requestAnimationFrame(tick);
        return;
      }

      if (!fine.matches && !usingOrientation && now > touchUntil) {
        const t = now / 1000;
        tx = Math.sin(t * 0.28) * 0.06;
        ty = Math.cos(t * 0.22) * 0.045;
        ta = 0.5;
      }

      const k = 1 - Math.exp(-(now - last) / 180);
      last = now;
      x += (tx - x) * k;
      y += (ty - y) * k;
      a += (ta - a) * k;

      p.x = x;
      p.y = y;
      p.tx = tx;
      p.ty = ty;
      p.active = a;

      el.style.transform =
        `translate3d(${(x * 4).toFixed(2)}px, ${(y * 3).toFixed(2)}px, 0) rotateX(${(-y * 1.8).toFixed(2)}deg) rotateY(${(x * 2.4).toFixed(2)}deg) scale(${(1 + a * 0.012).toFixed(4)})`;
      const f = front();
      if (f) f.style.transform = "";
      frame = requestAnimationFrame(tick);
    };

    area.addEventListener("pointermove", move);
    area.addEventListener("pointerdown", move);
    area.addEventListener("pointerleave", leave);
    area.addEventListener("pointercancel", leave);
    area.addEventListener("pointerup", up);
    window.addEventListener("deviceorientation", onOrient, true);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerdown", move);
      area.removeEventListener("pointerleave", leave);
      area.removeEventListener("pointercancel", leave);
      area.removeEventListener("pointerup", up);
      window.removeEventListener("deviceorientation", onOrient, true);
      el.style.transform = "";
      const f = front();
      if (f) f.style.transform = "";
      p.x = 0;
      p.y = 0;
      p.tx = 0;
      p.ty = 0;
      p.active = 0;
      c.inside = false;
    };
  }, []);

  return { areaRef, targetRef, pointerRef, pointerClientRef };
}
