"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import type { ReactNode } from "react";

interface Props {
  title?: ReactNode;
  back?: string;
  right?: ReactNode;
  left?: ReactNode;
  subtitle?: ReactNode;
}

export function AppHeader({ title, back, right, left, subtitle }: Props) {
  const router = useRouter();

  return (
    <header className="sticky top-0 z-40 border-b border-hair/80 bg-base/85 backdrop-blur-xl">
      <div className="flex items-center gap-3 px-5 pb-3 pt-5">
        {back ? (
          <button
            type="button"
            onClick={() => router.push(back)}
            aria-label="Go back"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-card text-ink transition-colors active:bg-field"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        ) : null}
        {left ? (
          <div className="min-w-0 flex-1">{left}</div>
        ) : (
          <div className="min-w-0 flex-1">
            {title ? (
              <h1 className="truncate text-[17px] font-semibold leading-tight text-ink">{title}</h1>
            ) : null}
            {subtitle ? (
              <p className="mt-0.5 truncate text-xs text-ink3">{subtitle}</p>
            ) : null}
          </div>
        )}
        <div className="flex shrink-0 items-center gap-2">{right}</div>
      </div>
    </header>
  );
}

export function HeaderIconButton({
  children,
  onClick,
  href,
  label,
  badge,
}: {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  label: string;
  badge?: number;
}) {
  const router = useRouter();
  return (
    <button
      type="button"
      aria-label={label}
      onClick={() => (href ? router.push(href) : onClick?.())}
      className="relative flex h-9 w-9 items-center justify-center rounded-full border border-line bg-card text-ink2 transition-colors active:bg-field"
    >
      {children}
      {badge ? (
        <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-down px-1 text-[9.5px] font-bold text-white">
          {badge}
        </span>
      ) : null}
    </button>
  );
}
