import { useRef, useState } from "react";
import portrait from "../assets/MarkTheme2.png";
import portraitDepth from "../assets/MarkTheme-depth-grayscale-1206x1206.png";
import helmet from "../assets/MarkHelmet.png";
import helmetDepth from "../assets/MarkHelmet-depth-grayscale-1242x1266.png";
import helmetOutline from "../assets/MarkHelmet-Outline.png";
import outlineDepth from "../assets/MarkHelmet-Outline-depth-grayscale-1242x1266.png";
import PortraitDepth from "./PortraitDepth.jsx";
import { useTilt } from "../hooks/useTilt";
import { useReveal } from "../hooks/useReveal";

export default function HelmetHero({ className = "" }) {
  const [full, setFull] = useState(false);
  const helmetGroupRef = useRef(null);
  const { areaRef, targetRef, pointerRef, pointerClientRef } = useTilt();
  const { svgRef, dotsRef, outlineBaseRef, outlineHoverRef, outlineMaskCircleRef, outlineDisplaceRef, outlineBreatheRef, count } = useReveal({
    full,
    pointerClientRef,
    pointerRef,
    helmetRef: helmetGroupRef,
    helmetDepthUrl: helmetDepth,
    outlineDepthUrl: outlineDepth,
  });

  return (
    <div
      ref={areaRef}
      className={`relative h-[100svh] min-h-[600px] overflow-hidden bg-white touch-pan-y [perspective:1000px] ${className}`}
    >
      {/* Portrait */}
      <div
        ref={targetRef}
        className="absolute inset-0 overflow-hidden [transform-style:preserve-3d]"
      >
        <div className="absolute inset-0 pointer-events-none">
          <PortraitDepth
            imageUrl={portrait}
            depthUrl={portraitDepth}
            pointerRef={pointerRef}
            className="absolute left-1/2 top-0 h-full w-[190%] max-w-none -translate-x-1/2 sm:static sm:h-full sm:w-full sm:max-w-full sm:translate-x-0"
          />
        </div>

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

            <filter id="theme2-outline-ripple-live" x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency="0.012 0.018" numOctaves="2" seed="2" result="noise" />
              <feDisplacementMap ref={outlineDisplaceRef} in="SourceGraphic" in2="noise" scale="0" xChannelSelector="R" yChannelSelector="G" />
            </filter>

            <filter id="theme2-outline-tone" colorInterpolationFilters="sRGB">
              <feColorMatrix type="matrix" values="0 0 0 0 0.3216  0 0 0 0 0.3216  0 0 0 0 0.3216  0 0 0 1 0" />
            </filter>

            <radialGradient id="theme2-outline-glow">
              <stop offset="0%" stopColor="white" stopOpacity="1" />
              <stop offset="72%" stopColor="white" stopOpacity="0.9" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>

            <linearGradient
              ref={outlineBreatheRef}
              id="theme2-outline-breathe"
              gradientUnits="userSpaceOnUse"
              x1="0"
              x2="0"
              y1="120"
              y2="520"
              spreadMethod="pad"
            >
              <stop offset="0%" stopColor="white" stopOpacity="0.78" />
              <stop offset="50%" stopColor="white" stopOpacity="1" />
              <stop offset="100%" stopColor="white" stopOpacity="0.78" />
            </linearGradient>

            <mask id="theme2-outline-breathe-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1206" height="1206">
              <rect width="1206" height="1206" fill="url(#theme2-outline-breathe)" />
            </mask>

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

            <mask id="theme2-outline-hover-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1206" height="1206">
              <circle ref={outlineMaskCircleRef} cx="600" cy="500" r="120" fill="url(#theme2-outline-glow)" />
            </mask>
          </defs>

          <image
            href={portrait}
            x="-2"
            width="1206"
            height="1206"
            opacity="0"
          />

          <g data-outline-base ref={outlineBaseRef} mask="url(#theme2-outline-breathe-mask)" style={{ opacity: 0.85 }}>
            <g filter="url(#theme2-outline-tone)">
              <image href={helmetOutline} x="286.5" y="162" width="651" height="664" />
            </g>
          </g>
          <g data-outline-hover ref={outlineHoverRef} mask="url(#theme2-outline-hover-mask)" filter="url(#theme2-outline-ripple-live)" style={{ opacity: 0 }}>
            <g filter="url(#theme2-outline-tone)">
              <image href={helmetOutline} x="286.5" y="162" width="651" height="664" />
            </g>
          </g>

          <g ref={helmetGroupRef} mask="url(#theme2-helmet-reveal)">
            <image
              href={helmet}
              x="286.5"
              y="162"
              width="651"
              height="664"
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
