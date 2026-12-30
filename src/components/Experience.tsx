"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  CalendarDays,
  CheckCircle2,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { experiences } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Career Timeline"
          title="Professional"
          highlight="Experience"
          description="Hands-on industry internship and academic backend engineering experience building real web and Android applications."
        />

        <div className="relative">
          {/* Glowing vertical timeline spine */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-5 w-[2px] bg-gradient-to-b from-cyan-400/70 via-blue-500/40 to-transparent md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-10 sm:space-y-12">
            {experiences.map((exp, idx) => {
              const isLeft = idx % 2 === 0;
              const Icon =
                exp.type === "Internship" ? Briefcase : GraduationCap;

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`relative grid grid-cols-1 items-start md:grid-cols-2 ${
                    isLeft ? "" : "md:direction-rtl"
                  }`}
                >
                  {/* Center timeline node */}
                  <div
                    aria-hidden="true"
                    className="absolute top-6 left-5 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-cyan-400/50 bg-[#050b1a] text-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.45)] md:left-1/2"
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </div>

                  {/* Card wrapper positioned alternating on desktop */}
                  <div
                    className={`pl-14 md:pl-0 ${
                      isLeft
                        ? "md:col-start-1 md:pr-12"
                        : "md:col-start-2 md:pl-12"
                    }`}
                  >
                    <article className="glass-card glass-card-hover group relative overflow-hidden rounded-3xl p-6 sm:p-7">
                      <div
                        aria-hidden="true"
                        className="absolute -top-20 -right-20 h-44 w-44 rounded-full bg-blue-500/10 blur-3xl transition-opacity duration-300 group-hover:opacity-90"
                      />

                      <div className="relative z-10">
                        {/* Meta Row */}
                        <div className="mb-4 flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${
                              exp.type === "Internship"
                                ? "border-cyan-400/35 bg-cyan-500/10 text-cyan-300"
                                : "border-indigo-400/35 bg-indigo-500/10 text-indigo-200"
                            }`}
                          >
                            {exp.type}
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                            <CalendarDays className="h-3.5 w-3.5 text-cyan-400/80" />
                            {exp.duration}
                          </span>
                        </div>

                        {/* Title & Organization */}
                        <h3 className="font-display text-xl font-bold text-white sm:text-[1.35rem]">
                          {exp.title}
                        </h3>
                        <p className="mt-1 text-base font-medium text-cyan-300">
                          {exp.organization}
                        </p>
                        <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-400">
                          <MapPin className="h-3.5 w-3.5 text-slate-500" />
                          {exp.location}
                        </p>

                        {/* Responsibilities */}
                        <ul className="mt-5 space-y-2.5 border-t border-slate-800/80 pt-4">
                          {exp.responsibilities.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400/90" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Technologies / Focus tags */}
                        <div className="mt-5 flex flex-wrap gap-2">
                          {exp.highlights.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-lg border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 font-mono text-[11px] text-slate-200"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </article>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
