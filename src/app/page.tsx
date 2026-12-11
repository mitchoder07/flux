"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDownLeft, ArrowUpRight, CreditCard, Repeat, Search } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { AssetIcon } from "@/components/AssetIcon";
import { type TxType } from "@/lib/data";
import { useFlux } from "@/lib/store";

const FILTERS: { id: TxType | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "send", label: "Send" },
  { id: "receive", label: "Receive" },
  { id: "swap", label: "Swap" },
  { id: "buy", label: "Buy" },
];

const TYPE_STYLES: Record<TxType, { bg: string; fg: string; Icon: typeof ArrowUpRight }> = {
  send: { bg: "bg-down/15", fg: "text-down2", Icon: ArrowUpRight },
  receive: { bg: "bg-up/15", fg: "text-up2", Icon: ArrowDownLeft },
  swap: { bg: "bg-primary/15", fg: "text-primary3", Icon: Repeat },
  buy: { bg: "bg-[#60A5FA]/15", fg: "text-[#60A5FA]", Icon: CreditCard },
};

const STATUS_STYLES = {
  Completed: "bg-up/15 text-up2",
  Pending: "bg-warn/15 text-warn2",
  Failed: "bg-down/15 text-down2",
};

export default function HistoryPage() {
  const transactions = useFlux((s) => s.transactions);
  const [filter, setFilter] = useState<TxType | "all">("all");

  const filtered = transactions.filter((t) => filter === "all" || t.type === filter);

  const groups: { label: string; items: typeof filtered }[] = [];
  filtered.forEach((t) => {
    const g = groups.find((x) => x.label === t.dateLabel);
    if (g) g.items.push(t);
    else groups.push({ label: t.dateLabel, items: [t] });
  });

  return (
    <div className="min-h-screen pb-28">
      <AppHeader title="Transactions" back="/wallet" />

      <main className="px-5 pt-4">
        <div className="flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Transaction filters">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-[12.5px] font-semibold transition-colors ${
                filter === f.id ? "bg-primary text-white" : "border border-line bg-field text-ink2"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <EmptyHistory filter={filter} />
        ) : (
          <section aria-label="Transaction list" className="mt-5 flex flex-col gap-5">
            {groups.map((group) => (
              <div key={group.label}>
                <p className="mb-1 px-1 text-[11px] font-semibold tracking-wide text-ink3">{group.label}</p>
                {group.items.map((t) => {
                  const style = TYPE_STYLES[t.type];
                  return (
                    <Link
                      key={t.id}
                      href={`/wallet/history/${t.id}`}
                      className="-mx-1 flex items-center gap-3 rounded-xl px-1 py-3 transition-colors active:bg-card"
                    >
                      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${style.bg}`}>
                        <style.Icon className={`h-4.5 w-4.5 ${style.fg}`} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[14.5px] font-semibold text-ink">{t.title}</p>
                        <p className="truncate text-[11.5px] text-ink3">{t.subtitle}</p>
                      </div>
                      <div className="text-right">
                        <p
                          className={`tnum font-mono text-[14px] font-semibold ${
                            t.signedAmount.startsWith("+") ? "text-up2" : "text-down2"
                          }`}
                        >
                          {t.signedAmount}
                        </p>
                        <div className="mt-1 flex items-center justify-end gap-2">
                          <span className="text-[11px] text-ink3">{t.time}</span>
                          <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${STATUS_STYLES[t.status]}`}>
                            {t.status}
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}

function EmptyHistory({ filter }: { filter: TxType | "all" }) {
  const label = filter === "all" ? "" : FILTERS.find((f) => f.id === filter)?.label.toLowerCase();
  return (
    <div className="flex flex-col items-center py-20 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-card">
        <Search className="h-7 w-7 text-ink3" />
      </div>
      <p className="mt-4 text-[15px] font-semibold text-ink">
        {filter === "all" ? "No transactions yet" : `No ${label} transactions yet`}
      </p>
      <p className="mt-1.5 max-w-[250px] text-[13px] leading-relaxed text-ink2">
        {filter === "all"
          ? "Your sends, receives, swaps and buys will appear here."
          : `When you ${filter === "buy" ? "buy crypto" : `${label} crypto`}, it will show up here.`}
      </p>
      <div className="mt-6 flex gap-3">
        <Link
          href="/wallet/receive"
          className="rounded-full bg-gradient-to-b from-primary2 to-[#6D28D9] px-6 py-3 text-[13.5px] font-semibold text-white active:scale-[0.98]"
        >
          Receive crypto
        </Link>
      </div>
    </div>
  );
}
