"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";
import { MotionConfig } from "framer-motion";
import { ToastNotice, type ToastVariant } from "./ToastNotice";

interface ToastItem {
  id: number;
  title: string;
  description?: string;
  variant: ToastVariant;
}

interface NoticeContextValue {
  notify: (title: string, description?: string, variant?: ToastVariant) => void;
}

const NoticeContext = createContext<NoticeContextValue | null>(null);

export function useNotice() {
  const ctx = useContext(NoticeContext);
  if (!ctx) {
    throw new Error("useNotice must be used within MotionProvider");
  }
  return ctx;
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const notify = useCallback(
    (title: string, description?: string, variant: ToastVariant = "info") => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      setToasts((prev) => [...prev.slice(-2), { id, title, description, variant }]);
      window.setTimeout(() => {
        dismiss(id);
      }, 4500);
    },
    [dismiss]
  );

  return (
    <MotionConfig reducedMotion="user">
      <NoticeContext.Provider value={{ notify }}>
        {children}
        <ToastNotice toasts={toasts} onDismiss={dismiss} />
      </NoticeContext.Provider>
    </MotionConfig>
  );
}
