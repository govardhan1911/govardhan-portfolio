"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";

export type ToastVariant = "info" | "success" | "warning";

interface ToastItem {
  id: number;
  title: string;
  description?: string;
  variant: ToastVariant;
}

interface ToastNoticeProps {
  toasts: ToastItem[];
  onDismiss: (id: number) => void;
}

const variantStyles: Record<
  ToastVariant,
  { border: string; icon: React.ReactNode }
> = {
  success: {
    border: "border-emerald-400/35",
    icon: <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />,
  },
  warning: {
    border: "border-amber-400/35",
    icon: <AlertCircle className="h-5 w-5 shrink-0 text-amber-400" />,
  },
  info: {
    border: "border-cyan-400/35",
    icon: <Info className="h-5 w-5 shrink-0 text-cyan-400" />,
  },
};

export function ToastNotice({ toasts, onDismiss }: ToastNoticeProps) {
  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed right-4 bottom-4 z-[90] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3 sm:right-6 sm:bottom-6"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => {
          const style = variantStyles[toast.variant];
          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className={`pointer-events-auto flex items-start gap-3 rounded-xl border bg-slate-950/92 p-4 shadow-2xl backdrop-blur-xl ${style.border}`}
            >
              {style.icon}
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-100">
                  {toast.title}
                </p>
                {toast.description ? (
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {toast.description}
                  </p>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => onDismiss(toast.id)}
                aria-label="Dismiss notification"
                className="rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
