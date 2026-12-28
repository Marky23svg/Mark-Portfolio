
import { useEffect, useState } from "react";
import { AnimatePresence, motion as Motion, useReducedMotion } from "framer-motion";
import { Outlet, useLocation } from "react-router-dom";

import ThemeSwitcher from "../../components/ThemeSwitcher";
import ThemeToggle from "../../components/ThemeToggle";
import { useTransition } from "../../context/TransitionContext";

const navItems = [
    { label: "About Me", to: "/theme2#about" },
    { label: "Projects", to: "/theme2/projects" },
    { label: "Certifications", to: "/theme2#certifications" },
    { label: "On / Off Track", to: "/theme2#on-off-track" },
    { label: "Contact", to: "/theme2#contact" },
];

export default function Theme2Layout() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const { navigateTo } = useTransition();
    const reducedMotion = useReducedMotion();

    const isHome = location.pathname === "/theme2";
    const solidNav = scrolled || !isHome;

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        if (!location.hash) return;

        const element = document.getElementById(
            decodeURIComponent(location.hash.slice(1))
        );

        if (element) element.scrollIntoView({ behavior: "smooth" });
    }, [location.pathname, location.hash, location.key]);

    useEffect(() => {
        if (location.hash) return;
        window.scrollTo({ top: 0, behavior: "auto" });
    }, [location.pathname, location.hash, location.key]);

    useEffect(() => {
        if (!menuOpen) return;

        const onKeyDown = (event) => {
            if (event.key === "Escape") setMenuOpen(false);
        };

        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [menuOpen]);

    const go = (path) => {
        setMenuOpen(false);
        navigateTo(path);
    };

    const navTransition = (delay = 0) => ({
        duration: reducedMotion ? 0 : 0.7,
        delay: reducedMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
    });

    return (
        <>
            <div className="min-h-screen relative bg-white dark:bg-[#111111] transition-colors duration-300">
                {/* Main Navigation */}
                <nav
                    className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
                        solidNav
                            ? "bg-white/0 border-black/10 dark:border-white/10"
                            : "bg-transparent border-b border-transparent"
                    }`}
                >
                    <div className="flex items-start justify-between px-5 sm:px-8 md:px-12 pt-5 md:pt-7 pb-4">
                        <Motion.button
                            type="button"
                            onClick={() => go("/theme2")}
                            initial={{ opacity: 0, y: -18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={navTransition(0.1)}
                            className="cursor-pointer text-left text-[#ECB121] font-geist font-black uppercase tracking-[-0.055em] leading-[0.84] text-[1.2rem] sm:text-[1.75rem] md:text-[2.2rem] lg:text-[2.6rem] hover:opacity-70 transition-opacity"
                        >
                            <span className="block">MJC.</span>
                        </Motion.button>

                        <div className="flex items-center gap-3 sm:gap-5 md:gap-6 mt-0.5">
                            <Motion.button
                                type="button"
                                onClick={() => go("/theme2/projects")}
                                initial={{ opacity: 0, y: -12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={navTransition(0.28)}
                                className="cursor-pointer group flex items-center gap-1.5 text-[#ECB121] font-geist text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em] hover:opacity-60 transition-opacity"
                            >
                                MY WORK
                                <span className="text-xs leading-none transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                                    ↗
                                </span>
                            </Motion.button>

                            <Motion.button
                                type="button"
                                aria-label="Open menu"
                                aria-expanded={menuOpen}
                                onClick={() => setMenuOpen(true)}
                                initial={{ opacity: 0, y: -12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={navTransition(0.36)}
                                className="cursor-pointer group flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-[5px] border-2 border-[#ECB121] bg-transparent text-[#ECB121] transition-colors duration-300 hover:bg-[#ECB121] hover:text-white"
                            >
                                <span className="flex flex-col gap-[5px]">
                                    <span className="block h-0.5 w-5 rounded bg-current transition-transform duration-300 group-hover:translate-x-0.5" />
                                    <span className="block h-0.5 w-5 rounded bg-current transition-transform duration-300 group-hover:-translate-x-0.5" />
                                </span>
                            </Motion.button>
                        </div>
                    </div>
                </nav>

                <main className="relative z-10">
                    <Outlet />
                </main>
            </div>

            {/* Slide-out Sidebar */}
            <AnimatePresence>
                {menuOpen && (
                    <Motion.div
                        className="fixed inset-0 z-[60] flex justify-end"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: reducedMotion ? 0 : 0.3 }}
                    >
                        {/* Overlay */}
                        <div
                            className="absolute inset-0 bg-black/30 backdrop-blur-[2px] dark:bg-black/60"
                            onClick={() => setMenuOpen(false)}
                        />

                        {/* Sidebar */}
                        <Motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{
                                duration: reducedMotion ? 0 : 0.5,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="relative flex h-full w-full max-w-[380px] flex-col border-l border-black/10 bg-white px-7 py-7 transition-colors duration-300 dark:border-white/10 dark:bg-[#111111] sm:px-9"
                        >
                            {/* Header */}
                            <div className="flex items-start justify-between">
                                <div className="font-geist font-black uppercase tracking-[-0.055em] leading-[0.86] text-2xl text-black transition-colors duration-300 dark:text-white">
                                    <span className="block">MARK</span>
                                    <span className="block">JUSTIN CANUEL</span>
                                </div>

                                <button
                                    type="button"
                                    aria-label="Close menu"
                                    onClick={() => setMenuOpen(false)}
                                    className="cursor-pointer flex h-10 w-10 items-center justify-center rounded-[3px] border border-black/20 text-black transition-colors duration-300 hover:bg-black hover:text-white dark:border-white/20 dark:text-white dark:hover:bg-white dark:hover:text-black"
                                >
                                    <span className="relative block h-4 w-4">
                                        <span className="absolute left-0 top-1/2 h-px w-4 rotate-45 bg-current" />
                                        <span className="absolute left-0 top-1/2 h-px w-4 -rotate-45 bg-current" />
                                    </span>
                                </button>
                            </div>

                            {/* Appearance / Theme */}
                            <div className="mt-10 flex items-center justify-between border-y border-black/15 pt-10 pb-20 transition-colors duration-300 dark:border-white/15">
                                <span className="font-geist text-[10px] font-semibold uppercase tracking-[0.2em] text-black/50 transition-colors duration-300 dark:text-white/50">
                                    Appearance / Theme
                                </span>

                                <div className="flex items-center gap-3">
                                    <ThemeToggle />
                                    <ThemeSwitcher />
                                </div>
                            </div>

                            {/* Navigation Links */}
                            <nav className="mt-6 flex flex-col">
                                {navItems.map((item, index) => (
                                    <Motion.button
                                        key={item.label}
                                        type="button"
                                        onClick={() => go(item.to)}
                                        initial={{ opacity: 0, x: 24 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={navTransition(0.12 + index * 0.06)}
                                        className="cursor-pointer group flex items-center justify-between border-b border-black/15 py-5 text-left font-geist text-xl font-bold uppercase tracking-[-0.03em] text-black transition-colors duration-300 hover:opacity-60 dark:border-white/15 dark:text-white"
                                    >
                                        {item.label}

                                        <span className="text-sm transition-transform duration-300 group-hover:translate-x-1">
                                            ↗
                                        </span>
                                    </Motion.button>
                                ))}
                            </nav>
                        </Motion.div>
                    </Motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
