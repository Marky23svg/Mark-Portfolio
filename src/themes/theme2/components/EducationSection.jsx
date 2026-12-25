import EditorialHeader from "./EditorialHeader.jsx";
import TopographicBackdrop from "./TopographicBackdrop.jsx";
import Reveal from "./Reveal.jsx";

const education = [
  {
    period: "Present",
    institution: "ICCT Colleges",
    degree: "Bachelor of Science in Information Technology",
    detail:
      "4th year student focused on frontend development, full-stack integration, and leading collaborative capstone projects.",
    tag: "Degree Program",
  },
  {
    period: "2026",
    institution: "DevKada",
    degree: "Hackathon & Rapid Prototyping",
    detail:
      "Built a working prototype addressing real-world problems within a 48-hour time constraint using modern web technologies.",
    tag: "Competition",
  },
  {
    period: "2025",
    institution: "Cisco Networking Academy",
    degree: "Networking Fundamentals",
    detail:
      "Coursework covering IP addressing, routing protocols, switching, device configuration, and network troubleshooting.",
    tag: "Training",
  },
  {
    period: "2023",
    institution: "WordPress Workshop",
    degree: "Web Development Fundamentals",
    detail:
      "Peer collaboration on designing and developing interactive web applications with content management systems.",
    tag: "Workshop",
  },
];

export default function EducationSection() {
  return (
    <section
      id="education"
      className="theme2-page relative bg-white font-geist text-black dark:bg-[#111111] dark:text-white"
    >
      <TopographicBackdrop className="text-black dark:text-white" opacity={0.05} />

      <div className="relative z-10 flex flex-1 flex-col px-5 pb-10 sm:px-8 md:px-12 lg:px-16">
        <EditorialHeader index="05" label="Education" meta="Academic & Training" />

        <div className="grid flex-1 grid-cols-1 items-center gap-8 py-6 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <Reveal delay={0.05}>
              <p className="mb-3 font-geist text-[10px] font-bold uppercase tracking-[0.24em] text-black/45 dark:text-white/45">
                Academic Record
              </p>
              <h2 className="font-montserrat text-[clamp(44px,6.5vw,104px)] font-black uppercase leading-[0.84] tracking-[-0.06em]">
                Educa
                <br />
                tion<span className="text-black/30 dark:text-white/30">.</span>
              </h2>
              <p className="mt-6 max-w-xs text-xs leading-relaxed text-black/60 dark:text-white/60">
                Formal study in information technology, strengthened by hands-on workshops,
                networking coursework, and competitive builds.
              </p>
            </Reveal>
          </div>

          <div className="md:col-span-8">
            <div className="border-t border-black/15 dark:border-white/15">
              {education.map((item, index) => (
                <Reveal key={item.institution + item.degree} delay={0.08 + index * 0.06}>
                  <div className="group grid grid-cols-1 gap-2 border-b border-black/15 py-4 transition-colors duration-300 hover:bg-black/[0.02] dark:border-white/15 dark:hover:bg-white/[0.03] sm:grid-cols-[92px_1fr_auto] sm:items-start sm:gap-6 sm:py-5">
                    <span className="font-montserrat text-lg font-black uppercase tracking-[-0.03em] text-black/35 transition-colors duration-300 group-hover:text-black dark:text-white/35 dark:group-hover:text-white">
                      {item.period}
                    </span>

                    <div>
                      <h3 className="font-montserrat text-base font-extrabold uppercase tracking-[-0.02em] sm:text-lg">
                        {item.degree}
                      </h3>
                      <p className="mt-1 font-geist text-[10px] font-bold uppercase tracking-[0.18em] text-black/50 dark:text-white/50">
                        {item.institution}
                      </p>
                      <p className="mt-2 max-w-xl text-xs leading-relaxed text-black/60 dark:text-white/60">
                        {item.detail}
                      </p>
                    </div>

                    <span className="font-geist text-[9px] font-bold uppercase tracking-[0.2em] text-black/35 dark:text-white/35">
                      {item.tag}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-black/15 pt-3 font-geist text-[9px] font-semibold uppercase tracking-[0.2em] text-black/40 dark:border-white/15 dark:text-white/40">
          <span>ICCT Colleges · Marikina City</span>
          <span>Scroll to continue ↓</span>
        </div>
      </div>
    </section>
  );
}
