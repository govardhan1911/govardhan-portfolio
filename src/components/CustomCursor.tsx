"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion, useSpring } from "framer-motion";

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoverInteractive, setHoverInteractive] = useState(false);

  const cursorX = useSpring(-100, { stiffness: 320, damping: 32, mass: 0.4 });
  const cursorY = useSpring(-100, { stiffness: 320, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = Boolean(
        target.closest("a, button, input, textarea, [role='button']")
      );
      setHoverInteractive(interactive);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [cursorX, cursorY, prefersReducedMotion]);

  if (!enabled || prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[70] hidden lg:block"
      style={{
        x: cursorX,
        y: cursorY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: hoverInteractive ? 1.55 : 1,
      }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <div
        className={`h-8 w-8 rounded-full border transition-colors duration-200 ${
          hoverInteractive
            ? "border-cyan-300/70 bg-cyan-400/10"
            : "border-cyan-400/35 bg-cyan-400/5"
        } shadow-[0_0_24px_rgba(34,211,238,0.2)]`}
      />
    </motion.div>
  );
}
