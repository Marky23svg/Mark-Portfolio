import { useState } from "react";
import EditorialHeader from "./EditorialHeader.jsx";
import TopographicBackdrop from "./TopographicBackdrop.jsx";
import Reveal from "./Reveal.jsx";
import IPhone17ProMaxMockup from "./IPhone17ProMaxMockup.jsx";
import V2gif from "../assets/v2gif.gif";
import V2markdp from "../assets/v2markdp.jpeg";

const details = [
  { label: "Experience", value: "3+ Years" },
  { label: "Focus", value: "Design & Code" },
  { label: "Base", value: "Marikina City" },
  { label: "Degree", value: "BS Information Technology" },
];

export default function AboutSection() {
  const [hovered, setHovered] = useState(false);

  return (
    <section
      id="about"
      className="theme2-page relative bg-[#F4F2ED] font-geist text-black dark:bg-[#141414] dark:text-white"
    >
      <TopographicBackdrop className="text-black dark:text-white" opacity={0.07} />

      <div className="relative z-10 flex flex-1 flex-col px-5 pb-10 sm:px-8 md:px-12 lg:px-16">
        <EditorialHeader index="01" label="About" meta="Profile / 001" />

        <div className="grid flex-1 grid-cols-1 items-center gap-8 py-8 md:grid-cols-12 md:gap-10 md:py-6">
          <div className="md:col-span-7">
            <Reveal delay={0.05}>
              <p className="mb-4 font-geist text-[10px] font-bold uppercase tracking-[0.24em] text-black/50 dark:text-white/50">
                Software Engineer &amp; Frontend Developer
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <h2 className="font-montserrat text-[clamp(46px,8vw,124px)] font-black uppercase leading-[0.84] tracking-[-0.06em]">
                Built with
                <br />
                intent<span className="text-[#ECB121]">.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-black/70 dark:text-white/70 sm:text-base">
                I am <strong className="font-semibold text-black dark:text-white">Mark Justin Canuel</strong>,
                an aspiring Software Engineer and a 4th year Bachelor of Science in Information Technology
                student. I specialize in frontend development, building clean, responsive, and user-friendly
                interfaces, while also exploring backend technologies to understand full-stack integration.
                Through my experience as a capstone project leader and collaborating with various groups,
                I have developed strong leadership, communication, and teamwork skills.
              </p>
            </Reveal>

            <Reveal delay={0.28}>
              <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[#ECB121] pt-5 sm:grid-cols-4">
                {details.map((detail) => (
                  <div key={detail.label}>
                    <p className="font-geist text-[9px] font-bold uppercase tracking-[0.2em] text-black/45 dark:text-white/45">
                      {detail.label}
                    </p>
                    <p className="mt-1.5 font-geist text-xs font-bold uppercase tracking-[0.02em] sm:text-sm">
                      {detail.value}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="flex flex-col items-center justify-center md:col-span-5">
            <Reveal delay={0.18} direction="right">
              <div
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                className="relative origin-center scale-[0.82] sm:scale-90 lg:scale-100"
              >
                <IPhone17ProMaxMockup
                  src={hovered ? V2gif : V2markdp}
                  title="Mark Justin Canuel"
                />
              </div>
            </Reveal>
            <p className="mt-2 font-geist text-[9px] font-bold uppercase tracking-[0.22em] text-black/40 dark:text-white/40">
              Hover portrait to animate
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-black/15 pt-3 font-geist text-[9px] font-semibold uppercase tracking-[0.2em] text-black/40 dark:border-white/15 dark:text-white/40">
          <span>Mark Justin Canuel</span>
          <span>Scroll to continue ↓</span>
        </div>
      </div>
    </section>
  );
}
