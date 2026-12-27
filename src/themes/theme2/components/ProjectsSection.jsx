import { useState } from "react";
import { FaExternalLinkAlt } from "react-icons/fa";
import EditorialHeader from "./EditorialHeader.jsx";
import TopographicBackdrop from "./TopographicBackdrop.jsx";
import Reveal from "./Reveal.jsx";
import MacBookProMockup from "./MacBookProMockup.jsx";
import Proj1 from "../../../assets/proj1.png";
import Proj2 from "../../../assets/proj2.png";
import Proj3 from "../../../assets/proj3.png";
import Proj4 from "../../../assets/proj4.webp";
import Proj5 from "../../../assets/proj5.png";
import Attendify from "../../theme3/assets/Attendify-logo.png";
import FacultySys from "../../theme3/assets/FacultySys.jpg";
import Eguide from "../../theme3/assets/EguideLogo.jpg";

const projects = [
  {
    id: 6,
    image: FacultySys,
    title: "Faculty Consult",
    description: "A web system that digitizes student-faculty consultations appointment requests, scheduling, and tracking—with role-based access.",
    year: "2026",
    stack: ["MongoDB", "Express", "React", "Node.js", "Tailwind", "Socket.IO"],
    link: "https://faculty-consultation-system-murex.vercel.app/login",
  },
  {
    id: 7,
    image: Attendify,
    title: "Attendify",
    description: "Attendance tracking mobile app for company employees, with selfie and location verification on time in/out.",
    year: "2026",
    stack: ["Expo", "React Native", "Tailwind", "Supabase"],
    link: "https://attendify-download.vercel.app/",
  },
  {
    id: 8,
    image: Eguide,
    title: "E-Guide",
    description: "A centralized web platform that guides students through various school processes with step-by-step procedures, requirements, and instructions in one accessible system.",
    year: "2026",
    stack: ["MongoDB", "Express", "React", "Node.js", "Tailwind"],
    link: "https://e-guide-fullstack-cjdmrk.vercel.app/",
  },
  {
    id: 1,
    image: Proj1,
    title: "eGuide ICCT Mini Capstone Frontend",
    description: "School and documents guide system",
    year: "2026",
    stack: ["React", "Tailwind CSS", "JavaScript"],
    link: "https://demo-system-g5uf.vercel.app/",
  },
  {
    id: 2,
    image: Proj2,
    title: "Travel Booking Website",
    description: "Booking website frontend",
    year: "2025",
    stack: ["React", "Tailwind CSS", "JavaScript"],
    link: "https://destination-website-five.vercel.app/",
  },
  {
    id: 3,
    image: Proj3,
    title: "WattsUp",
    description: "EV Charging Station Locator",
    year: "2025",
    stack: ["React", "Tailwind CSS", "JavaScript"],
    link: "https://wattsup-vert.vercel.app/",
  },
  {
    id: 4,
    image: Proj4,
    title: "GoGreen",
    description: "Eco-friendly travel planner w/ Budget Tracker",
    year: "2025",
    stack: ["React", "Tailwind CSS", "JavaScript"],
    link: "https://go-green-download-web.vercel.app/",
  },
  {
    id: 5,
    image: Proj5,
    title: "eGuide ICCT Web App",
    description: "School and documents guide system",
    year: "2026",
    stack: ["React", "Express", "Node.js", "MongoDB"],
    link: "https://e-guide-fullstack-cjdmrk.vercel.app/",
  },
];

export default function ProjectsSection() {
  const [active, setActive] = useState(0);
  const current = projects[active];
  const reversed = active % 2 === 1;

  return (
    <section
      id="projects"
      className="theme2-page relative bg-white font-geist text-black dark:bg-[#111111] dark:text-white"
    >
      <TopographicBackdrop className="text-black dark:text-white" opacity={0.05} />

      <div className="relative z-10 flex flex-1 flex-col px-5 pb-10 sm:px-8 md:px-12 lg:px-16">
        <EditorialHeader index="03" label="Projects" meta="Selected Work / 01—08" />

        <div className="grid flex-1 grid-cols-1 items-center gap-6 py-6 md:grid-cols-12 md:gap-10">
          <div
            className={`flex items-center justify-center md:col-span-7 ${
              reversed ? "md:order-2" : "md:order-1"
            }`}
          >
            <div className="w-full origin-center scale-[0.72] sm:scale-90 lg:scale-100">
              <MacBookProMockup src={current.image} title={current.title} />
            </div>
          </div>

          <div
            className={`flex flex-col justify-center md:col-span-5 ${
              reversed ? "md:order-1 md:items-end md:text-right" : "md:order-2"
            }`}
          >
            <Reveal key={current.id} delay={0.05} direction={reversed ? "right" : "left"}>
              <div className="flex items-center gap-3 font-geist text-[10px] font-bold uppercase tracking-[0.22em] text-black/45 dark:text-white/45">
                <span>{String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
                <span className="h-px w-8 bg-[#ECB121]" />
                <span>{current.year}</span>
              </div>

              <h2 className="mt-4 font-montserrat text-[clamp(32px,4.6vw,72px)] font-black uppercase leading-[0.9] tracking-[-0.05em]">
                {current.title}
              </h2>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-black/65 dark:text-white/65">
                {current.description}
              </p>

              <div
                className={`mt-6 flex flex-wrap gap-2 ${
                  reversed ? "md:justify-end" : ""
                }`}
              >
                {current.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-black/20 px-2.5 py-1 font-geist text-[9px] font-bold uppercase tracking-[0.16em] text-black/65 dark:border-white/25 dark:text-white/65"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={current.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 inline-flex cursor-pointer items-center gap-3 border border-[#ECB121] bg-[#ECB121] px-5 py-3 font-geist text-[10px] font-bold uppercase tracking-[0.2em] text-black transition-colors duration-300 hover:border-black hover:bg-black hover:text-white dark:hover:border-white dark:hover:bg-transparent dark:hover:text-[#ECB121]"
              >
                View Project
                <FaExternalLinkAlt className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Reveal>
          </div>
        </div>

        <div className="theme2-rail flex items-center gap-2 overflow-x-auto border-t border-black/15 pt-3 dark:border-white/15">
          {projects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setActive(index)}
              aria-pressed={active === index}
              className={`group flex shrink-0 cursor-pointer items-center gap-2.5 border px-2.5 py-1.5 transition-colors duration-300 ${
                active === index
                  ? "border-black bg-black text-white dark:border-white dark:bg-white dark:text-black"
                  : "border-black/15 text-black/50 hover:border-black/40 hover:text-black dark:border-white/15 dark:text-white/50 dark:hover:border-white/40 dark:hover:text-white"
              }`}
            >
              <span className="font-geist text-[10px] font-bold tracking-[0.14em]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="hidden max-w-[130px] truncate font-geist text-[10px] font-semibold uppercase tracking-[0.08em] sm:inline">
                {project.title}
              </span>
            </button>
          ))}
          <span className="ml-auto hidden shrink-0 font-geist text-[9px] font-semibold uppercase tracking-[0.2em] text-black/35 dark:text-white/35 lg:block">
            Select a project ↗
          </span>
        </div>
      </div>
    </section>
  );
}
