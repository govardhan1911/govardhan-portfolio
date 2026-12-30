"use client";

import React from "react";
import { Github, Linkedin, Mail, Terminal } from "lucide-react";
import { navItems, siteConfig } from "@/data/portfolio";
import { useNotice } from "./MotionProvider";

export function Footer() {
  const { notify } = useNotice();
  const year = new Date().getFullYear();

  const handleSocialClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    label: string,
    url: string
  ) => {
    if (!url) {
      e.preventDefault();
      notify(
        `${label} URL not configured yet`,
        `Set NEXT_PUBLIC_${label.toUpperCase()}_URL in .env.local or update src/data/portfolio.ts.`,
        "info"
      );
    }
  };

  return (
    <footer className="relative border-t border-slate-800/80 bg-[#02050d]/90">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-20 sm:px-6 sm:pb-12 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          {/* Brand & Tagline */}
          <div className="text-center md:text-left">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                <Terminal className="h-4 w-4" />
              </span>
              <span className="font-display text-base font-bold tracking-wider">
                GOVARDHAN<span className="text-cyan-400">.DEV</span>
              </span>
            </a>
            <p className="mt-3 text-sm text-slate-400">
              Designed &amp; Developed with passion by Govardhan Jadhav.
            </p>
          </div>

          {/* Nav Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="text-sm text-slate-400 transition-colors hover:text-cyan-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-2.5">
            <a
              href={siteConfig.social.github || "#contact"}
              target={siteConfig.social.github ? "_blank" : undefined}
              rel={siteConfig.social.github ? "noopener noreferrer" : undefined}
              onClick={(e) =>
                handleSocialClick(e, "GitHub", siteConfig.social.github)
              }
              aria-label="GitHub profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
            >
              <Github className="h-4.5 w-4.5" />
            </a>
            <a
              href={siteConfig.social.linkedin || "#contact"}
              target={siteConfig.social.linkedin ? "_blank" : undefined}
              rel={
                siteConfig.social.linkedin ? "noopener noreferrer" : undefined
              }
              onClick={(e) =>
                handleSocialClick(e, "LinkedIn", siteConfig.social.linkedin)
              }
              aria-label="LinkedIn profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
            >
              <Linkedin className="h-4.5 w-4.5" />
            </a>
            <a
              href={`mailto:${siteConfig.social.email}`}
              aria-label={`Email ${siteConfig.social.email}`}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
            >
              <Mail className="h-4.5 w-4.5" />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-800/60 pt-6 text-center text-xs text-slate-500">
          &copy; {year} {siteConfig.fullName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
