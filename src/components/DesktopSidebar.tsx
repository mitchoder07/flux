"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Home, LineChart, Repeat, Wallet, Settings, LogOut, BookOpen, CreditCard } from "lucide-react";
import { useFlux } from "@/lib/store";

const ITEMS = [
  { href: "/home", label: "Home", Icon: Home },
  { href: "/markets", label: "Markets", Icon: LineChart },
  { href: "/swap", label: "Swap", Icon: Repeat },
  { href: "/wallet", label: "Wallet", Icon: Wallet },
  { href: "/buy", label: "Buy", Icon: CreditCard },
  { href: "/settings", label: "Settings", Icon: Settings },
];

export function FluxLogo({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden>
      <defs>
        <linearGradient id="fluxLogoGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#5B21B6" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="30" height="30" rx="9" fill="url(#fluxLogoGrad)" />
      <rect
        x="1.75"
        y="1.75"
        width="28.5"
        height="28.5"
        rx="8.25"
        fill="none"
        stroke="rgba(255,255,255,0.18)"
        strokeWidth="1.5"
      />
      <g fill="#FFFFFF">
        <rect x="9.4" y="7" width="4.4" height="18" rx="2.2" />
        <rect x="9.4" y="7" width="11.6" height="4.4" rx="2.2" />
        <rect x="9.4" y="15.8" width="8.6" height="4.4" rx="2.2" />
        <path d="M17.6 13.5 L24.6 18 L17.6 22.5 Z" />
      </g>
    </svg>
  );
}

export function DesktopSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const logout = useFlux((s) => s.logout);
  const toast = useFlux((s) => s.toast);

  const handleLogout = () => {
    logout();
    toast("Logged out of Flux");
    router.push("/");
  };

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r border-line bg-panel lg:flex">
      <div className="flex items-center gap-3 px-6 pt-8">
        <FluxLogo size={38} />
        <div>
          <p className="text-[17px] font-bold leading-tight text-ink">Flux</p>
          <p className="text-[11px] text-ink3">Secure crypto wallet</p>
        </div>
      </div>

      <nav aria-label="Desktop navigation" className="mt-8 flex flex-1 flex-col gap-1 px-4">
        {ITEMS.map(({ href, label, Icon }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                active ? "bg-primary/15 text-primary3" : "text-ink2 hover:bg-card hover:text-ink"
              }`}
            >
              <Icon className="h-[18px] w-[18px]" />
              {label}
            </Link>
          );
        })}
        <Link
          href="/case-study"
          className="mt-2 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink2 transition-colors hover:bg-card hover:text-ink"
        >
          <BookOpen className="h-[18px] w-[18px]" />
          Case study
        </Link>
      </nav>

      <div className="border-t border-line p-4">
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-down2 transition-colors hover:bg-down/10"
        >
          <LogOut className="h-[18px] w-[18px]" />
          Log Out
        </button>
      </div>
    </aside>
  );
}
