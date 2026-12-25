import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiTailwindcss,
  SiBootstrap,
  SiMysql,
  SiSpring,
  SiFigma,
  SiExpress,
  SiNodedotjs,
  SiMongodb,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { DiPhotoshop } from "react-icons/di";
import { FaCss3Alt } from "react-icons/fa";

import EditorialHeader from "./EditorialHeader.jsx";
import TopographicBackdrop from "./TopographicBackdrop.jsx";
import Reveal from "./Reveal.jsx";
import TechCarousel from "../../../components/TechCarousel.jsx";

const categories = [
  {
    label: "Frontend",
    code: "01",
    items: [
      { name: "HTML", Icon: SiHtml5 },
      { name: "CSS", Icon: FaCss3Alt },
      { name: "JavaScript", Icon: SiJavascript },
      { name: "TypeScript", Icon: SiTypescript },
      { name: "React", Icon: SiReact },
      { name: "Tailwind", Icon: SiTailwindcss },
      { name: "Bootstrap", Icon: SiBootstrap },
    ],
  },
  {
    label: "Backend & Data",
    code: "02",
    items: [
      { name: "Node.js", Icon: SiNodedotjs },
      { name: "Express", Icon: SiExpress },
      { name: "MySQL", Icon: SiMysql },
      { name: "MongoDB", Icon: SiMongodb },
      { name: "Spring Boot", Icon: SiSpring },
    ],
  },
  {
    label: "Design & Tools",
    code: "03",
    items: [
      { name: "Figma", Icon: SiFigma },
      { name: "Photoshop", Icon: DiPhotoshop },
      { name: "VS Code", Icon: VscVscode },
    ],
  },
];

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="theme2-page relative bg-[#F4F2ED] font-geist text-black dark:bg-[#141414] dark:text-white"
    >
      <TopographicBackdrop className="text-black dark:text-white" opacity={0.07} />

      <div className="relative z-10 flex flex-1 flex-col px-5 pb-8 sm:px-8 md:px-12 lg:px-16">
        <EditorialHeader index="04" label="Tech Stack" meta="Tools & Technologies" />

        <div className="flex flex-1 flex-col justify-center py-6">
          <Reveal delay={0.05}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-montserrat text-[clamp(46px,8vw,120px)] font-black uppercase leading-[0.84] tracking-[-0.06em]">
                Toolkit<span className="text-black/30 dark:text-white/30">.</span>
              </h2>
              <p className="max-w-xs font-geist text-xs leading-relaxed text-black/55 dark:text-white/55">
                A focused set of technologies for building clean interfaces, reliable APIs, and
                thoughtful digital experiences.
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-8 border-t border-black/15 pt-6 dark:border-white/15 md:grid-cols-3 md:gap-0">
            {categories.map((category, categoryIndex) => (
              <Reveal
                key={category.label}
                delay={0.1 + categoryIndex * 0.08}
                className={categoryIndex > 0 ? "md:border-l md:border-black/15 md:pl-8 dark:md:border-white/15" : "md:pr-8"}
              >
                <div className="flex items-center justify-between">
                  <p className="font-geist text-[10px] font-bold uppercase tracking-[0.22em] text-black/45 dark:text-white/45">
                    {category.label}
                  </p>
                  <span className="font-geist text-[10px] font-bold tracking-[0.14em] text-black/30 dark:text-white/30">
                    {category.code}
                  </span>
                </div>

                <ul className="mt-4">
                  {category.items.map(({ name, Icon }, index) => {
                    const Glyph = Icon;
                    return (
                      <li
                        key={name}
                        className="group flex items-center gap-3 border-b border-black/10 py-2 transition-colors duration-300 hover:border-black/40 dark:border-white/10 dark:hover:border-white/40"
                      >
                        <Glyph className="h-4 w-4 shrink-0 text-black/55 transition-colors duration-300 group-hover:text-black dark:text-white/55 dark:group-hover:text-white" />
                        <span className="font-geist text-xs font-semibold uppercase tracking-[0.1em] text-black/75 transition-colors duration-300 group-hover:text-black dark:text-white/75 dark:group-hover:text-white">
                          {name}
                        </span>
                        <span className="ml-auto font-geist text-[9px] font-semibold text-black/25 dark:text-white/25">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="border-t border-black/15 pt-2 text-black dark:border-white/15 dark:text-white">
          <TechCarousel />
        </div>
      </div>
    </section>
  );
}
