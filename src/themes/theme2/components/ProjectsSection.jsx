import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { FaExternalLinkAlt } from "react-icons/fa";
import EditorialHeader from "./EditorialHeader.jsx";
import Reveal from "./Reveal.jsx";
import TopographyBackground from "./TopographyBackground.jsx";
import "../theme2.css";

const projects = [
  {
    id: 6,
    title: "Faculty Consult",
    category: "Web System",
    description: "A web system that digitizes student-faculty consultations appointment requests, scheduling, and tracking—with role-based access.",
    year: "2026",
    stack: ["MongoDB", "Express", "React", "Node.js", "Tailwind", "Socket.IO"],
    link: "https://faculty-consultation-system-murex.vercel.app/login",
  },
  {
    id: 7,
    title: "Attendify",
    category: "Mobile App",
    description: "Attendance tracking mobile app for company employees, with selfie and location verification on time in/out.",
    year: "2026",
    stack: ["Expo", "React Native", "Tailwind", "Supabase"],
    link: "https://attendify-download.vercel.app/",
  },
  {
    id: 8,
    title: "E-Guide",
    category: "Web Platform",
    description: "A centralized web platform that guides students through various school processes with step-by-step procedures, requirements, and instructions in one accessible system.",
    year: "2026",
    stack: ["MongoDB", "Express", "React", "Node.js", "Tailwind"],
    link: "https://e-guide-fullstack-cjdmrk.vercel.app/",
  },
  {
    id: 1,
    title: "eGuide ICCT Mini Capstone Frontend",
    category: "Web Frontend",
    description: "School and documents guide system",
    year: "2026",
    stack: ["React", "Tailwind CSS", "JavaScript"],
    link: "https://demo-system-g5uf.vercel.app/",
  },
  {
    id: 2,
    title: "Travel Booking Website",
    category: "Booking Website",
    description: "Booking website frontend",
    year: "2025",
    stack: ["React", "Tailwind CSS", "JavaScript"],
    link: "https://destination-website-five.vercel.app/",
  },
  {
    id: 3,
    title: "WattsUp",
    category: "Web Application",
    description: "EV Charging Station Locator",
    year: "2025",
    stack: ["React", "Tailwind CSS", "JavaScript"],
    link: "https://wattsup-vert.vercel.app/",
  },
  {
    id: 4,
    title: "GoGreen",
    category: "Web Application",
    description: "Eco-friendly travel planner w/ Budget Tracker",
    year: "2025",
    stack: ["React", "Tailwind CSS", "JavaScript"],
    link: "https://go-green-download-web.vercel.app/",
  },
  {
    id: 5,
    title: "eGuide ICCT Web App",
    category: "Web Application",
    description: "School and documents guide system",
    year: "2026",
    stack: ["React", "Express", "Node.js", "MongoDB"],
    link: "https://e-guide-fullstack-cjdmrk.vercel.app/",
  },
];

export default function ProjectsSection() {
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
      section.nextElementSibling?.classList.contains("theme2-projects-spacer")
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
        section.style.setProperty("--projects-progress", "1");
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
      section.style.setProperty("--projects-progress", progress.toFixed(4));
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
      section.style.removeProperty("--projects-progress");
      if (spacer) spacer.style.height = "";
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="theme2-page theme2-projects relative font-geist"
    >
      <TopographyBackground
        interactive={false}
        lineColor="#D8D8D4"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      />

      <div className="theme2-projects-inner">
        <div className="theme2-projects-eyebrow">
          <EditorialHeader index="03" label="Projects" meta="Selected Work / 01—08" />
        </div>

        <div className="theme2-projects-header">
          <h2 className="theme2-projects-heading font-montserrat text-[clamp(46px,8vw,120px)] font-black uppercase leading-[0.84] tracking-[-0.06em] text-[#C4143B]">
            RECENT
            <br />
            PROJECTS.
          </h2>
          
        </div>

        <div ref={viewportRef} className="theme2-projects-viewport">
          <div ref={trackRef} className="theme2-projects-track">
            {projects.map((project, index) => (
              <article key={project.id} className="theme2-projects-item">
                <span aria-hidden="true" className="theme2-projects-mark theme2-projects-mark--left" />
                <span aria-hidden="true" className="theme2-projects-mark theme2-projects-mark--right" />
                <span aria-hidden="true" className="theme2-projects-mark theme2-projects-mark--bottom-left" />
                <span aria-hidden="true" className="theme2-projects-mark theme2-projects-mark--bottom-right" />

                <Reveal delay={0} direction="none" distance={0}>
                  <div className="theme2-projects-item-inner">
                    <div className="theme2-projects-meta-row">
                      <span className="theme2-projects-num">{String(index + 1).padStart(2, "0")}</span>
                      <span className="theme2-projects-year">{project.year}</span>
                    </div>

                    <p className="theme2-projects-cat">
                      <span aria-hidden="true" className="theme2-projects-cat-mark" />
                      {project.category}
                    </p>

                    <h3 className="theme2-projects-name">{project.title}</h3>
                    <p className="theme2-projects-desc">{project.description}</p>

                    <div className="theme2-projects-stack">
                      {project.stack.map((tech) => (
                        <span key={tech} className="theme2-projects-tag">
                          {tech}
                        </span>
                      ))}
                    </div>

                    {project.link && (
                      <div className="theme2-projects-actions">
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="theme2-projects-btn"
                          aria-label={`View ${project.title} (opens in a new tab)`}
                        >
                          <span>View Project</span>
                          <FaExternalLinkAlt className="theme2-projects-btn-icon" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                </Reveal>
              </article>
            ))}
          </div>
        </div>

        <div className="theme2-projects-foot">
          <span className="theme2-projects-foot-note">Selected projects · 2025—2026</span>
          <div className="theme2-projects-foot-right">
            <span className="theme2-projects-foot-hint">Scroll to explore</span>
            <span className="theme2-projects-progress" aria-hidden="true">
              <span className="theme2-projects-progress-bar" />
            </span>
            <span className="theme2-projects-foot-count">01—08</span>
          </div>
        </div>
      </div>
    </section>
  );
}
