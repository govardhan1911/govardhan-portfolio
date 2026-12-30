"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Eye,
  Github,
  Lock,
  Smartphone,
} from "lucide-react";
import { projects, type ProjectItem } from "@/data/portfolio";
import { useNotice } from "./MotionProvider";
import { ProjectModal } from "./ProjectModal";
import { SectionHeading } from "./SectionHeading";

const statusBadgeStyles: Record<ProjectItem["statusTone"], string> = {
  cyan: "border-cyan-400/35 bg-cyan-500/12 text-cyan-200",
  emerald: "border-emerald-400/35 bg-emerald-500/12 text-emerald-200",
  amber: "border-amber-400/40 bg-amber-500/15 text-amber-200",
};

const statusDotStyles: Record<ProjectItem["statusTone"], string> = {
  cyan: "bg-cyan-400",
  emerald: "bg-emerald-400",
  amber: "bg-amber-400 animate-pulse",
};

function ProjectPreview({
  project,
  onInspect,
}: {
  project: ProjectItem;
  onInspect: () => void;
}) {
  if (project.frameType === "mobile") {
    return (
      <button
        type="button"
        onClick={onInspect}
        aria-label={`Inspect ${project.title} preview`}
        className="group/preview relative flex h-full min-h-[22rem] w-full cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-slate-800/80 bg-[radial-gradient(circle_at_30%_25%,rgba(59,130,246,0.22),transparent_55%),radial-gradient(circle_at_75%_80%,rgba(6,182,212,0.2),transparent_55%),linear-gradient(160deg,#071126_0%,#030712_100%)] p-6 pb-14 focus:outline-none sm:min-h-[26rem] sm:p-8"
      >
        {/* Subtle decorative rings */}
        <div
          aria-hidden="true"
          className="absolute h-64 w-64 rounded-full border border-cyan-400/12 transition-transform duration-700 group-hover/preview:scale-110"
        />
        <div
          aria-hidden="true"
          className="absolute h-80 w-80 rounded-full border border-blue-500/10 transition-transform duration-700 group-hover/preview:scale-105"
        />

        {/* Sleek Android phone mockup frame */}
        <div className="relative z-10 w-[13.5rem] overflow-hidden rounded-[2rem] border-[6px] border-slate-800 bg-slate-950 shadow-[0_30px_70px_-15px_rgba(6,182,212,0.4)] transition-transform duration-500 group-hover/preview:scale-[1.03] sm:w-[15rem]">
          {/* Top speaker notch */}
          <div className="flex items-center justify-center bg-slate-900 py-1.5">
            <span className="h-1.5 w-12 rounded-full bg-slate-700" />
          </div>
          <div className="relative aspect-[543/803] w-full overflow-hidden bg-white">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes="(max-width: 640px) 220px, 260px"
              className="object-cover object-top transition-transform duration-500 group-hover/preview:scale-[1.04]"
            />
          </div>
          <div className="flex items-center justify-center bg-slate-900 py-1.5">
            <span className="h-1 w-14 rounded-full bg-slate-700/80" />
          </div>
        </div>

        {/* Subtle platform tag */}
        <span className="absolute right-3 bottom-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-950/90 px-3 py-1 font-mono text-[11px] text-cyan-200 backdrop-blur-md sm:right-4 sm:bottom-4">
          <Smartphone className="h-3.5 w-3.5 text-cyan-400" />
          Android UI
        </span>

        {/* Hover inspect indicator */}
        <span className="pointer-events-none absolute inset-x-0 top-4 flex justify-center opacity-0 transition-opacity duration-300 group-hover/preview:opacity-100">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-slate-950/88 px-3.5 py-1.5 text-xs font-medium text-cyan-200 backdrop-blur-md">
            <Eye className="h-3.5 w-3.5" />
            View Project Details
          </span>
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onInspect}
      aria-label={`Inspect ${project.title} preview`}
      className="group/preview relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-[#060d1f] text-left shadow-[0_24px_60px_-20px_rgba(2,6,23,0.95)] focus:outline-none"
    >
      {/* Browser chrome */}
      <div className="flex items-center justify-between border-b border-slate-800/90 bg-slate-950/90 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <div className="mx-3 flex flex-1 items-center justify-center">
          <span className="inline-flex max-w-[14rem] items-center gap-1.5 truncate rounded-md border border-slate-800 bg-slate-900/90 px-3 py-0.5 font-mono text-[10px] text-slate-400">
            <Lock className="h-2.5 w-2.5 text-cyan-400/80" />
            {project.id === "reserve-aero"
              ? "reserveaero.app"
              : "sanskriti-bharat.portal"}
          </span>
        </div>
        <ArrowUpRight className="h-3.5 w-3.5 text-slate-500 transition-colors group-hover/preview:text-cyan-300" />
      </div>

      {/* Actual uploaded project screenshot with natural wide aspect ratio */}
      <div className="relative aspect-[1900/930] w-full overflow-hidden bg-slate-950">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          priority={project.id === "reserve-aero"}
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover/preview:scale-[1.045]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover/preview:opacity-100"
        />
        <span className="pointer-events-none absolute right-4 bottom-4 inline-flex translate-y-2 items-center gap-1.5 rounded-full border border-cyan-400/35 bg-slate-950/90 px-3.5 py-1.5 text-xs font-medium text-cyan-200 opacity-0 backdrop-blur-md transition-all duration-300 group-hover/preview:translate-y-0 group-hover/preview:opacity-100">
          <Eye className="h-3.5 w-3.5" />
          Inspect Case Study
        </span>
      </div>
    </button>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const { notify } = useNotice();

  const handleGitHubClick = (project: ProjectItem) => {
    if (project.githubUrl) {
      window.open(project.githubUrl, "_blank", "noopener,noreferrer");
      return;
    }
    notify(
      "GitHub repository link not configured",
      `Add the repository URL for "${project.title}" in src/data/portfolio.ts (or .env.local).`,
      "info"
    );
  };

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Work"
          title="Things I've"
          highlight="Built"
          description="Real-world full-stack web applications, Android systems, and cultural portals crafted with clean architecture and practical problem-solving."
        />

        <div className="space-y-10 sm:space-y-14">
          {projects.map((project, idx) => {
            const reverse = idx % 2 === 1;
            const visibleFeatures = project.features.slice(0, 5);
            const remainingCount = project.features.length - visibleFeatures.length;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="glass-card glass-card-hover group relative overflow-hidden rounded-[2rem] p-5 sm:p-7 lg:p-8"
              >
                {/* Background ambient glow inside featured card */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-24 h-64 w-64 rounded-full blur-[90px] transition-opacity duration-500 ${
                    reverse
                      ? "-left-24 bg-blue-600/18"
                      : "-right-24 bg-cyan-500/16"
                  } opacity-60 group-hover:opacity-95`}
                />

                <div className="relative z-10 grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
                  {/* Visual Preview */}
                  <div
                    className={`${
                      project.frameType === "mobile"
                        ? "lg:col-span-5"
                        : "lg:col-span-7"
                    } ${reverse ? "lg:order-2" : "lg:order-1"}`}
                  >
                    <ProjectPreview
                      project={project}
                      onInspect={() => setSelectedProject(project)}
                    />
                  </div>

                  {/* Project Info */}
                  <div
                    className={`flex flex-col ${
                      project.frameType === "mobile"
                        ? "lg:col-span-7"
                        : "lg:col-span-5"
                    } ${reverse ? "lg:order-1" : "lg:order-2"}`}
                  >
                    {/* Index & Status badge */}
                    <div className="mb-4 flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold text-cyan-400">
                        0{idx + 1}
                      </span>
                      <span className="h-px w-6 bg-cyan-400/40" />
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${statusBadgeStyles[project.statusTone]}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${statusDotStyles[project.statusTone]}`}
                        />
                        {project.status}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-[1.75rem] sm:leading-tight">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 font-mono text-xs text-cyan-300/85">
                      {project.subtitle}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-[0.96rem]">
                      {project.description}
                    </p>

                    {/* Key features */}
                    <ul className="mt-5 space-y-2">
                      {visibleFeatures.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm text-slate-300"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                          <span>{feature}</span>
                        </li>
                      ))}
                      {remainingCount > 0 ? (
                        <li className="pl-6 font-mono text-xs text-cyan-300/85">
                          + {remainingCount} more key{" "}
                          {remainingCount === 1 ? "feature" : "features"} in
                          project details
                        </li>
                      ) : null}
                    </ul>

                    {/* Tech Badges */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-cyan-400/20 bg-slate-900/85 px-2.5 py-1 font-mono text-[11px] font-medium text-cyan-100"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="btn-primary inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white"
                      >
                        <Eye className="h-4 w-4" />
                        <span>View Project</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleGitHubClick(project)}
                        className="btn-secondary inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-slate-100 hover:text-cyan-200"
                      >
                        <Github className="h-4 w-4" />
                        <span>GitHub</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Rich Project Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
