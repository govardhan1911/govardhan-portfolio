"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Award,
  Briefcase,
  Building2,
  CalendarDays,
  Code2,
  GraduationCap,
} from "lucide-react";
import {
  aboutInfoCards,
  resumeHighlights,
  siteConfig,
} from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

const iconMap = {
  graduation: GraduationCap,
  building: Building2,
  award: Award,
  briefcase: Briefcase,
  calendar: CalendarDays,
};

export function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get to know me"
          title="About"
          highlight="Me"
          description="Building clean backend systems and thoughtful full-stack experiences grounded in core computer science fundamentals."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Narrative panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card glass-card-hover relative overflow-hidden rounded-3xl p-7 sm:p-9 lg:col-span-7"
          >
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 h-56 w-56 rounded-full bg-cyan-500/12 blur-3xl"
            />
            <div className="relative z-10">
              <div className="mb-5 inline-flex items-center gap-2 rounded-xl border border-cyan-400/25 bg-cyan-500/10 px-3 py-1.5 font-mono text-xs text-cyan-300">
                <Code2 className="h-4 w-4" />
                <span>Software Engineering Profile</span>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-slate-300 sm:text-[1.05rem]">
                {siteConfig.aboutParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Core Engineering Focus chips */}
              <div className="mt-7 flex flex-wrap gap-2 border-t border-slate-800/80 pt-6">
                {[
                  "Java & Spring Boot",
                  "React.js",
                  "REST API Design",
                  "MySQL & Locking",
                  "Problem Solving",
                ].map((focus) => (
                  <span
                    key={focus}
                    className="rounded-full border border-slate-700/80 bg-slate-900/80 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
                  >
                    {focus}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Info cards grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {aboutInfoCards.map((card, index) => {
              const Icon = iconMap[card.iconKey];
              return (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="glass-card glass-card-hover flex items-start gap-4 rounded-2xl p-4.5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-gradient-to-br from-blue-600/20 to-cyan-500/20 text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-xs tracking-wider text-slate-400 uppercase">
                      {card.label}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white sm:text-[0.95rem]">
                      {card.value}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Factual Resume Highlights Strip */}
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {resumeHighlights.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="glass-card glass-card-hover group relative overflow-hidden rounded-2xl p-5 text-center sm:p-6"
            >
              <div
                aria-hidden="true"
                className="mx-auto mb-3 h-1 w-10 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-300 group-hover:w-16"
              />
              <p className="font-display text-3xl font-bold tracking-tight text-gradient sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-white">
                {stat.label}
              </p>
              <p className="mt-0.5 text-xs text-slate-400">{stat.sublabel}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
