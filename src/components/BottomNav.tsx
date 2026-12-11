"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LineChart, Repeat, Wallet, Settings } from "lucide-react";

const ITEMS = [
  { href: "/home", label: "Home", Icon: Home },
  { href: "/markets", label: "Markets", Icon: LineChart },
  { href: "/swap", label: "Swap", Icon: Repeat },
  { href: "/wallet", label: "Wallet", Icon: Wallet },
  { href: "/settings", label: "Settings", Icon: Settings },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main navigation"
      className="fixed bottom-0 inset-x-0 z-50 mx-auto w-full max-w-[420px] border-t border-line bg-panel/95 backdrop-blur-xl lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="flex items-stretch justify-between px-2">
        {ITEMS.map(({ href, label, Icon }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          const color = active ? "text-primary3" : "text-ink3";
          return (
            <Link
              key={href}
              href={href}
              aria-label={label}
              aria-current={active ? "page" : undefined}
              className={`flex flex-1 flex-col items-center gap-1 pb-10 pt-2.5 text-[10.5px] font-medium ${color}`}
            >
              <Icon className="h-[22px] w-[22px]" strokeWidth={2} />
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
