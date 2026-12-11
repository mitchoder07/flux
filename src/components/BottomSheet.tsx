"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { ReactNode } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}

export function BottomSheet({ open, onClose, title, children }: Props) {
  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Close sheet"
            className="fixed inset-0 z-[60] bg-black/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title ?? "Sheet"}
            className="fixed inset-x-0 bottom-0 z-[61] mx-auto w-full max-w-[420px] rounded-t-3xl border-t border-line bg-card pb-8 shadow-2xl"
            style={{ paddingBottom: "max(2rem, env(safe-area-inset-bottom))" }}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex justify-center pt-3">
              <span className="h-1 w-10 rounded-full bg-ink3/40" />
            </div>
            {title ? (
              <div className="flex items-center justify-between px-5 pt-2">
                <h2 className="text-[16px] font-semibold text-ink">{title}</h2>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={onClose}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-field text-ink2 active:bg-line"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : null}
            <div className="max-h-[70vh] overflow-y-auto px-5 pt-3">{children}</div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
