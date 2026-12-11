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
    <span
      className="flex items-center justify-center rounded-[26%] border border-primary2/60 bg-gradient-to-b from-primary2 to-[#5B21B6]"
      style={{ width: size, height: size }}
      aria-hidden
    >
      <svg width={size * 0.54} height={size * 0.54} viewBox="0 0 24 24" fill="none">
        <path
          d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"
          fill="#FFFFFF"
        />
      </svg>
    </span>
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
