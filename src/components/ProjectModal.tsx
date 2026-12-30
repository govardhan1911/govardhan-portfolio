"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ExternalLink,
  Github,
  Info,
  Mail,
  X,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { useNotice } from "./MotionProvider";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { notify } = useNotice();

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  const handleLink = (label: string, url: string) => {
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    notify(
      `${label} not configured yet`,
      `Update this URL in src/data/portfolio.ts or via environment variables in .env.local.`,
      "info"
    );
  };

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/82 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-cyan-400/25 bg-[#050b1a]/96 shadow-[0_30px_90px_-20px_rgba(6,182,212,0.35)]"
          >
            {/* Header */}
            <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-slate-800/80 bg-[#050b1a]/92 px-6 py-5 backdrop-blur-xl sm:px-8">
              <div>
                <p className="font-mono text-xs tracking-wider text-cyan-300 uppercase">
                  {project.status}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-xl font-bold text-white sm:text-2xl"
                >
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/80 text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8">
              {/* Full Screenshot Showcase */}
              <div className="mb-7 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/80 p-3 sm:p-5">
                {project.frameType === "mobile" ? (
                  <div className="flex justify-center py-2">
                    <div className="relative aspect-[543/803] w-64 overflow-hidden rounded-2xl border border-slate-700 shadow-2xl sm:w-72">
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        sizes="300px"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="relative aspect-[1900/930] w-full overflow-hidden rounded-xl border border-slate-800">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 92vw, 820px"
                      className="object-cover object-top"
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 gap-7 md:grid-cols-12">
                <div className="space-y-5 md:col-span-7">
                  <div>
                    <h4 className="font-mono text-xs tracking-wider text-slate-400 uppercase">
                      Project Overview
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-200 sm:text-base">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs tracking-wider text-slate-400 uppercase">
                      Key Features
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {project.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm text-slate-300"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-5 md:col-span-5">
                  <div className="rounded-2xl border border-slate-800/80 bg-slate-900/50 p-5">
                    <h4 className="font-mono text-xs tracking-wider text-slate-400 uppercase">
                      Technologies &amp; Scope
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-cyan-400/25 bg-cyan-500/8 px-2.5 py-1 font-mono text-xs text-cyan-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-800/80 bg-slate-900/50 p-5">
                    <h4 className="font-mono text-xs tracking-wider text-slate-400 uppercase">
                      Role &amp; Focus
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {project.roleNote}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleLink("Live demo URL", project.liveUrl)}
                      className="btn-primary inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>
                        {project.liveUrl ? "Open Live Demo" : "Live Demo (Configure URL)"}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleLink("GitHub repository URL", project.githubUrl)
                      }
                      className="btn-secondary inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-medium text-slate-100"
                    >
                      <Github className="h-4 w-4" />
                      <span>
                        {project.githubUrl ? "View Source Code" : "GitHub (Configure URL)"}
                      </span>
                    </button>

                    {!project.liveUrl && !project.githubUrl ? (
                      <div className="mt-1 flex items-start gap-2 rounded-xl border border-cyan-400/20 bg-cyan-500/6 p-3 text-xs text-slate-300">
                        <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>
                          External URLs aren&apos;t set yet. Want a walkthrough or
                          source access?{" "}
                          <a
                            href="#contact"
                            onClick={onClose}
                            className="inline-flex items-center gap-1 font-medium text-cyan-300 underline-offset-2 hover:underline"
                          >
                            <Mail className="h-3 w-3" />
                            Reach out directly
                          </a>
                          .
                        </span>
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
