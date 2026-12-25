import { useState } from "react";
import EditorialHeader from "./EditorialHeader.jsx";
import TopographicBackdrop from "./TopographicBackdrop.jsx";
import Reveal from "./Reveal.jsx";

const experience = [
  {
    year: "Aug 2026 — Present",
    company: "Intelliseven",
    role: "Software Developer Intern",
    type: "Internship",
    description:
      "Worked closely with the engineering team to develop a comprehensive CRM system and a Point of Sale (POS) application, including a dedicated admin dashboard for management. My primary focus was on the frontend, building responsive user interfaces and interactive dashboards. I also contributed to the backend, helping to design database schemas, build RESTful APIs, and implement the server-side logic required to connect the POS and CRM systems seamlessly.",
  },
  {
    year: "Jan — Jun 2026",
    company: "eGuide ICCT",
    role: "Capstone Project Developer",
    type: "Academic Project",
    description:
      "Led a team of developers in building a centralized school requirements guide system. Architected the full-stack infrastructure, handling both the frontend user experience and the backend database integration to ensure students could easily navigate complex academic processes and document tracking.",
  },
  {
    year: "Apr 2026",
    company: "DevKada",
    role: "Hackathon Participant",
    type: "Competition",
    description:
      "Built a fully functional prototype addressing real-world community problems within a strict 48-hour time constraint. Utilized modern web technologies to rapidly design, develop, and pitch a scalable solution to a panel of industry judges, demonstrating strong teamwork and rapid problem-solving skills.",
  },
  {
    year: "May 2025",
    company: "Cisco Networking Academy",
    role: "Networking Student",
    type: "Certification",
    description:
      "Completed rigorous coursework covering networking fundamentals, IP addressing, routing protocols, and basic device configuration. Gained hands-on experience with network topologies, security principles, and troubleshooting methodologies to understand the backbone of modern internet infrastructure.",
  },
  {
    year: "2024",
    company: "Self-Taught",
    role: "Programming Foundations",
    type: "Learning",
    description:
      "Built a strong foundation in computer science principles through self-directed learning, online courses, and various mini-projects. Mastered core programming concepts, algorithms, and data structures, which paved the way for advanced software engineering practices.",
  },
  {
    year: "Jul 2023",
    company: "WordPress Workshop",
    role: "Web Development Trainee",
    type: "Workshop",
    description:
      "Collaborated with peers in an intensive workshop environment to design and develop interactive, dynamic web applications using WordPress. Learned the fundamentals of content management systems, theme customization, and responsive web design best practices.",
  },
  {
    year: "2023",
    company: "Self-Taught",
    role: "Hello World!",
    type: "Milestone",
    description:
      "Wrote my first line of code and officially started the journey into software development. What began as simple curiosity quickly evolved into a deep passion for building things for the web and solving complex problems through programming.",
  },
];

export default function ExperienceSection() {
  const [active, setActive] = useState(0);
  const current = experience[active];

  return (
    <section
      id="experience"
      className="theme2-page relative bg-[#161616] font-geist text-white dark:bg-[#0a0a0a]"
    >
      <TopographicBackdrop className="text-white" opacity={0.06} />

      <div className="relative z-10 flex flex-1 flex-col px-5 pb-10 sm:px-8 md:px-12 lg:px-16">
        <EditorialHeader index="02" label="Experience" meta="Track Record / 2023—2026" dark />

        <div className="grid flex-1 grid-cols-1 items-center gap-8 py-6 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <Reveal delay={0.05}>
              <p className="mb-3 font-geist text-[10px] font-bold uppercase tracking-[0.24em] text-white/45">
                Career Timeline
              </p>
              <h2 className="font-montserrat text-[clamp(44px,7vw,108px)] font-black uppercase leading-[0.84] tracking-[-0.06em]">
                Track
                <br />
                record<span className="text-[#ECB121]">.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.14} className="mt-7 border-l border-[#ECB121] pl-5">
              <div className="flex items-center gap-3 font-geist text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">
                <span className="text-[#ECB121]">{current.year}</span>
                <span className="h-px w-6 bg-[#ECB121]" />
                <span>{current.type}</span>
              </div>
              <h3 className="mt-3 font-montserrat text-xl font-extrabold uppercase tracking-[-0.02em] sm:text-2xl">
                {current.role}
              </h3>
              <p className="mt-1 font-geist text-xs font-semibold uppercase tracking-[0.16em] text-white/60">
                {current.company}
              </p>
              <p className="mt-4 max-w-lg text-xs leading-relaxed text-white/65 sm:text-sm">
                {current.description}
              </p>
            </Reveal>

            <div className="mt-6 flex items-center gap-4 font-geist text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">
              <span>
                {String(active + 1).padStart(2, "0")} / {String(experience.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                aria-label="Previous experience"
                onClick={() => setActive((i) => (i - 1 + experience.length) % experience.length)}
                className="flex h-8 w-8 cursor-pointer items-center justify-center border border-white/25 transition-colors hover:bg-[#ECB121] hover:text-black"
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next experience"
                onClick={() => setActive((i) => (i + 1) % experience.length)}
                className="flex h-8 w-8 cursor-pointer items-center justify-center border border-white/25 transition-colors hover:bg-[#ECB121] hover:text-black"
              >
                →
              </button>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="border-t border-white/15">
              {experience.map((item, index) => (
                <Reveal key={item.company + item.role} delay={0.05 + index * 0.04} direction="left">
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    onMouseEnter={() => setActive(index)}
                    aria-pressed={active === index}
                    className={`group flex w-full cursor-pointer items-center justify-between gap-4 border-b border-white/15 py-3.5 text-left transition-colors duration-300 sm:py-4 ${
                      active === index ? "text-white" : "text-white/45 hover:text-white/80"
                    }`}
                  >
                    <span className="flex items-center gap-4 min-w-0">
                      <span
                        className={`h-8 w-0.5 shrink-0 transition-colors duration-300 ${
                          active === index ? "bg-[#ECB121]" : "bg-white/15"
                        }`}
                      />
                      <span className="min-w-0">
                        <span className="block truncate font-montserrat text-sm font-extrabold uppercase tracking-[-0.01em] sm:text-base">
                          {item.role}
                        </span>
                        <span className="mt-0.5 block truncate font-geist text-[10px] uppercase tracking-[0.16em] text-white/45">
                          {item.company}
                        </span>
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-3 font-geist text-[10px] font-semibold uppercase tracking-[0.14em]">
                      <span className="hidden sm:inline">{item.year}</span>
                      <span className="text-white/35">{String(index + 1).padStart(2, "0")}</span>
                    </span>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/15 pt-3 font-geist text-[9px] font-semibold uppercase tracking-[0.2em] text-white/35">
          <span>Selected work &amp; milestones</span>
          <span>Scroll to continue ↓</span>
        </div>
      </div>
    </section>
  );
}
