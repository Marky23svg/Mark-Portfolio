import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { FaExternalLinkAlt } from "react-icons/fa";
import EditorialHeader from "./EditorialHeader.jsx";
import Reveal from "./Reveal.jsx";
import Cert1 from "../../../assets/cert1.webp";
import Cert2 from "../../../assets/cert2.webp";
import Cert3 from "../../../assets/cert3.webp";
import Cert4 from "../../../assets/cert4.webp";
import Cert5 from "../../../assets/cert5.webp";
import Cert6 from "../../../assets/cert6.jpg";
import Cert7 from "../../../assets/cert7.jpg";

const certificates = [
  { id: 1, image: Cert1, title: "DevKada 2026 Hackathon", link: null },
  { id: 2, image: Cert2, title: "Gen AI to Z Certification", link: "https://www.vibecoders.ph/cert/GAI2Z26-611B" },
  { id: 3, image: Cert3, title: "Udacity AWS AI Practitioner", link: "https://www.udacity.com/certificate/e/a42076a6-2c2c-11f1-a4ec-47040fbe9c58" },
  { id: 4, image: Cert4, title: "Freecodecamp Responsive Web Design", link: null },
  { id: 5, image: Cert5, title: "WordPress Web Development Certification", link: null },
  { id: 6, image: Cert6, title: "Application Development and Emerging Technologies", link: null },
  { id: 7, image: Cert7, title: "DataCamp Associate Data Analyst Certification", link: "https://www.datacamp.com/certificate/DAA0017604221232" },
];

export default function CertificationsSection({ onPreview }) {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return undefined;

    const spacer =
      section.nextElementSibling?.classList.contains("theme2-certifications-spacer")
        ? section.nextElementSibling
        : null;
    const inStack = Boolean(section.closest(".theme2-stack"));
    const sticky = window.matchMedia("(min-width: 768px) and (min-height: 700px)");
    let raf = 0;
    let lastTranslate = null;

    const update = () => {
      raf = 0;
      const active = inStack && Boolean(spacer) && sticky.matches && !reducedMotion;
      const maxTranslate = Math.max(0, track.offsetWidth - viewport.clientWidth);
      const distance = active ? maxTranslate : 0;

      if (spacer) {
        const nextHeight = `${distance}px`;
        if (spacer.style.height !== nextHeight) spacer.style.height = nextHeight;
      }

      if (!active) {
        lastTranslate = null;
        track.style.transform = "";
        return;
      }

      if (viewport.scrollLeft !== 0) viewport.scrollLeft = 0;

      const pinStart =
        spacer.getBoundingClientRect().top + window.scrollY - section.offsetHeight;
      const progress =
        distance > 0
          ? Math.max(0, Math.min(1, (window.scrollY - pinStart) / distance))
          : 1;
      const nextTranslate = (-progress * maxTranslate).toFixed(2);

      if (nextTranslate !== lastTranslate) {
        track.style.transform = `translate3d(${nextTranslate}px, 0, 0)`;
        lastTranslate = nextTranslate;
      }
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("load", schedule);
    sticky.addEventListener("change", schedule);

    const observer =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : null;
    observer?.observe(viewport);
    observer?.observe(track);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("load", schedule);
      sticky.removeEventListener("change", schedule);
      observer?.disconnect();
      track.style.transform = "";
      if (spacer) spacer.style.height = "";
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="certifications"
      className="theme2-page relative bg-[#161616] font-geist text-white"
    >
      <div className="relative z-10 flex flex-1 flex-col px-5 pb-10 sm:px-8 md:px-12 lg:px-16">
        <EditorialHeader index="05" label="Certifications" meta="Credentials / 01—07" dark />

        <div className="flex flex-1 flex-col justify-center py-6">
          <Reveal delay={0.05}>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="mb-3 font-geist text-[10px] font-bold uppercase tracking-[0.24em] text-white/45">
                  Verified Milestones
                </p>
                <h2 className="font-montserrat text-[clamp(44px,7vw,110px)] font-black uppercase leading-[0.84] tracking-[-0.06em] text-[#C4143B]">
                  Credentials<span className="text-white/30">.</span>
                </h2>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.14} className="mt-8">
            <div
              ref={viewportRef}
              className="theme2-certifications-viewport theme2-rail"
            >
              <div ref={trackRef} className="theme2-certifications-track flex w-max gap-4">
                {certificates.map((cert, index) => (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() =>
                    cert.link
                      ? window.open(cert.link, "_blank", "noopener,noreferrer")
                      : onPreview(cert.image)
                  }
                  className="group w-[260px] shrink-0 snap-start cursor-pointer border border-white/15 text-left transition-colors duration-300 hover:border-white/50 sm:w-[300px]"
                >
                  <div className="flex items-center justify-between border-b border-white/15 px-3 py-2 font-geist text-[9px] font-bold uppercase tracking-[0.2em] text-white/45">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <span className="flex items-center gap-1.5 transition-colors group-hover:text-white">
                      {cert.link ? "Verify" : "Preview"}
                      <FaExternalLinkAlt className="h-2.5 w-2.5" />
                    </span>
                  </div>
                  <div className="aspect-[4/3] overflow-hidden bg-white/5">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <p className="min-h-[48px] px-3 py-3 font-geist text-[11px] font-semibold uppercase leading-snug tracking-[0.06em] text-white/80 transition-colors group-hover:text-white">
                    {cert.title}
                  </p>
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <div className="flex items-center justify-between border-t border-white/15 pt-3 font-geist text-[9px] font-semibold uppercase tracking-[0.2em] text-white/35">
          <span>Scroll to explore</span>
          <span>07 Credentials</span>
        </div>
      </div>
    </section>
  );
}
