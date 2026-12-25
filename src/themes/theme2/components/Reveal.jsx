import { motion as Motion, useReducedMotion } from "framer-motion";

export default function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
  distance = 24,
}) {
  const reducedMotion = useReducedMotion();
  const offset = reducedMotion ? 0 : distance;
  const initial =
    direction === "left"
      ? { opacity: 0, x: -offset }
      : direction === "right"
        ? { opacity: 0, x: offset }
        : direction === "none"
          ? { opacity: 0 }
          : { opacity: 0, y: offset };

  return (
    <Motion.div
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: reducedMotion ? 0 : 0.75,
        delay: reducedMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </Motion.div>
  );
}
