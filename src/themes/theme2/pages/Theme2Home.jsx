import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion as Motion, useReducedMotion } from "framer-motion";

import HelmetHero from "../components/HelmetHero.jsx";
import AboutSection from "../components/AboutSection.jsx";
import ExperienceSection from "../components/ExperienceSection.jsx";
import ProjectsSection from "../components/ProjectsSection.jsx";
import SkillsSection from "../components/SkillsSection.jsx";
import CertificationsSection from "../components/CertificationsSection.jsx";
import OnOffTrackSection from "../components/OnOffTrackSection.jsx";
import GraphicSection from "../components/GraphicSection.jsx";
import ContactSection from "../components/ContactSection.jsx";
import "../theme2.css";

function MonogramMark() {
  return (
    <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" aria-hidden="true">
      <rect x="0.5" y="0.5" width="31" height="31" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M6 10V6h4M22 6h4v4M26 22v4h-4M10 26H6v-4" fill="none" stroke="currentColor" strokeWidth="1" />
      <text x="16" y="19.5" textAnchor="middle" fontFamily="Geist, sans-serif" fontSize="9" fontWeight="800" letterSpacing="0.5" fill="currentColor">MJC</text>
    </svg>
  );
}

export default function Theme2Home() {
  const reducedMotion = useReducedMotion();
  const [selectedImage, setSelectedImage] = useState(null);
  const stackRef = useRef(null);
  const projectsSpacerRef = useRef(null);
  const certificationsSpacerRef = useRef(null);
  const graphicSpacerRef = useRef(null);

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack) return undefined;
    const pages = Array.from(stack.querySelectorAll(":scope > .theme2-page"));
    const sticky = window.matchMedia("(min-width: 768px) and (min-height: 700px)");
    let raf = 0;

    const update = () => {
      raf = 0;
      const active = sticky.matches && !reducedMotion;
      const top = stack.getBoundingClientRect().top + window.scrollY;
      const projectsExtra = projectsSpacerRef.current?.offsetHeight || 0;
      const certificationsExtra = certificationsSpacerRef.current?.offsetHeight || 0;
      const extra = graphicSpacerRef.current?.offsetHeight || 0;
      const h = pages[0]?.offsetHeight || window.innerHeight;
      const layout = [];
      let flowTop = top;

      for (const el of stack.children) {
        const pinExtra =
          el.id === "projects"
            ? projectsExtra
            : el.id === "certifications"
              ? certificationsExtra
              : el.id === "graphic"
                ? extra
                : 0;
        layout.push({
          page: el.classList.contains("theme2-page") ? el : null,
          top: flowTop,
          pinExtra,
        });
        flowTop += el.offsetHeight;
      }

      layout.forEach(({ page, top: pageTop, pinExtra }) => {
        if (!page) return;
        const recedeStart = pageTop + pinExtra;
        const p = active
          ? Math.max(0, Math.min(1, (window.scrollY - recedeStart) / h))
          : 0;
        page.style.setProperty("--recede", p.toFixed(4));
        page.classList.toggle("theme2-page--recede", p > 0.001);
      });
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("load", schedule);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("load", schedule);
      pages.forEach((page) => {
        page.style.removeProperty("--recede");
        page.style.removeProperty("top");
        page.classList.remove("theme2-page--recede");
      });
    };
  }, [reducedMotion]);

  return (
    <div ref={stackRef} className="theme2-stack font-geist">
        <section className="theme2-page relative h-[100svh] min-h-[620px] w-full overflow-hidden bg-white font-geist text-black md:min-h-0">
        <HelmetHero className="absolute inset-0" />

       {/*  <Motion.aside
          initial={{ opacity: 0, y: reducedMotion ? 0 : 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reducedMotion ? 0 : 0.8,
            delay: reducedMotion ? 0 : 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute top-[72px] left-4 z-20 w-[210px] border border-[#FFED17] bg-white/90 px-3.5 py-3 backdrop-blur-[2px] sm:top-auto sm:bottom-8 sm:left-8 sm:w-[235px] sm:px-4 sm:py-3.5 md:bottom-10 md:left-12"
        >
          <div className="flex items-center gap-3 text-[#FFED17]">
            <MonogramMark />
            <div className="min-w-0">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.12em] leading-tight">
                MARK JUSTIN CANUEL
              </p>
              <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-black/55">
                SOFTWARE ENGINEER
              </p>
            </div>
          </div>
          <div className="my-3 h-px w-full bg-[#FFED17]" />
          <ul className="space-y-1.5 text-[10px] font-medium tracking-[0.02em] text-black/80">
            <li>Frontend Development</li>
            <li>Web Applications</li>
            <li>Software Engineering</li>
          </ul>
          <p className="mt-3 text-[9px] font-semibold uppercase tracking-[0.14em] text-black/45">
            Move over portrait to reveal helmet
          </p>
        </Motion.aside>*/}
      </section>

      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <div ref={projectsSpacerRef} aria-hidden="true" className="theme2-projects-spacer" />
      <SkillsSection />
      <CertificationsSection onPreview={setSelectedImage} />
      <div ref={certificationsSpacerRef} aria-hidden="true" className="theme2-certifications-spacer" />
      <OnOffTrackSection />
      <GraphicSection onPreview={setSelectedImage} />
      <div ref={graphicSpacerRef} aria-hidden="true" className="theme2-graphic-spacer" />
      <ContactSection />

      {selectedImage &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <img
              src={selectedImage}
              alt="Preview"
              className="max-h-[85vh] max-w-[90vw] object-contain"
              onClick={(event) => event.stopPropagation()}
            />
            <button
              type="button"
              aria-label="Close preview"
              onClick={() => setSelectedImage(null)}
              className="absolute top-5 right-5 flex h-10 w-10 cursor-pointer items-center justify-center border border-white/40 font-geist text-sm font-bold text-white transition-colors hover:bg-white hover:text-black"
            >
              ✕
            </button>
          </div>,
          document.body
        )}
    </div>
  );
}
