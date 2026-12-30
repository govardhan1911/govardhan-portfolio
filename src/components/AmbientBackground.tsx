"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface Particle {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
}

const PARTICLES: Particle[] = [
  { id: 1, left: "8%", top: "14%", size: 3, duration: 9, delay: 0 },
  { id: 2, left: "18%", top: "42%", size: 2, duration: 11, delay: 1.2 },
  { id: 3, left: "27%", top: "78%", size: 3, duration: 13, delay: 0.4 },
  { id: 4, left: "41%", top: "22%", size: 2, duration: 10, delay: 2.1 },
  { id: 5, left: "54%", top: "62%", size: 3, duration: 12, delay: 0.8 },
  { id: 6, left: "66%", top: "18%", size: 2, duration: 9.5, delay: 1.7 },
  { id: 7, left: "74%", top: "48%", size: 3, duration: 14, delay: 0.2 },
  { id: 8, left: "86%", top: "26%", size: 2, duration: 10.5, delay: 2.6 },
  { id: 9, left: "91%", top: "72%", size: 3, duration: 11.5, delay: 1.1 },
  { id: 10, left: "12%", top: "86%", size: 2, duration: 12.5, delay: 1.9 },
  { id: 11, left: "61%", top: "88%", size: 2, duration: 10, delay: 0.6 },
  { id: 12, left: "82%", top: "9%", size: 2, duration: 13, delay: 1.4 },
];

export function AmbientBackground() {
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Deep navy base gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(29,78,216,0.22),transparent_65%),radial-gradient(ellipse_60%_50%_at_90%_20%,rgba(6,182,212,0.14),transparent_60%),linear-gradient(180deg,#030712_0%,#050b1a_45%,#030712_100%)]" />

      {/* Subtle architectural grid masked radially */}
      <div
        className="bg-grid-pattern absolute inset-0 opacity-50"
        style={{
          maskImage:
            "radial-gradient(ellipse 85% 65% at 50% 25%, black 15%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 65% at 50% 25%, black 15%, transparent 80%)",
        }}
      />

      {/* Ambient electric blue & cyan gradient orbs */}
      <div className="ambient-orb absolute -top-32 left-[-10%] h-[34rem] w-[34rem] rounded-full bg-blue-600/18 blur-[120px]" />
      <div className="ambient-orb-delayed absolute top-[18%] right-[-10%] h-[30rem] w-[30rem] rounded-full bg-cyan-500/14 blur-[120px]" />
      <div className="ambient-orb absolute bottom-[12%] left-[18%] h-[28rem] w-[28rem] rounded-full bg-indigo-600/10 blur-[130px]" />

      {/* Gentle floating particles */}
      {mounted && !prefersReducedMotion
        ? PARTICLES.map((p) => (
            <motion.span
              key={p.id}
              className="absolute rounded-full bg-cyan-300/45 shadow-[0_0_10px_rgba(34,211,238,0.5)]"
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
              }}
              animate={{
                y: [0, -22, 0],
                opacity: [0.22, 0.72, 0.22],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))
        : null}
    </div>
  );
}
