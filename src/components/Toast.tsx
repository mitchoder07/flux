"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Info, X } from "lucide-react";
import { useFlux } from "@/lib/store";

const ICONS = {
  success: <Check className="h-4 w-4 text-up2" strokeWidth={3} />,
  error: <X className="h-4 w-4 text-down2" strokeWidth={3} />,
  info: <Info className="h-4 w-4 text-primary3" strokeWidth={3} />,
};

const BORDERS = {
  success: "border-up/30",
  error: "border-down/30",
  info: "border-primary/40",
};

export function Toaster() {
  const toasts = useFlux((s) => s.toasts);
  const dismiss = useFlux((s) => s.dismissToast);

  return (
    <div className="pointer-events-none fixed bottom-24 inset-x-0 z-[70] mx-auto flex w-full max-w-[420px] flex-col items-center gap-2 px-5 lg:bottom-6">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.button
            key={t.id}
            type="button"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onClick={() => dismiss(t.id)}
            className={`pointer-events-auto flex w-full items-center gap-3 rounded-2xl border bg-card/95 px-4 py-3 text-left shadow-lg backdrop-blur-xl ${BORDERS[t.kind]}`}
          role="status"
          aria-live="assertive"
          >
            <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${t.kind === "success" ? "bg-up/15" : t.kind === "error" ? "bg-down/15" : "bg-primary/20"}`}>
              {ICONS[t.kind]}
            </span>
            <span className="text-sm font-medium text-ink">{t.message}</span>
          </motion.button>
        ))}
      </AnimatePresence>
    </div>
  );
}
