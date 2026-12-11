"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, Star, Bell } from "lucide-react";
import { AppHeader, HeaderIconButton } from "@/components/AppHeader";
import { AssetIcon } from "@/components/AssetIcon";
import { Sparkline } from "@/components/Sparkline";
import { BottomSheet } from "@/components/BottomSheet";
import { COINS, type Coin } from "@/lib/data";
import { fmtNum, fmtUsd } from "@/lib/format";
import { useFlux } from "@/lib/store";

type Tab = "gainers" | "losers" | "favorites";

const TABS: { id: Tab; label: string }[] = [
  { id: "gainers", label: "Top Gainers" },
  { id: "losers", label: "Top Losers" },
  { id: "favorites", label: "Favorites" },
];

export default function MarketsPage() {
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<Tab>("gainers");
  const [query, setQuery] = useState("");
  const [alertCoin, setAlertCoin] = useState<Coin | null>(null);
  const [sortOpen, setSortOpen] = useState(false);
  const [sort, setSort] = useState<"change" | "price">("change");
  const [targetPrice, setTargetPrice] = useState("");

  const favorites = useFlux((s) => s.favorites);
  const toggleFavorite = useFlux((s) => s.toggleFavorite);
  const addAlert = useFlux((s) => s.addAlert);
  const toast = useFlux((s) => s.toast);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(() => {
    let list = COINS.filter(
      (c) =>
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.ticker.toLowerCase().includes(query.toLowerCase())
    );
    if (tab === "gainers") list = list.filter((c) => c.change > 0).sort((a, b) => b.change - a.change);
    if (tab === "losers") list = list.filter((c) => c.change < 0).sort((a, b) => a.change - b.change);
    if (tab === "favorites") list = list.filter((c) => favorites.includes(c.id));
    if (sort === "price") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [query, tab, favorites, sort]);

  const movers = useMemo(() => [...COINS].sort((a, b) => b.change - a.change).slice(0, 3), []);

  return (
    <div className="min-h-screen pb-28">
      <AppHeader
        title="Markets"
        right={
          <HeaderIconButton label="Sort options" onClick={() => setSortOpen(true)}>
            <SlidersHorizontal className="h-[18px] w-[18px]" />
          </HeaderIconButton>
        }
      />

      <main className="px-5 pt-4">
        <div className="flex h-11 items-center gap-3 rounded-xl border border-line bg-field px-4">
          <Search className="h-4 w-4 text-ink3" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search coins and networks"
            aria-label="Search coins"
            className="w-full bg-transparent text-sm text-ink placeholder:text-ink3 focus:outline-none"
          />
        </div>

        {loading ? <MarketsSkeleton /> : (
          <>
            <section aria-label="Top movers" className="mt-5">
              <div className="flex items-center justify-between">
                <h2 className="text-[15.5px] font-semibold text-ink">Top movers</h2>
                <span className="text-[11.5px] font-medium text-ink3">24H</span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-3">
                {movers.map((coin, i) => (
                  <motion.div
                    key={coin.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.2 }}
                    className="rounded-2xl border border-line bg-card p-3"
                  >
                    <div className="flex items-center gap-2">
                      <AssetIcon id={coin.id} size={26} />
                      <span className="text-[13.5px] font-semibold text-ink">{coin.ticker}</span>
                    </div>
                    <p className="tnum mt-3 font-mono text-[13px] font-medium text-ink">{fmtUsd(coin.price)}</p>
                    <span className="mt-1.5 inline-block rounded-full bg-up/15 px-2.5 py-1 text-[10.5px] font-semibold text-up2">
                      +{coin.change.toFixed(1)}%
                    </span>
                  </motion.div>
                ))}
              </div>
            </section>

            <div className="mt-5 flex rounded-xl border border-line bg-field p-1" role="tablist" aria-label="Market filters">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === t.id}
                  onClick={() => setTab(t.id)}
                  className={`flex-1 rounded-lg py-2 text-[12.5px] font-semibold transition-colors ${
                    tab === t.id ? "bg-card text-ink shadow-sm" : "text-ink3"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <section aria-label="Coin list" className="mt-2">
              <div className="flex items-center justify-between px-1 pb-1 pt-3">
                <span className="text-[11.5px] font-semibold uppercase tracking-wide text-ink3">Coin</span>
                <span className="text-[11.5px] font-semibold uppercase tracking-wide text-ink3">Price</span>
              </div>

              {filtered.length === 0 ? (
                <EmptyMarkets tab={tab} query={query} />
              ) : (
                filtered.map((coin) => {
                  const up = coin.change >= 0;
                  const fav = favorites.includes(coin.id);
                  return (
                    <div key={coin.id} className="flex items-center gap-3 border-b border-hair py-3">
                      <button
                        type="button"
                        aria-label={fav ? `Remove ${coin.ticker} from favorites` : `Add ${coin.ticker} to favorites`}
                        onClick={() => toggleFavorite(coin.id)}
                        className="flex h-6 w-6 shrink-0 items-center justify-center"
                      >
                        <Star
                          className={`h-4 w-4 transition-colors ${fav ? "fill-[#FACC15] text-[#FACC15]" : "text-ink3/60"}`}
                        />
                      </button>
                      <AssetIcon id={coin.id} size={32} />
                      <div className="min-w-0 flex-1">
                        <p className="text-[14.5px] font-semibold text-ink">{coin.name}</p>
                        <p className="text-[11.5px] text-ink3">{coin.ticker}</p>
                      </div>
                      <div className="h-7 w-14 shrink-0">
                        <Sparkline data={coin.spark} color={up ? "#34D399" : "#EF4444"} height={28} showFill={false} />
                      </div>
                      <div className="w-[92px] text-right">
                        <p className="tnum font-mono text-[14px] font-semibold text-ink">{fmtUsd(coin.price)}</p>
                        <p className={`tnum font-mono text-[11.5px] font-semibold ${up ? "text-up2" : "text-down2"}`}>
                          {up ? "+" : ""}
                          {coin.change.toFixed(1)}%
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Set price alert for ${coin.ticker}`}
                        onClick={() => {
                          setAlertCoin(coin);
                          setTargetPrice(fmtNum(coin.price, coin.price < 10 ? 4 : 2));
                        }}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-card text-ink2 transition-colors active:bg-field"
                      >
                        <Bell className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  );
                })
              )}
            </section>
          </>
        )}
      </main>

      <BottomSheet open={alertCoin !== null} onClose={() => setAlertCoin(null)} title="Set price alert">
        {alertCoin ? (
          <>
            <div className="flex items-center gap-3 rounded-xl border border-line bg-field p-3">
              <AssetIcon id={alertCoin.id} size={32} />
              <div>
                <p className="text-sm font-semibold text-ink">{alertCoin.name}</p>
                <p className="text-xs text-ink3">Current price {fmtUsd(alertCoin.price)}</p>
              </div>
            </div>
            <label className="mt-4 block text-[13px] font-medium text-ink2">Target price (USD)</label>
            <input
              value={targetPrice}
              onChange={(e) => setTargetPrice(e.target.value.replace(/[^0-9.]/g, ""))}
              inputMode="decimal"
              placeholder="0.00"
              className="tnum mt-2 h-12 w-full rounded-xl border border-line bg-field px-4 font-mono text-[15px] text-ink placeholder:text-ink3 focus:border-primary/60 focus:outline-none"
            />
            <p className="mt-2 text-xs text-ink3">
              We will notify you when {alertCoin.ticker} crosses your target.
            </p>
            <button
              type="button"
              onClick={() => {
                const value = parseFloat(targetPrice);
                if (!value || value <= 0) {
                  toast("Enter a valid target price", "error");
                  return;
                }
                addAlert(alertCoin.id, value);
                toast(`${alertCoin.ticker} alert set at ${fmtUsd(value)}`);
                setAlertCoin(null);
              }}
              className="mt-5 flex h-[52px] w-full items-center justify-center rounded-full bg-gradient-to-b from-primary2 to-[#6D28D9] text-[15px] font-semibold text-white active:scale-[0.99]"
            >
              Create alert
            </button>
          </>
        ) : null}
      </BottomSheet>

      <BottomSheet open={sortOpen} onClose={() => setSortOpen(false)} title="Sort by">
        {(
          [
            { id: "change", label: "Biggest 24h change" },
            { id: "price", label: "Highest price" },
          ] as const
        ).map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => {
              setSort(o.id);
              setSortOpen(false);
            }}
            className={`flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-[15px] ${
              sort === o.id ? "text-primary3" : "text-ink"
            }`}
          >
            {o.label}
            {sort === o.id ? <Star className="h-4 w-4 fill-primary3" /> : null}
          </button>
        ))}
      </BottomSheet>
    </div>
  );
}

function EmptyMarkets({ tab, query }: { tab: Tab; query: string }) {
  return (
    <div className="flex flex-col items-center py-16 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-card">
        {tab === "favorites" ? (
          <Star className="h-7 w-7 text-ink3" />
        ) : (
          <Search className="h-7 w-7 text-ink3" />
        )}
      </div>
      <p className="mt-4 text-[15px] font-semibold text-ink">
        {tab === "favorites" ? "No favorites yet" : query ? "No results found" : "Nothing here yet"}
      </p>
      <p className="mt-1.5 max-w-[240px] text-[13px] leading-relaxed text-ink2">
        {tab === "favorites"
          ? "Tap the star on any coin to track it here."
          : `No coins match "${query}". Try another name or ticker.`}
      </p>
    </div>
  );
}

function MarketsSkeleton() {
  return (
    <div aria-label="Loading markets" aria-busy="true">
      <div className="mt-5 grid grid-cols-3 gap-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="skeleton h-[108px] rounded-2xl" />
        ))}
      </div>
      <div className="mt-6 flex flex-col gap-4">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="skeleton h-6 w-6 rounded-full" />
            <div className="skeleton h-8 w-8 rounded-full" />
            <div className="flex-1 space-y-2">
              <div className="skeleton h-3.5 w-24 rounded-full" />
              <div className="skeleton h-3 w-12 rounded-full" />
            </div>
            <div className="skeleton h-7 w-14 rounded-lg" />
            <div className="space-y-2">
              <div className="skeleton h-3.5 w-20 rounded-full" />
              <div className="skeleton h-3 w-10 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
