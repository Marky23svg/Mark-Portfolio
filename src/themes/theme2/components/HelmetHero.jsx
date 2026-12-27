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
      <h1 className="hidden sm:block pointer-events-none absolute inset-x-0 bottom-[25%] sm:bottom-[30%] lg:bottom-[55%] z-10 text-center sm:text-left sm:left-8 sm:inset-x-auto md:left-12 font-montserrat font-black uppercase leading-[0.82] tracking-[-0.02em] text-neutral-800 text-[clamp(42px,10vw,100px)] lg:text-[clamp(42px,5vw,72px)] drop-shadow-[0_2px_24px_rgba(0,0,0,0.08)]">
        Mark Justin <br></br> Canuel
      </h1>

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
          className="cursor-pointer border border-[#ECB121] bg-[#F4F2ED]/0 px-4 py-2.5 font-geist text-[10px] font-bold uppercase tracking-[0.18em] text-[#ECB121] hover:text-white backdrop-blur-sm transition-colors duration-300 hover:border-[#ECB121] hover:bg-[#ECB121] hover:text-black"
        >
          {full ? "Remove helmet" : "Wear helmet"}
        </button>
      </div>
    </div>
  );
}
