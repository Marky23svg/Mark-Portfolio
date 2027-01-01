import { useState } from "react";
import { motion as Motion, useReducedMotion } from "framer-motion";
import IPhone17ProMaxMockup from "./IPhone17ProMaxMockup.jsx";
import SteeringWheel from "./SteeringWheel.jsx";
import V2gif from "../assets/v2gif.gif";
import V2markdp from "../assets/v2markdp.jpeg";

const details = [
  { label: "EXPERIENCE", value: "3+ YEARS" },
  { label: "FOCUS", value: "DESIGN & CODE" },
  { label: "BASE", value: "MARIKINA CITY" },
  { label: "DEGREE", value: "BS INFORMATION TECHNOLOGY" },
];

const crosshairs = [
  { left: 120, top: 240 },
  { left: 360, top: 120 },
  { left: 720, top: 360 },
  { left: 1080, top: 120 },
  { left: 1200, top: 600 },
  { left: 480, top: 600 },
];

const EASE = [0.22, 1, 0.36, 1];

export default function AboutSection() {
  const reducedMotion = Boolean(useReducedMotion());
  const [hovered, setHovered] = useState(false);

  const rise = (delay = 0, distance = 24) => ({
    initial: { opacity: 0, y: reducedMotion ? 0 : distance },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: {
      duration: reducedMotion ? 0 : 0.75,
      delay: reducedMotion ? 0 : delay,
      ease: EASE,
    },
  });

  const cardsContainer = {
    hidden: {},
    visible: {
      transition: { staggerChildren: reducedMotion ? 0 : 0.08, delayChildren: reducedMotion ? 0 : 0.3 },
    },
  };

  const cardItem = {
    hidden: { opacity: 0, y: reducedMotion ? 0 : 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reducedMotion ? 0 : 0.6, ease: EASE },
    },
  };

  const titleGroup = {
    hidden: {},
    visible: { transition: { delayChildren: reducedMotion ? 0 : 0.1 } },
  };

  const titleLine1 = {
    hidden: { y: reducedMotion ? "0%" : "110%" },
    visible: {
      y: "0%",
      transition: { duration: reducedMotion ? 0 : 0.85, ease: EASE },
    },
  };

  const titleLine2 = {
    hidden: { y: reducedMotion ? "0%" : "110%" },
    visible: {
      y: "0%",
      transition: { duration: reducedMotion ? 0 : 0.85, delay: reducedMotion ? 0 : 0.12, ease: EASE },
    },
  };

  const stageGroup = {
    hidden: {},
    visible: { transition: { delayChildren: reducedMotion ? 0 : 0.15 } },
  };

  const phoneEntrance = {
    hidden: { opacity: 0, y: reducedMotion ? 0 : 32 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reducedMotion ? 0 : 0.9, ease: EASE },
    },
  };

  const tagLeft = {
    hidden: { opacity: 0, x: reducedMotion ? 0 : -14 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: reducedMotion ? 0 : 0.6, delay: reducedMotion ? 0 : 0.4, ease: EASE },
    },
  };

  const tagRight = {
    hidden: { opacity: 0, x: reducedMotion ? 0 : 14 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: reducedMotion ? 0 : 0.6, delay: reducedMotion ? 0 : 0.55, ease: EASE },
    },
  };

  return (
    <section
      id="about"
      className="theme2-page theme2-about relative font-geist text-white"
    >
      {/* Technical editorial background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="theme2-about-bg-shapes absolute inset-0" />
        <div className="theme2-about-grid-lines absolute inset-0" />
        {crosshairs.map(({ left, top }) => (
          <span
            key={`${left}-${top}`}
            className="theme2-about-cross"
            style={{ left: `${left}px`, top: `${top}px` }}
          />
        ))}
        <span className="theme2-about-watermark font-montserrat">CANUEL</span>
      </div>

      <div className="theme2-about-shell relative z-10 flex flex-1 flex-col px-5 sm:px-8 md:px-12">
        {/* Thin rectangular content frame */}
        <div className="theme2-about-frame relative flex flex-1 flex-col border border-white/35">
          {/* Frame corner accents */}
          <span aria-hidden="true" className="absolute -top-[2px] -left-[2px] h-3.5 w-3.5 border-t-2 border-l-2 border-white" />
          <span aria-hidden="true" className="absolute -top-[2px] -right-[2px] h-3.5 w-3.5 border-t-2 border-r-2 border-white" />
          <span aria-hidden="true" className="absolute -bottom-[2px] -left-[2px] h-3.5 w-3.5 border-b-2 border-l-2 border-white" />
          <span aria-hidden="true" className="absolute -bottom-[2px] -right-[2px] h-3.5 w-3.5 border-b-2 border-r-2 border-white" />

          {/* In-frame section indicators (fixed global nav above holds MJC., MY WORK ↗ and hamburger) */}
          <div className="theme2-about-header flex items-center justify-between border-b border-white/25 px-4 py-3 sm:px-6 lg:px-8">
            <Motion.span {...rise(0.02, 10)} className="font-geist text-[10px] font-bold uppercase tracking-[0.24em] text-white sm:text-[11px]">
              01 / ABOUT
            </Motion.span>
            <Motion.span {...rise(0.06, 10)} className="font-geist text-[9px] font-semibold uppercase tracking-[0.2em] text-white/80 sm:text-[10px]">
              PROFILE / 001
            </Motion.span>
          </div>

          {/* Two-column content (58% / 42% on desktop) */}
          <div className="theme2-about-body grid flex-1 grid-cols-1 lg:grid-cols-[minmax(0,58fr)_minmax(0,42fr)]">
            {/* Left column */}
            <div className="theme2-about-left relative flex flex-col justify-center px-4 py-7 sm:px-6 lg:px-7 lg:py-5 xl:px-9">
              <Motion.div {...rise(0.05)} className="theme2-about-eyebrow relative mb-4 flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-6 shrink-0 bg-white" />
                <p className="font-geist text-[9px] font-bold uppercase tracking-[0.22em] text-white sm:text-[11px] sm:tracking-[0.24em]">
                  SOFTWARE ENGINEER &amp; FRONTEND DEVELOPER
                </p>
              </Motion.div>

              <div className="relative">
                <span
                  aria-hidden="true"
                  className="theme2-about-ghost pointer-events-none absolute font-montserrat font-black uppercase select-none"
                >
                  01
                </span>

                <Motion.h2
                  variants={titleGroup}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  className="theme2-about-title relative font-montserrat font-black uppercase text-white"
                >
                  <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                    <Motion.span variants={titleLine1} className="block">
                      BUILT WITH{" "}
                    </Motion.span>
                  </span>
                  <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                    <Motion.span variants={titleLine2} className="block">
                      INTENT.
                    </Motion.span>
                  </span>
                </Motion.h2>
              </div>

              <Motion.p
                {...rise(0.28)}
                className="theme2-about-bio relative mt-5 max-w-[570px] font-geist text-white lg:text-[16.5px]"
              >
                I am Mark Justin Canuel, an aspiring Software Engineer and a 4th year Bachelor of Science in Information Technology student. I specialize in frontend development, building clean, responsive, and user-friendly interfaces, while also exploring backend technologies to understand full-stack integration. Through my experience as a capstone project leader and collaborating with various groups, I have developed strong leadership, communication, and teamwork skills.
              </Motion.p>

              <Motion.div
                variants={cardsContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="theme2-about-cards relative mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-2.5 xl:gap-3.5"
              >
                {details.map((detail) => (
                  <Motion.article
                    key={detail.label}
                    variants={cardItem}
                    whileHover={reducedMotion ? undefined : { y: -4 }}
                    className="theme2-about-card group relative flex flex-col justify-between rounded-[10px] border border-white/20 bg-neutral-950/55 p-3.5 transition-colors duration-300 hover:border-white/40 hover:bg-neutral-950/70 xl:p-4"
                  >
                    {/* Decorative corner brackets */}
                    <span aria-hidden="true" className="pointer-events-none absolute -top-[3px] -left-[3px] h-2 w-2 border-t border-l border-white/65" />
                    <span aria-hidden="true" className="pointer-events-none absolute -top-[3px] -right-[3px] h-2 w-2 border-t border-r border-white/65" />
                    <span aria-hidden="true" className="pointer-events-none absolute -bottom-[3px] -left-[3px] h-2 w-2 border-b border-l border-white/65" />
                    <span aria-hidden="true" className="pointer-events-none absolute -bottom-[3px] -right-[3px] h-2 w-2 border-b border-r border-white/65" />

                    <p className="font-geist text-[9px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
                      {detail.label}
                    </p>
                    <p className="mt-4 font-geist text-[11.5px] font-bold uppercase leading-[1.22] tracking-[0.03em] text-white xl:text-[12.5px]">
                      {detail.value}
                    </p>
                  </Motion.article>
                ))}
              </Motion.div>
            </div>

             
            <div className="theme2-about-right relative flex items-center justify-center px-4 pt-2 pb-8 lg:px-4 lg:py-5">
              
                
                    {/*<IPhone17ProMaxMockup
                      src={hovered ? V2gif : V2markdp}
                      title="Mark Justin Canuel"
                    />Right column — portrait phone */}
                 <SteeringWheel />

                

                
            </div>
          </div>

          {/* Footer */}
          <div className="theme2-about-footer mt-auto flex items-center justify-between border-t border-white/25 px-4 py-3 font-geist text-[9px] font-semibold uppercase tracking-[0.2em] text-white/80 sm:px-6 sm:text-[10px] lg:px-8">
            <span>MARK JUSTIN CANUEL</span>
            <span>SCROLL TO CONTINUE</span>
          </div>
        </div>
      </div>
    </section>
  );
}
