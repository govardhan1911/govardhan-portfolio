"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { FaJava, FaJs, FaReact } from "react-icons/fa6";
import { SiMysql, SiSpringboot } from "react-icons/si";
import { siteConfig } from "@/data/portfolio";
import { useNotice } from "./MotionProvider";

function TypingRole({ roles }: { roles: string[] }) {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState(roles[0] ?? "");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayed(roles[0] ?? "");
      return;
    }

    const currentRole = roles[roleIndex] ?? "";
    let timer: ReturnType<typeof setTimeout>;

    if (!deleting && displayed.length < currentRole.length) {
      timer = setTimeout(() => {
        setDisplayed(currentRole.slice(0, displayed.length + 1));
      }, 65);
    } else if (!deleting && displayed.length === currentRole.length) {
      timer = setTimeout(() => setDeleting(true), 1900);
    } else if (deleting && displayed.length > 0) {
      timer = setTimeout(() => {
        setDisplayed(currentRole.slice(0, displayed.length - 1));
      }, 36);
    } else {
      setDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [deleting, displayed, prefersReducedMotion, roleIndex, roles]);

  return (
    <span className="inline-flex min-h-[2.2rem] items-center font-mono text-lg font-medium text-cyan-300 sm:text-xl lg:text-2xl">
      <span className="mr-2 text-slate-500">&gt;</span>
      <span>{displayed}</span>
      {!prefersReducedMotion ? (
        <motion.span
          aria-hidden="true"
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
          className="ml-1 inline-block h-[1.25em] w-[2px] bg-cyan-400"
        />
      ) : null}
    </span>
  );
}

const floatingBadges = [
  {
    name: "Java",
    icon: FaJava,
    color: "text-orange-400",
    glow: "shadow-[0_0_24px_-4px_rgba(251,146,60,0.45)]",
    position: "-top-4 left-4 sm:-top-5 sm:left-6",
    delay: 0,
  },
  {
    name: "Spring Boot",
    icon: SiSpringboot,
    color: "text-emerald-400",
    glow: "shadow-[0_0_24px_-4px_rgba(52,211,153,0.45)]",
    position: "-top-4 right-3 sm:top-8 sm:-right-6",
    delay: 0.7,
  },
  {
    name: "React.js",
    icon: FaReact,
    color: "text-cyan-400",
    glow: "shadow-[0_0_24px_-4px_rgba(34,211,238,0.5)]",
    position: "top-1/3 -left-3 sm:-left-7",
    delay: 1.3,
  },
  {
    name: "JavaScript",
    icon: FaJs,
    color: "text-yellow-300",
    glow: "shadow-[0_0_24px_-4px_rgba(253,224,71,0.4)]",
    position: "-bottom-4 left-1/3",
    delay: 1.9,
  },
  {
    name: "MySQL",
    icon: SiMysql,
    color: "text-sky-400",
    glow: "shadow-[0_0_24px_-4px_rgba(56,189,248,0.45)]",
    position: "top-1/2 -right-2 sm:-right-6",
    delay: 2.4,
  },
];

export function Hero() {
  const { notify } = useNotice();
  const prefersReducedMotion = useReducedMotion();

  const handleSocialClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    label: string,
    url: string
  ) => {
    if (!url) {
      e.preventDefault();
      notify(
        `${label} URL not configured yet`,
        `Set NEXT_PUBLIC_${label.toUpperCase()}_URL in .env.local or update src/data/portfolio.ts to activate this link.`,
        "info"
      );
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-28 lg:pb-20"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left copy column */}
        <div className="relative z-10 lg:col-span-7">
          {/* Availability badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            </span>
            <span className="text-xs font-medium tracking-wide text-emerald-200 sm:text-sm">
              {siteConfig.badge}
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[4.15rem] xl:leading-[1.08]"
          >
            Hi, I&apos;m{" "}
            <span className="text-gradient block sm:inline">
              Govardhan Jadhav
            </span>
          </motion.h1>

          {/* Animated typing roles */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4"
          >
            <TypingRole roles={siteConfig.heroRoles} />
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300/90 sm:text-lg"
          >
            {siteConfig.heroDescription}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-primary group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white sm:text-base"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href={siteConfig.social.resumePath}
              download="Govardhan_Jadhav_Resume.pdf"
              className="btn-secondary group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-slate-100 hover:text-cyan-200 sm:text-base"
            >
              <Download className="h-4.5 w-4.5 text-cyan-400 transition-transform duration-200 group-hover:-translate-y-0.5" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <span className="mr-1 font-mono text-xs tracking-wider text-slate-500 uppercase">
              Connect
            </span>
            <a
              href={siteConfig.social.github || "#contact"}
              target={siteConfig.social.github ? "_blank" : undefined}
              rel={siteConfig.social.github ? "noopener noreferrer" : undefined}
              onClick={(e) =>
                handleSocialClick(e, "GitHub", siteConfig.social.github)
              }
              aria-label="GitHub profile"
              className="glass-card glass-card-hover inline-flex h-11 w-11 items-center justify-center rounded-xl text-slate-300 hover:text-cyan-300"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href={siteConfig.social.linkedin || "#contact"}
              target={siteConfig.social.linkedin ? "_blank" : undefined}
              rel={siteConfig.social.linkedin ? "noopener noreferrer" : undefined}
              onClick={(e) =>
                handleSocialClick(e, "LinkedIn", siteConfig.social.linkedin)
              }
              aria-label="LinkedIn profile"
              className="glass-card glass-card-hover inline-flex h-11 w-11 items-center justify-center rounded-xl text-slate-300 hover:text-cyan-300"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${siteConfig.social.email}`}
              aria-label={`Email ${siteConfig.social.email}`}
              className="glass-card glass-card-hover inline-flex h-11 w-11 items-center justify-center rounded-xl text-slate-300 hover:text-cyan-300"
            >
              <Mail className="h-5 w-5" />
            </a>
          </motion.div>
        </div>

        {/* Right visual column — animated developer core & floating tech icons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
        >
          {/* Ambient radial halo */}
          <div
            aria-hidden="true"
            className="absolute inset-4 rounded-full bg-gradient-to-tr from-blue-600/30 via-cyan-400/20 to-indigo-500/25 blur-3xl"
          />

          {/* Subtle orbital ring */}
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-[2.5rem] border border-cyan-400/12 bg-gradient-to-br from-blue-500/5 to-cyan-400/5"
          />

          <div className="relative px-3 py-8 sm:px-6 sm:py-10">
            {/* Main Glass Developer Portrait Card */}
            <div className="glass-card relative overflow-hidden rounded-3xl border border-cyan-400/25 p-1.5 shadow-[0_30px_80px_-25px_rgba(14,165,233,0.4)]">
              <div className="relative overflow-hidden rounded-[1.35rem] bg-[#060d1f]">
                {/* Portrait Image */}
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src={siteConfig.profileImage}
                    alt={`${siteConfig.fullName} — ${siteConfig.roleTitle}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 420px"
                    className="object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                  {/* Subtle dark gradient at bottom for crisp text legibility */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#030712] via-[#030712]/75 to-transparent"
                  />

                  {/* Bottom identity & stack strip */}
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="font-display text-base font-bold text-white sm:text-lg">
                          {siteConfig.fullName}
                        </p>
                        <p className="font-mono text-xs text-cyan-300">
                          {siteConfig.roleTitle}
                        </p>
                      </div>
                      <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-1 font-mono text-[10px] font-medium text-emerald-200 backdrop-blur-md">
                        B.E. &apos;26
                      </span>
                    </div>

                    <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                      <div className="rounded-xl border border-slate-700/70 bg-slate-950/80 px-2 py-1.5 backdrop-blur-md">
                        <p className="font-mono text-[9px] tracking-wider text-slate-400 uppercase">
                          Backend
                        </p>
                        <p className="text-[11px] font-semibold text-cyan-300">
                          Spring Boot
                        </p>
                      </div>
                      <div className="rounded-xl border border-slate-700/70 bg-slate-950/80 px-2 py-1.5 backdrop-blur-md">
                        <p className="font-mono text-[9px] tracking-wider text-slate-400 uppercase">
                          Frontend
                        </p>
                        <p className="text-[11px] font-semibold text-blue-300">
                          React.js
                        </p>
                      </div>
                      <div className="rounded-xl border border-slate-700/70 bg-slate-950/80 px-2 py-1.5 backdrop-blur-md">
                        <p className="font-mono text-[9px] tracking-wider text-slate-400 uppercase">
                          Database
                        </p>
                        <p className="text-[11px] font-semibold text-sky-300">
                          MySQL
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Technology Icon Badges */}
            {floatingBadges.map((badge) => {
              const Icon = badge.icon;
              return (
                <motion.div
                  key={badge.name}
                  className={`absolute z-20 ${badge.position}`}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          y: [0, -8, 0],
                        }
                  }
                  transition={{
                    duration: 4.2,
                    delay: badge.delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <div
                    className={`flex items-center gap-2 rounded-2xl border border-slate-700/80 bg-slate-950/90 px-3 py-2 backdrop-blur-xl ${badge.glow}`}
                  >
                    <Icon className={`h-4.5 w-4.5 ${badge.color}`} />
                    <span className="font-mono text-xs font-medium text-slate-100">
                      {badge.name}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
