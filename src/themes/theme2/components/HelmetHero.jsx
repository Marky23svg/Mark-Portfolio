
import { useState } from "react";
import portrait from "../assets/MarkTheme2.jpg";
import helmet from "../assets/MarkHelmet.png";
import { useTilt } from "../hooks/useTilt";
import { useReveal } from "../hooks/useReveal";

export default function HelmetHero({ className = "" }) {
  const [full, setFull] = useState(false);
  const { areaRef, targetRef } = useTilt();
  const { svgRef, dotsRef, count } = useReveal(areaRef, full);

  return (
    <div
      ref={areaRef}
      className={`relative h-[100svh] min-h-[600px] overflow-hidden bg-white touch-pan-y [perspective:1000px] ${className}`}
    >
      {/* Portrait */}
      <div
        ref={targetRef}
        className="absolute inset-0 overflow-hidden"
      >
        <svg
          ref={svgRef}
          viewBox="0 0 1206 1206"
          preserveAspectRatio="xMidYMax meet"
          className="
            absolute left-1/2 top-0
            h-full w-[190%] max-w-none
            -translate-x-1/2
            sm:static sm:h-full sm:w-full
            sm:max-w-full sm:translate-x-0
          "
          role="img"
          aria-label="Portrait with an interactive helmet reveal"
        >
          <defs>
            <filter
              id="theme2-helmet-goo"
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              <feGaussianBlur stdDeviation="28" />
              <feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 30 -13" />
            </filter>

            <mask
              id="theme2-helmet-reveal"
              maskUnits="userSpaceOnUse"
              x="-600"
              y="-200"
              width="2400"
              height="1700"
            >
              <g filter="url(#theme2-helmet-goo)" fill="#fff">
                {Array.from({ length: count }, (_, i) => (
                  <circle
                    key={i}
                    ref={(el) => {
                      dotsRef.current[i] = el;
                    }}
                  />
                ))}
              </g>
            </mask>
          </defs>

          <image
            href={portrait}
            width="1206"
            height="1206"
          />

          <g mask="url(#theme2-helmet-reveal)">
            <image
              data-depth
              href={helmet}
              x="287"
              y="175"
              width="626"
              height="638"
            />
          </g>
        </svg>
      </div>

      {/* Name */}
      <h1 className="hidden sm:block pointer-events-none absolute inset-x-0 bottom-[25%] sm:bottom-[30%] lg:bottom-[55%] z-10 text-center sm:text-left sm:left-8 sm:inset-x-auto md:left-12 font-montserrat font-black uppercase leading-[0.82] tracking-[-0.02em] text-neutral-800 text-[clamp(42px,10vw,100px)] lg:text-[clamp(42px,5vw,72px)] drop-shadow-[0_2px_24px_rgba(0,0,0,0.08)]">
        Mark Justin <br></br> Canuel
      </h1>

      {/* Helmet toggle */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-6 z-20 sm:translate-x-0 sm:left-auto sm:right-8 sm:bottom-8 md:right-12 md:bottom-10">
        <button
          type="button"
          onClick={() => setFull((v) => !v)}
          aria-pressed={full}
          className="cursor-pointer border border-[#ECB121] bg-[#F4F2ED]/0 px-4 py-2.5 font-geist text-[10px] font-bold uppercase tracking-[0.18em] text-[#ECB121] hover:text-white backdrop-blur-sm transition-colors duration-300 hover:border-[#ECB121] hover:bg-[#ECB121] hover:text-black"
        >
          {full ? "Remove helmet" : "Wear helmet"}
        </button>
      </div>
    </div>
  );
}
