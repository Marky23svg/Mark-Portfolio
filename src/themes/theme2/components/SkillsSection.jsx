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
  SiGit,
  SiGithub,
  SiOpencode,
  SiClaude,
  SiDeepseek,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { DiPhotoshop } from "react-icons/di";
import { FaCss3Alt } from "react-icons/fa";

function AntigravityIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" className={className} aria-hidden="true">
      <path d="M21.751 22.607c1.34 1.005 3.35.335 1.508-1.508C17.73 15.74 18.904 1 12.037 1 5.17 1 6.342 15.74.815 21.1c-2.01 2.009.167 2.511 1.507 1.506 5.192-3.517 4.857-9.714 9.715-9.714 4.857 0 4.522 6.197 9.714 9.715z" />
    </svg>
  );
}

function ChatGptIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
    </svg>
  );
}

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
      { name: "Git", Icon: SiGit },
      { name: "GitHub", Icon: SiGithub },
      { name: "OpenCode", Icon: SiOpencode },
      { name: "Antigravity", Icon: AntigravityIcon },
      { name: "Claude", Icon: SiClaude },
      { name: "DeepSeek", Icon: SiDeepseek },
      { name: "ChatGPT", Icon: ChatGptIcon },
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
