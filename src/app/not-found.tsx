import Link from "next/link";
import { ArrowLeft, Terminal } from "lucide-react";
import { AmbientBackground } from "@/components/AmbientBackground";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4">
      <AmbientBackground />
      <div className="glass-card relative z-10 w-full max-w-lg rounded-3xl p-8 text-center sm:p-12">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300 shadow-[0_0_28px_-6px_rgba(34,211,238,0.5)]">
          <Terminal className="h-7 w-7" />
        </div>
        <p className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
          Error 404
        </p>
        <h1 className="mt-3 font-display text-6xl font-bold tracking-tight text-gradient sm:text-7xl">
          404
        </h1>
        <h2 className="mt-4 font-display text-xl font-semibold text-white sm:text-2xl">
          Route Not Found
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
          The page you&apos;re looking for doesn&apos;t exist or may have been
          moved. Let&apos;s get you back to Govardhan&apos;s portfolio.
        </p>
        <Link
          href="/"
          className="btn-primary mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Portfolio</span>
        </Link>
      </div>
    </div>
  );
}
