import { FaEnvelope, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa6";
import EditorialHeader from "./EditorialHeader.jsx";
import TopographicBackdrop from "./TopographicBackdrop.jsx";
import Reveal from "./Reveal.jsx";

const socials = [
  { label: "LinkedIn", value: "Mark Justin Canuel", href: "https://www.linkedin.com/in/mark-justin-canuel-081bb7378/", Icon: FaLinkedin },
  { label: "GitHub", value: "Marky23svg", href: "https://github.com/Marky23svg", Icon: FaGithub },
  { label: "Instagram", value: "@imnotmarkkk_", href: "https://www.instagram.com/imnotmarkkk_/", Icon: FaInstagram },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="theme2-page relative bg-[#0A0A0A] font-geist text-white dark:bg-black"
    >
      <TopographicBackdrop className="text-white" opacity={0.08} />

      <div className="relative z-10 flex flex-1 flex-col px-5 pb-8 sm:px-8 md:px-12 lg:px-16">
        <EditorialHeader index="08" label="Contact" meta="Open for Opportunities" dark />

        <div className="grid flex-1 grid-cols-1 items-center gap-10 py-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <Reveal delay={0.05}>
              <p className="mb-4 font-geist text-[10px] font-bold uppercase tracking-[0.24em] text-white/45">
                Start a Conversation
              </p>
              <h2 className="font-montserrat text-[clamp(48px,8.5vw,138px)] font-black uppercase leading-[0.84] tracking-[-0.06em]">
                Let&apos;s
                <br />
                connect<span className="text-white/30">.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.14}>
              <a
                href="mailto:markjustincanuel2@gmail.com"
                className="group mt-8 inline-flex max-w-full cursor-pointer items-center gap-3 border-b border-white/40 pb-2 font-geist text-sm font-semibold tracking-[-0.01em] text-white transition-colors duration-300 hover:border-white sm:text-lg md:text-xl"
              >
                <FaEnvelope className="h-4 w-4 shrink-0 text-white/60 transition-colors group-hover:text-white" />
                <span className="truncate">markjustincanuel2@gmail.com</span>
                <span className="text-white/50 transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </a>
            </Reveal>
          </div>

          <div className="md:col-span-5">
            <div className="border-t border-white/20">
              {socials.map(({ label, value, href, Icon }, index) => {
                const Glyph = Icon;
                return (
                  <Reveal key={label} delay={0.1 + index * 0.06}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 border-b border-white/20 py-4 transition-colors duration-300 hover:pl-2"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <Glyph className="h-4 w-4 shrink-0 text-white/50 transition-colors group-hover:text-white" />
                        <span className="min-w-0">
                          <span className="block font-geist text-[9px] font-bold uppercase tracking-[0.2em] text-white/45">
                            {label}
                          </span>
                          <span className="mt-0.5 block truncate font-montserrat text-sm font-bold uppercase tracking-[-0.01em]">
                            {value}
                          </span>
                        </span>
                      </span>
                      <span className="text-white/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                        ↗
                      </span>
                    </a>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-4 font-geist text-[9px] font-semibold uppercase tracking-[0.2em] text-white/40">
          <span>© {new Date().getFullYear()} Mark Justin Canuel · All rights reserved</span>
          <div className="flex items-center gap-5">
            <span>Marikina City, PH</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="cursor-pointer uppercase tracking-[0.2em] text-white/60 transition-colors hover:text-white"
            >
              Back to top ↑
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
