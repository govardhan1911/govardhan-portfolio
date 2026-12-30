"use client";

import React, { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  Download,
  Menu,
  MessageSquare,
  Terminal,
  X,
} from "lucide-react";
import { navItems, siteConfig } from "@/data/portfolio";

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    id: string
  ) => {
    e.preventDefault();
    setActiveId(id);
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", href);
    }
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-800/80 bg-[#030712]/80 backdrop-blur-xl shadow-[0_10px_40px_-20px_rgba(2,6,23,0.95)]"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      {/* Scroll progress indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-gradient-to-r from-blue-500 via-cyan-400 to-sky-300"
      />

      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home", "home")}
          className="group flex shrink-0 items-center gap-2.5 rounded-lg py-1 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/30 bg-gradient-to-br from-blue-600/30 to-cyan-500/20 text-cyan-300 shadow-[0_0_20px_-6px_rgba(34,211,238,0.55)] transition-transform duration-300 group-hover:scale-105">
            <Terminal className="h-4.5 w-4.5" />
          </span>
          <span className="font-display text-base font-bold tracking-wider text-white sm:text-[1.05rem]">
            GOVARDHAN<span className="text-cyan-400">.DEV</span>
          </span>
        </a>

        {/* Desktop nav links */}
        <div className="hidden items-center gap-1 rounded-full border border-slate-800/80 bg-slate-900/50 p-1 backdrop-blur-md lg:flex">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href, item.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-white"
                    : "text-slate-400 hover:text-slate-100"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full border border-cyan-400/30 bg-gradient-to-r from-blue-600/25 to-cyan-500/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                  />
                ) : null}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </div>

        {/* Desktop CTAs */}
        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          <a
            href={siteConfig.social.resumePath}
            download="Govardhan_Jadhav_Resume.pdf"
            className="btn-secondary inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-slate-100 hover:text-cyan-200"
          >
            <Download className="h-4 w-4 text-cyan-400" />
            <span>Resume</span>
          </a>
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact", "contact")}
            className="btn-primary inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white"
          >
            <MessageSquare className="h-4 w-4" />
            <span>Let&apos;s Talk</span>
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/70 text-slate-100 backdrop-blur-md transition-colors hover:border-cyan-400/40 hover:text-cyan-300 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Animated Mobile Menu */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-slate-800 bg-[#030712]/96 backdrop-blur-2xl lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 pt-2 pb-6 sm:px-6">
              {navItems.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.035 }}
                    onClick={(e) => handleNavClick(e, item.href, item.id)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? "border border-cyan-400/30 bg-cyan-500/12 text-cyan-200"
                        : "text-slate-300 hover:bg-slate-900 hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                    ) : null}
                  </motion.a>
                );
              })}

              <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-slate-800/80 pt-4 sm:grid-cols-2">
                <a
                  href={siteConfig.social.resumePath}
                  download="Govardhan_Jadhav_Resume.pdf"
                  onClick={() => setMobileOpen(false)}
                  className="btn-secondary inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-slate-100"
                >
                  <Download className="h-4 w-4 text-cyan-400" />
                  <span>Download Resume</span>
                </a>
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, "#contact", "contact")}
                  className="btn-primary inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Let&apos;s Talk</span>
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
