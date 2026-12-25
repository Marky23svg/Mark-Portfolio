import { useMemo } from "react";

export default function TopographicBackdrop({ className = "", opacity = 0.09 }) {
  const paths = useMemo(() => {
    const rings = [];
    for (let r = 0; r < 14; r += 1) {
      const radius = 90 + r * 62;
      const points = [];
      for (let i = 0; i <= 72; i += 1) {
        const angle = (i / 72) * Math.PI * 2;
        const wobble =
          1 +
          0.09 * Math.sin(angle * 3 + r * 0.35) +
          0.05 * Math.cos(angle * 5 - r * 0.2);
        const x = 620 + Math.cos(angle) * radius * wobble * 1.25;
        const y = 420 + Math.sin(angle) * radius * wobble * 0.78;
        points.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`);
      }
      rings.push(`${points.join(" ")} Z`);
    }
    return rings;
  }, []);

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 900"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      style={{ opacity }}
    >
      <g fill="none" stroke="currentColor" strokeWidth="1">
        {paths.map((d, index) => (
          <path key={index} d={d} />
        ))}
      </g>
    </svg>
  );
}
