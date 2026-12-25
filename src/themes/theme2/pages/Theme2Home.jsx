import { useState } from "react";
import { createPortal } from "react-dom";
import { motion as Motion, useReducedMotion } from "framer-motion";

import HelmetHero from "../components/HelmetHero.jsx";
import AboutSection from "../components/AboutSection.jsx";
import ExperienceSection from "../components/ExperienceSection.jsx";
import ProjectsSection from "../components/ProjectsSection.jsx";
import SkillsSection from "../components/SkillsSection.jsx";
import EducationSection from "../components/EducationSection.jsx";
import CertificationsSection from "../components/CertificationsSection.jsx";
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

  return (
    <div className="theme2-stack font-geist">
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
          className="absolute top-[72px] left-4 z-20 w-[210px] border border-[#ECB121] bg-white/90 px-3.5 py-3 backdrop-blur-[2px] sm:top-auto sm:bottom-8 sm:left-8 sm:w-[235px] sm:px-4 sm:py-3.5 md:bottom-10 md:left-12"
        >
          <div className="flex items-center gap-3 text-[#ECB121]">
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
          <div className="my-3 h-px w-full bg-[#ECB121]" />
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
      <SkillsSection />
      <EducationSection />
      <CertificationsSection onPreview={setSelectedImage} />
      <GraphicSection onPreview={setSelectedImage} />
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
