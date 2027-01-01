import { useRef, useState } from "react";
import portrait from "../assets/MarkTheme2.png";
import portraitDepth from "../assets/MarkTheme2-depth-grayscale-2400x2400.png";
import helmet from "../assets/MarkHelmet.png";
import helmetDepth from "../assets/MarkHelmet-depth-grayscale-1242x1266.png";
import helmetOutline from "../assets/MarkHelmet-Outline.png";
import outlineDepth from "../assets/MarkHelmet-Outline-depth-grayscale-1242x1266.png";
import HeroStage from "./HeroStage.jsx";
import TopographyBackground from "./TopographyBackground.jsx";
import NextRaceCard from "./NextRaceCard.jsx";

// Order matters: each image is followed by its depth map
const urls = [portrait, portraitDepth, helmet, helmetDepth, helmetOutline, outlineDepth];

export default function HelmetHero({ className = "" }) {
  const [full, setFull] = useState(false);
  const areaRef = useRef(null);

  return (
    <div
      ref={areaRef}
      className={`relative h-[100svh] min-h-[600px] overflow-hidden bg-[#ffffff] touch-pan-y ${className}`}
    >
      <TopographyBackground
        interactive={true}
        lineColor="#E5E5E3"
        className="absolute inset-0 text-[#d4d4d4]"
      />

      {/* Portrait, outline and helmet, drawn in one canvas */}
      <HeroStage
        urls={urls}
        areaRef={areaRef}
        full={full}
        fallbackSrc={portrait}
        className="pointer-events-none absolute left-1/2 top-0 h-full w-[190%] max-w-none -translate-x-1/2 sm:w-full"
      />

      {/* Name */}
      <div className="absolute left-8 md:left-12 bottom-[25%] sm:bottom-[30%] lg:bottom-[55%] z-10">
  <p className="hidden sm:block mb-2 font-geist text-[10px] sm:text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
    <span className="bg-[#C4143B] text-white px-2 py-1">NO.23</span> Software Engineer
  </p>

  <h1 className="hidden sm:block pointer-events-none font-anton font-normal uppercase leading-[0.95] tracking-[-0.02em] text-[#C4143B] text-[clamp(36px,6.5vw,85px)] lg:text-[clamp(36px,4.5vw,70px)] drop-shadow-[0_2px_24px_rgba(0,0,0,0.08)]">
    Mark Justin <br /> Canuel
  </h1>
</div>

{/* Status Panel */}
<div className="absolute right-8 top-[50%] z-20 hidden w-[270px] p-5 lg:block xl:right-16">
  {/* Corner marks */}
  <span className="absolute left-0 top-0 h-3 w-3 border-l border-t border-neutral-900" />
  <span className="absolute right-0 top-0 h-3 w-3 border-r border-t border-neutral-900" />
  <span className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-neutral-900" />
  <span className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-neutral-900" />

  <p className=" font-anton text-xl uppercase tracking-wider text-[#C4143B]">
    Status
  </p>

  <div className="font-geist uppercase leading-tight">
    <p className="text-lg font-bold text-neutral-950">
      Open to Work
    </p>
    <p className="text-base text-neutral-700">
      Marikina, Philippines
    </p>
    <p className="text-base text-neutral-700">
      Available 2027
    </p>
  </div>

  <div className="mt-4 flex items-end gap-2">
    <span className="font-anton text-5xl leading-none text-[#C4143B]">
      1.23
    </span>
    <span className="mb-1 font-geist text-xs text-neutral-500">
      GWA
    </span>
  </div>
</div>

{/* Portfolio Statistics */}
<div className="absolute right-8 top-[25%] z-20 hidden w-[270px] p-5 lg:block xl:right-16">

  {/* Top-left corner */}
  <span className="absolute left-0 top-0 h-3 w-3 border-l border-t border-neutral-900" />

  {/* Top-right corner */}
  <span className="absolute right-0 top-0 h-3 w-3 border-r border-t border-neutral-900" />

  {/* Bottom-left corner */}
  <span className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-neutral-900" />

  {/* Bottom-right corner */}
  <span className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-neutral-900" />

  <p className="mb-1 font-anton text-xl font-medium uppercase tracking-wider text-[#C4143B]">
    Portfolio
  </p>

  <div className="grid grid-cols-3 gap-3">
    <div>
      <p className="text-[11px] font-medium uppercase text-neutral-600">
        Projects
      </p>
      <span className="mt-1 block font-anton text-5xl text-neutral-950">
        10+
      </span>
    </div>

    <div>
      <p className="text-[11px] font-medium uppercase text-neutral-600">
        Certificates
      </p>
      <span className="mt-1 block font-anton text-5xl text-neutral-950">
        7
      </span>
    </div>

    <div>
      <p className="text-[11px] font-medium uppercase text-neutral-600">
        Roles
      </p>
      <span className="mt-1 block font-anton text-5xl text-neutral-950">
        4
      </span>
    </div>
  </div>
</div>

      {/* Next Race Card */}
<div className="hidden sm:block absolute left-4 bottom-20 z-30 pointer-events-none sm:left-6 sm:bottom-6 md:left-8 md:bottom-8">
  <NextRaceCard />
</div>

      {/* Helmet toggle */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-6 z-20 sm:translate-x-0 sm:left-auto sm:right-8 sm:bottom-8 md:right-12 md:bottom-10">
        <button
          type="button"
          onClick={() => setFull((v) => !v)}
          aria-pressed={full}
          className="cursor-pointer border border-[#C4143B] bg-[#F4F2ED]/0 px-4 py-2.5 font-geist text-[10px] font-bold uppercase tracking-[0.18em] text-[#C4143B] hover:text-white backdrop-blur-sm transition-colors duration-300 hover:border-[#C4143B] hover:bg-[#C4143B] hover:text-black"
        >
          {full ? "Remove helmet" : "Wear helmet"}
        </button>
      </div>
    </div>
  );
}
