"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Building2, CalendarDays, GraduationCap } from "lucide-react";
import { educationList } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic Background"
          title="Education &"
          highlight="Academic Journey"
          description="Strong academic foundation in Computer Engineering, mathematics, and core software development fundamentals."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {educationList.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="glass-card glass-card-hover group relative flex h-full flex-col overflow-hidden rounded-3xl p-6 sm:p-7"
            >
              {/* Top glowing hairline */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
              />

              <div className="mb-5 flex items-center justify-between gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/25 bg-gradient-to-br from-blue-600/20 to-cyan-500/20 text-cyan-300">
                  <GraduationCap className="h-6 w-6" />
                </span>
                <span className="rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1 font-mono text-[11px] font-medium text-cyan-200">
                  {item.tag}
                </span>
              </div>

              <h3 className="font-display text-lg font-bold leading-snug text-white sm:text-xl">
                {item.degree}
              </h3>

              <p className="mt-3 flex items-start gap-2 text-sm text-slate-300">
                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400/85" />
                <span>{item.institution}</span>
              </p>

              <p className="mt-2 flex items-center gap-2 font-mono text-xs text-slate-400">
                <CalendarDays className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                <span>{item.duration}</span>
              </p>

              {/* Score Footer */}
              <div className="mt-auto pt-6">
                <div className="flex items-center justify-between rounded-2xl border border-cyan-400/20 bg-slate-950/65 px-4 py-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
                    <Award className="h-4 w-4 text-cyan-400" />
                    {item.scoreLabel}
                  </span>
                  <span className="font-display text-xl font-bold text-gradient">
                    {item.scoreValue}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
