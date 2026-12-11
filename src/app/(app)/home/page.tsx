"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell, Eye, EyeOff, ArrowUpRight, ArrowDownLeft, Repeat, CreditCard, ChevronRight } from "lucide-react";
import { AppHeader, HeaderIconButton } from "@/components/AppHeader";
import { AssetIcon } from "@/components/AssetIcon";
import { Sparkline } from "@/components/Sparkline";
import { useCountUp } from "@/hooks/useCountUp";
import { ASSETS, ASSET_ORDER, COINS, PORTFOLIO_SPARK } from "@/lib/data";
import { fmtUsd, pct } from "@/lib/format";
import { portfolioChange24h, totalBalance, useFlux } from "@/lib/store";

const ACTIONS = [
  { label: "Send", href: "/wallet/send", Icon: ArrowUpRight, bg: "bg-down/15", fg: "text-down2" },
  { label: "Receive", href: "/wallet/receive", Icon: ArrowDownLeft, bg: "bg-up/15", fg: "text-up2" },
  { label: "Swap", href: "/swap", Icon: Repeat, bg: "bg-primary/15", fg: "text-primary3" },
  { label: "Buy", href: "/buy", Icon: CreditCard, bg: "bg-[#60A5FA]/15", fg: "text-[#60A5FA]" },
];

export default function HomePage() {
  const balances = useFlux((s) => s.balances);
  const user = useFlux((s) => s.user);
  const notifications = useFlux((s) => s.notifications);
  const unread = notifications.filter((n) => !n.read).length;
  const [hidden, setHidden] = useHidden();

  const total = totalBalance(balances);
  const change = portfolioChange24h(balances);
  const animated = useCountUp(total, 400);

  const coinSpark = (id: string) => COINS.find((c) => c.id === id)?.spark ?? PORTFOLIO_SPARK;

  return (
    <div className="min-h-screen pb-28">
      <AppHeader
        left={
          <div>
            <p className="text-[13px] text-ink2">Good morning,</p>
            <h1 className="text-[17px] font-semibold leading-tight text-ink">{user.name.split(" ")[0]}</h1>
          </div>
        }
        right={
          <>
            <HeaderIconButton href="/settings/notifications" label="Notifications" badge={unread}>
              <Bell className="h-[18px] w-[18px]" />
            </HeaderIconButton>
            <Link
              href="/settings"
              aria-label="Profile settings"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-[12px] font-bold text-white"
            >
              {initials(user.name)}
            </Link>
          </>
        }
      />

      <main className="px-5 pt-4">
        <section
          aria-label="Total balance"
          className="relative overflow-hidden rounded-[22px] border border-primary/45 bg-gradient-to-br from-[#2E1A4E] to-[#1C1246] p-5 shadow-lg shadow-primary/10"
        >
          <div className="flex items-start justify-between">
            <p className="text-[11.5px] font-semibold uppercase tracking-[1.2px] text-[#CBB9F2]">Total balance</p>
            <button
              type="button"
              aria-label={hidden ? "Show balance" : "Hide balance"}
              onClick={() => setHidden(!hidden)}
              className="text-[#CBB9F2]/80 transition-colors active:text-white"
            >
              {hidden ? <EyeOff className="h-[18px] w-[18px]" /> : <Eye className="h-[18px] w-[18px]" />}
            </button>
          </div>
          <p className="tnum mt-2 font-mono text-[33px] font-semibold leading-none text-white">
            {hidden ? "$*****.**" : fmtUsd(animated)}
          </p>
          <div className="mt-3 flex">
            <span className="flex items-center gap-1 rounded-full bg-up/15 px-3 py-1.5 text-[11px] font-semibold text-up2">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="m22 7-8.5 8.5-5-5L2 17" stroke="#34D399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M16 7h6v6" stroke="#34D399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {hidden ? "+***" : `+${fmtUsd(change.delta)} (${pct(change.pct)})`}
            </span>
          </div>
          <div className="-mx-1 mt-1">
            <Sparkline data={PORTFOLIO_SPARK} color="#34D399" height={56} />
          </div>
        </section>

        <section aria-label="Quick actions" className="mt-6 grid grid-cols-4 gap-2">
          {ACTIONS.map(({ label, href, Icon, bg, fg }) => (
            <Link key={label} href={href} className="flex flex-col items-center gap-2 rounded-2xl py-1 transition-colors active:bg-card">
              <span className={`flex h-14 w-14 items-center justify-center rounded-full ${bg}`}>
                <Icon className={`h-6 w-6 ${fg}`} />
              </span>
              <span className="text-xs font-medium text-ink2">{label}</span>
            </Link>
          ))}
        </section>

        <section aria-label="Your assets" className="mt-7">
          <div className="flex items-center justify-between">
            <h2 className="text-[15.5px] font-semibold text-ink">Your assets</h2>
            <Link href="/wallet" className="flex items-center gap-0.5 text-[13px] font-semibold text-primary3">
              See all <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-1">
            {ASSET_ORDER.map((id) => {
              const asset = ASSETS[id];
              const amount = balances[id];
              const value = amount * asset.price;
              const up = asset.change >= 0;
              return (
                <Link
                  key={id}
                  href="/wallet"
                  className="-mx-2 flex items-center gap-3 rounded-xl px-2 py-3 transition-colors active:bg-card"
                >
                  <AssetIcon id={id} size={36} />
                  <div className="min-w-0 flex-1">
                    <p className="text-[14.5px] font-semibold text-ink">{asset.name}</p>
                    <p className="text-[11.5px] text-ink3">{asset.ticker}</p>
                  </div>
                  <div className="h-8 w-16 shrink-0 opacity-90">
                    <Sparkline
                      data={coinSpark(id)}
                      color={up ? "#34D399" : "#EF4444"}
                      height={32}
                      showFill={false}
                    />
                  </div>
                  <div className="ml-1 text-right">
                    <p className="tnum font-mono text-[14.5px] font-medium text-ink">
                      {hidden ? "$****" : fmtUsd(value)}
                    </p>
                    <p className={`tnum font-mono text-[11.5px] font-semibold ${up ? "text-up2" : "text-down2"}`}>
                      {pct(asset.change)}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function useHidden(): [boolean, (v: boolean) => void] {
  const [hidden, setHidden] = useState(false);
  return [hidden, setHidden];
}
