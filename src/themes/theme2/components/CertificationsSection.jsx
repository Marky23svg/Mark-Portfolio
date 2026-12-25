import { useRef } from "react";
import { FaExternalLinkAlt } from "react-icons/fa";
import EditorialHeader from "./EditorialHeader.jsx";
import TopographicBackdrop from "./TopographicBackdrop.jsx";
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
  const railRef = useRef(null);

  const slide = (direction) => {
    railRef.current?.scrollBy({ left: direction * 340, behavior: "smooth" });
  };

  return (
    <section
      id="certifications"
      className="theme2-page relative bg-[#161616] font-geist text-white dark:bg-[#0a0a0a]"
    >
      <TopographicBackdrop className="text-white" opacity={0.06} />

      <div className="relative z-10 flex flex-1 flex-col px-5 pb-10 sm:px-8 md:px-12 lg:px-16">
        <EditorialHeader index="06" label="Certifications" meta="Credentials / 01—07" dark />

        <div className="flex flex-1 flex-col justify-center py-6">
          <Reveal delay={0.05}>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="mb-3 font-geist text-[10px] font-bold uppercase tracking-[0.24em] text-white/45">
                  Verified Milestones
                </p>
                <h2 className="font-montserrat text-[clamp(44px,7vw,110px)] font-black uppercase leading-[0.84] tracking-[-0.06em]">
                  Credentials<span className="text-white/30">.</span>
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Scroll certificates left"
                  onClick={() => slide(-1)}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center border border-white/25 text-sm transition-colors hover:bg-white hover:text-black"
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Scroll certificates right"
                  onClick={() => slide(1)}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center border border-white/25 text-sm transition-colors hover:bg-white hover:text-black"
                >
                  →
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.14} className="mt-8">
            <div
              ref={railRef}
              className="theme2-rail flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4"
            >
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
          </Reveal>
        </div>

        <div className="flex items-center justify-between border-t border-white/15 pt-3 font-geist text-[9px] font-semibold uppercase tracking-[0.2em] text-white/35">
          <span>Drag or use arrows to browse</span>
          <span>07 Credentials</span>
        </div>
      </div>
    </section>
  );
}
