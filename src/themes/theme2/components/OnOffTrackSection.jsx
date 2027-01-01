import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import EditorialHeader from "./EditorialHeader.jsx";
import Reveal from "./Reveal.jsx";
import TopographyBackground from "./TopographyBackground.jsx";
import ontrackHero from "../assets/ontrackhero.png";
import offtrackHero from "../assets/offtrackhero.png";

function ArrowButton({ onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="theme2-onoff-btn group flex shrink-0 cursor-pointer items-center justify-center border border-black/15 bg-[#FFED17] text-neutral-950 transition-colors duration-300 hover:border-neutral-950 hover:bg-neutral-950 hover:text-[#FFED17]"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      >
        <path d="M7 17L17 7M8 7h9v9" />
      </svg>
    </button>
  );
}

export default function OnOffTrackSection() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const clearOffsets = () => {
      section.style.removeProperty("--onoff-img-left-x");
      section.style.removeProperty("--onoff-img-right-x");
      section.style.removeProperty("--onoff-text-left-x");
      section.style.removeProperty("--onoff-text-right-x");
      section.style.removeProperty("--onoff-script-opacity");
    };

    if (reducedMotion) {
      clearOffsets();
      return undefined;
    }

    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight || 1;
      const vw = window.innerWidth || 1;
      const top = section.getBoundingClientRect().top;
      const raw = Math.max(0, Math.min(1, (vh - top) / (vh * 0.85)));
      const eased = 1 - Math.pow(1 - raw, 3);
      const inv = 1 - eased;

      const imgOffset = inv * vw * 0.5;
      const textOffset = inv * vw * 0.22;
      const scriptOpacity = Math.max(0, Math.min(1, (eased - 0.35) / 0.65));

      section.style.setProperty("--onoff-img-left-x", `${(-imgOffset).toFixed(2)}px`);
      section.style.setProperty("--onoff-img-right-x", `${imgOffset.toFixed(2)}px`);
      section.style.setProperty("--onoff-text-left-x", `${(-textOffset).toFixed(2)}px`);
      section.style.setProperty("--onoff-text-right-x", `${textOffset.toFixed(2)}px`);
      section.style.setProperty("--onoff-script-opacity", scriptOpacity.toFixed(3));
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      clearOffsets();
    };
  }, [reducedMotion]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    const container = element?.parentElement;
    if (!element || !container) return;

    let top = container.getBoundingClientRect().top + window.scrollY;
    for (const sibling of container.children) {
      if (sibling === element) break;
      top += sibling.offsetHeight;
    }

    if (window.lenis) {
      window.lenis.scrollTo(top, {
        immediate: Boolean(reducedMotion),
        force: true,
      });
      return;
    }

    window.scrollTo({
      top,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  const goToTrackRecord = () => scrollToSection("experience");
  const goToCreative = () => scrollToSection("graphic");

  return (
    <section
      id="on-off-track"
      ref={sectionRef}
      className="theme2-page theme2-onoff relative font-geist text-neutral-950"
    >
      <TopographyBackground
        interactive={true}
        lineColor="#E5E5E3"
        className="absolute inset-0 text-[#d4d4d4]"
      />

      {/*<div className="theme2-onoff-top relative z-20 px-5 sm:px-8 md:px-12 lg:px-16">
        <EditorialHeader index="06" label="On Track / Off Track" meta="Two Sides / One Drive" />
      </div>*/}

      <div className="theme2-onoff-stage">
        <h2 className="theme2-onoff-heading font-anton">
          <span className="theme2-onoff-line block">ON TRACK</span>
          <span className="theme2-onoff-line theme2-onoff-line--offset block">OFF TRACK</span>
        </h2>

        <span aria-hidden="true" className="theme2-onoff-script">
          Mark Justin
        </span>
      </div>

      <div className="theme2-onoff-bottom relative z-20 px-5 pb-5 sm:px-8 md:px-12 md:pb-6 lg:px-16">
        <div className="theme2-onoff-columns grid grid-cols-1 sm:grid-cols-2">
  {/* LEFT — ON TRACK */}
  <Reveal delay={0.05}>
    <div className="theme2-onoff-col border-t border-black/15">
      <h3 className="theme2-onoff-col-title font-anton">
        ON TRACK
      </h3>

      <p className="theme2-onoff-col-desc">
        Full-stack development and interface design — creating clean digital
        experiences while growing through every project I build.
      </p>

      <ArrowButton
        onClick={goToTrackRecord}
        label="Explore track record and experience"
      />
    </div>
  </Reveal>

  {/* RIGHT — OFF TRACK */}
  <Reveal delay={0.12}>
    <div className="theme2-onoff-col border-t border-black/15">
      <h3 className="theme2-onoff-col-title font-anton">
        OFF TRACK
      </h3>

      <p className="theme2-onoff-col-desc">
        Graphic design, visual composition, and Formula 1 — creative outlets
        and personal interests that shape how I build beyond code.
      </p>

      <ArrowButton
        onClick={goToCreative}
        label="Explore graphic design and off-track creativity"
      />
    </div>
  </Reveal>
</div>
      </div>

      <img
        src={ontrackHero}
        alt="Racing helmet representing Mark's on-track mindset"
        width={1242}
        height={1266}
        decoding="async"
        className="theme2-onoff-helmet pointer-events-none select-none"
      />
      <img
        src={offtrackHero}
        alt="Mark Justin Canuel off track"
        width={1339}
        height={1339}
        decoding="async"
        className="theme2-onoff-offtrack pointer-events-none select-none"
      />
    </section>
  );
}
