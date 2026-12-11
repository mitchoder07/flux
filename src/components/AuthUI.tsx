"use client";

import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { FluxLogo } from "@/components/DesktopSidebar";
import type { ReactNode } from "react";

export function AuthShell({
  title,
  subtitle,
  back,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  back?: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  const router = useRouter();
  return (
    <main className="min-h-screen bg-base">
      <div className="mx-auto flex min-h-screen w-full max-w-[420px] flex-col px-5 pb-8 pt-6 sm:border-x sm:border-line/60">
        <div className="flex items-center justify-between">
          {back ? (
            <button
              type="button"
              onClick={() => router.push(back)}
              aria-label="Go back"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-card text-ink"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          ) : (
            <span className="h-9 w-9" />
          )}
          <FluxLogo size={32} />
          <span className="h-9 w-9" />
        </div>

        <div className="mt-10">
          <h1 className="text-[26px] font-bold text-ink">{title}</h1>
          <p className="mt-1.5 text-sm text-ink2">{subtitle}</p>
        </div>

        <div className="mt-8 flex flex-1 flex-col">{children}</div>

        {footer ? <div className="mt-6 text-center text-sm text-ink2">{footer}</div> : null}
      </div>
    </main>
  );
}

export function FieldLabel({ children }: { children: ReactNode }) {
  return <label className="mb-2 block text-[13px] font-medium text-ink2">{children}</label>;
}

export function FieldError({ children }: { children?: string }) {
  if (!children) return null;
  return <p className="mt-1.5 text-xs font-medium text-down2">{children}</p>;
}

export function Input({
  value,
  onChange,
  type = "text",
  placeholder,
  error,
  right,
  inputMode,
  maxLength,
  autoComplete,
}: {
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  error?: boolean;
  right?: ReactNode;
  inputMode?: "text" | "numeric" | "decimal" | "email" | "tel";
  maxLength?: number;
  autoComplete?: string;
}) {
  return (
    <div
      className={`flex items-center gap-2 rounded-xl border bg-field px-4 transition-colors focus-within:border-primary/60 ${
        error ? "border-down/60" : "border-line"
      }`}
    >
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        type={type}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        inputMode={inputMode}
        maxLength={maxLength}
        autoComplete={autoComplete}
        className="h-12 w-full bg-transparent text-[15px] text-ink placeholder:text-ink3 focus:outline-none"
      />
      {right}
    </div>
  );
}

export function PrimaryButton({
  children,
  onClick,
  disabled,
  className,
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`flex h-[54px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-primary2 to-[#6D28D9] text-[15px] font-semibold text-white shadow-lg shadow-primary/25 transition-all active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none ${className ?? ""}`}
    >
      {children}
    </button>
  );
}

export function AuthFooterLink({ text, href, label }: { text: string; href: string; label: string }) {
  return (
    <p>
      {text}{" "}
      <Link href={href} className="font-semibold text-primary3">
        {label}
      </Link>
    </p>
  );
}
