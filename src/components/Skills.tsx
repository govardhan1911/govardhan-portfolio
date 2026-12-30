"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Boxes,
  Braces,
  Code2,
  Cpu,
  Database,
  HardDrive,
  Layers,
  Network,
  Server,
  Terminal,
  Wrench,
} from "lucide-react";
import {
  FaCss3Alt,
  FaDatabase,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJava,
  FaJs,
  FaPython,
  FaReact,
} from "react-icons/fa6";
import {
  SiAndroidstudio,
  SiHibernate,
  SiMysql,
  SiPostman,
  SiSpringboot,
} from "react-icons/si";
import { skillCategories } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

const categoryIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  languages: Code2,
  backend: Server,
  frontend: Layers,
  database: Database,
  tools: Wrench,
  "core-cs": Cpu,
};

function renderSkillIcon(iconKey: string) {
  const map: Record<string, React.ReactNode> = {
    java: <FaJava className="h-4.5 w-4.5 text-orange-400" />,
    python: <FaPython className="h-4.5 w-4.5 text-sky-300" />,
    javascript: <FaJs className="h-4.5 w-4.5 text-yellow-300" />,
    sql: <FaDatabase className="h-4 w-4 text-cyan-300" />,
    springboot: <SiSpringboot className="h-4.5 w-4.5 text-emerald-400" />,
    hibernate: <SiHibernate className="h-4.5 w-4.5 text-amber-300" />,
    jdbc: <Database className="h-4 w-4 text-blue-300" />,
    restapi: <Server className="h-4 w-4 text-cyan-300" />,
    html5: <FaHtml5 className="h-4.5 w-4.5 text-orange-500" />,
    css3: <FaCss3Alt className="h-4.5 w-4.5 text-blue-400" />,
    react: <FaReact className="h-4.5 w-4.5 text-cyan-400" />,
    mysql: <SiMysql className="h-5 w-5 text-sky-400" />,
    git: <FaGitAlt className="h-4.5 w-4.5 text-orange-400" />,
    github: <FaGithub className="h-4.5 w-4.5 text-slate-200" />,
    postman: <SiPostman className="h-4.5 w-4.5 text-orange-400" />,
    vscode: <Terminal className="h-4 w-4 text-blue-400" />,
    androidstudio: <SiAndroidstudio className="h-4.5 w-4.5 text-emerald-400" />,
    oop: <Boxes className="h-4 w-4 text-cyan-300" />,
    dsa: <Braces className="h-4 w-4 text-indigo-300" />,
    dbms: <HardDrive className="h-4 w-4 text-sky-300" />,
    os: <Cpu className="h-4 w-4 text-cyan-300" />,
    networks: <Network className="h-4 w-4 text-blue-300" />,
  };
  return map[iconKey] ?? <Code2 className="h-4 w-4 text-cyan-300" />;
}

export function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Skills & Stack"
          title="My Technical"
          highlight="Arsenal"
          description="Languages, frameworks, databases, developer tools, and core computer science foundations I work with."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const CategoryIcon = categoryIconMap[category.id] ?? Code2;
            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="glass-card glass-card-hover group relative flex h-full flex-col overflow-hidden rounded-3xl p-6"
              >
                {/* Top subtle gradient accent */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-24 bg-gradient-to-br ${category.accent} opacity-45 blur-2xl transition-opacity duration-300 group-hover:opacity-75`}
                />

                <div className="relative z-10 flex h-full flex-col">
                  {/* Category Header */}
                  <div className="mb-4 flex items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/25 bg-slate-950/75 text-cyan-300 shadow-[0_0_20px_-8px_rgba(34,211,238,0.5)]">
                      <CategoryIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">
                        {category.title}
                      </h3>
                      <p className="font-mono text-[11px] text-cyan-300/80">
                        {category.items.length}{" "}
                        {category.items.length === 1 ? "technology" : "skills"}
                      </p>
                    </div>
                  </div>

                  <p className="mb-5 text-sm leading-relaxed text-slate-400">
                    {category.description}
                  </p>

                  {/* Skill items with non-percentage animated indicator */}
                  <div className="mt-auto space-y-2.5">
                    {category.items.map((skill, sIdx) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{
                          duration: 0.35,
                          delay: idx * 0.04 + sIdx * 0.04,
                        }}
                        className="rounded-xl border border-slate-800/80 bg-slate-950/55 px-3.5 py-2.5 transition-colors hover:border-cyan-400/35"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-900">
                              {renderSkillIcon(skill.iconKey)}
                            </span>
                            <span className="text-sm font-medium text-slate-100">
                              {skill.name}
                            </span>
                          </div>
                          {skill.note ? (
                            <span className="rounded-full border border-sky-400/30 bg-sky-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-sky-300">
                              {skill.note}
                            </span>
                          ) : (
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 rounded-full bg-cyan-400/75 shadow-[0_0_8px_rgba(34,211,238,0.6)]"
                            />
                          )}
                        </div>
                        {/* Subtle animated activity track (no fabricated percentages) */}
                        <div
                          aria-hidden="true"
                          className="skill-track-shimmer mt-2 h-[2px] w-full rounded-full bg-gradient-to-r from-blue-600/35 via-cyan-400/40 to-transparent"
                        />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
