import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import EditorialHeader from "./EditorialHeader.jsx";
import Reveal from "./Reveal.jsx";
import Graphic1 from "../../../assets/graphic1.webp";
import Graphic2 from "../../../assets/graphic2.webp";
import Graphic3 from "../../../assets/graphic3.webp";
import Graphic4 from "../../../assets/graphic4.webp";
import Graphic5 from "../../../assets/graphic5.webp";
import Graphic6 from "../../../assets/graphic6.webp";
import Graphic7 from "../../../assets/graphic7.webp";
import Graphic8 from "../../../assets/graphic8.webp";
import Graphic9 from "../../../assets/graphic9.webp";
import Graphic10 from "../../../assets/graphic10.webp";

const graphics = [
  Graphic1, Graphic2, Graphic3, Graphic4, Graphic5,
  Graphic6, Graphic7, Graphic8, Graphic9, Graphic10,
];

export default function GraphicSection({ onPreview }) {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const railRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const rail = railRef.current;
    const spacer = section?.nextElementSibling;
    if (!section || !viewport || !rail || !spacer?.classList.contains("theme2-graphic-spacer")) {
      return undefined;
    }

    const sticky = window.matchMedia("(min-width: 768px) and (min-height: 700px)");
    let raf = 0;

    const update = () => {
      raf = 0;
      const active = sticky.matches && !reducedMotion;
      const maxTranslate = Math.max(0, rail.offsetWidth - viewport.clientWidth);
      const distance = active ? maxTranslate : 0;

      spacer.style.height = `${distance}px`;

      if (!active) {
        rail.style.transform = "";
        return;
      }

      const pinStart =
        spacer.getBoundingClientRect().top +
        window.scrollY -
        section.offsetHeight;
      const progress =
        distance > 0
          ? Math.max(0, Math.min(1, (window.scrollY - pinStart) / distance))
          : 0;

      if (viewport.scrollLeft !== 0) viewport.scrollLeft = 0;
      rail.style.transform = `translate3d(${(-progress * maxTranslate).toFixed(2)}px, 0, 0)`;
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    sticky.addEventListener("change", schedule);

    const observer = new ResizeObserver(schedule);
    observer.observe(viewport);
    observer.observe(rail);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      sticky.removeEventListener("change", schedule);
      observer.disconnect();
      spacer.style.height = "0px";
      rail.style.transform = "";
    };
  }, [reducedMotion]);

  return (
    <section
      id="graphic"
      ref={sectionRef}
      className="theme2-page relative bg-[#F4F2ED] font-geist text-black dark:bg-[#141414] dark:text-white"
    >
      <div className="relative z-10 flex flex-1 flex-col px-5 pb-10 sm:px-8 md:px-12 lg:px-16">
        <EditorialHeader index="07" label="Graphic Design" meta="Visual Studies / 01—10" />

        <div className="flex flex-1 flex-col justify-center py-6">
          <Reveal delay={0.05}>
            <p className="mb-3 font-geist text-[10px] font-bold uppercase tracking-[0.24em] text-black/45 dark:text-white/45">
              Photoshop &amp; Visual Composition
            </p>
            <h2 className="font-montserrat text-[clamp(44px,7vw,110px)] font-black uppercase leading-[0.84] tracking-[-0.06em]">
              Graphic
              <br />
              Design<span className="text-black/30 dark:text-white/30">.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.14} className="mt-8">
            <div
              ref={viewportRef}
              className="theme2-graphic-viewport theme2-rail snap-x snap-mandatory"
            >
              <div ref={railRef} className="theme2-graphic-track flex w-max gap-4">
                {graphics.map((image, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => onPreview(image)}
                    aria-label={`Preview graphic ${index + 1}`}
                    className="group relative w-[210px] shrink-0 snap-start cursor-pointer overflow-hidden border border-black/15 text-left dark:border-white/15 sm:w-[240px]"
                  >
                    <div className="aspect-[3/4] overflow-hidden">
                      <img
                        src={image}
                        alt={`Graphic design work ${index + 1}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                    <div className="absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/60 to-transparent px-3 py-2 font-geist text-[9px] font-bold uppercase tracking-[0.2em] text-white">
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <span className="opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        View ↗
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <div className="flex items-center justify-between border-t border-black/15 pt-3 font-geist text-[9px] font-semibold uppercase tracking-[0.2em] text-black/40 dark:border-white/15 dark:text-white/40">
          <span>Selected works · 2023—2026</span>
          <span>10 Pieces</span>
        </div>
      </div>
    </section>
  );
}
