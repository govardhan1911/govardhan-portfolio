"use client";

import React from "react";
import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
}: SectionHeadingProps) {
  const alignClass =
    align === "center" ? "mx-auto text-center items-center" : "text-left items-start";

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-14 flex max-w-2xl flex-col gap-4 ${alignClass}`}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/8 px-3.5 py-1 font-mono text-xs font-medium tracking-wider text-cyan-300 uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
        {eyebrow}
      </span>

      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
        {title}{" "}
        {highlight ? <span className="text-gradient">{highlight}</span> : null}
      </h2>

      {description ? (
        <p className="text-base leading-relaxed text-slate-400 sm:text-[1.05rem]">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
