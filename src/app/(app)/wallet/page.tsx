"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowDownToLine, ArrowUpFromLine, Plus, Percent } from "lucide-react";
import { AppHeader, HeaderIconButton } from "@/components/AppHeader";
import { AssetIcon } from "@/components/AssetIcon";
import { BottomSheet } from "@/components/BottomSheet";
import { useCountUp } from "@/hooks/useCountUp";
import { ASSETS, ASSET_ORDER, STAKE_OFFERS, type AssetId } from "@/lib/data";
import { fmtNgn, fmtNum, fmtUsd } from "@/lib/format";
import { totalBalance, useFlux } from "@/lib/store";

type Tab = "spot" | "funding" | "earn";

const TABS: { id: Tab; label: string }[] = [
  { id: "spot", label: "Spot" },
  { id: "funding", label: "Funding" },
  { id: "earn", label: "Earn" },
];

export default function WalletPage() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("spot");
  const balances = useFlux((s) => s.balances);
  const staked = useFlux((s) => s.staked);
  const addStake = useFlux((s) => s.addStake);
  const toast = useFlux((s) => s.toast);
  const [stakeAsset, setStakeAsset] = useState<(typeof STAKE_OFFERS)[number] | null>(null);
  const [stakeAmount, setStakeAmount] = useState("");

  const spotTotal = ASSET_ORDER.filter((id) => id !== "NGN").reduce(
    (sum, id) => sum + balances[id] * ASSETS[id].price,
    0
  );
  const animated = useCountUp(spotTotal, 400);
  const stakedValue = staked.reduce((sum, p) => sum + p.amount * ASSETS[p.asset].price, 0);

  return (
    <div className="min-h-screen pb-28">
      <AppHeader
        title="Wallet"
        right={
          <HeaderIconButton href="/wallet/history" label="Transaction history">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 3" />
            </svg>
          </HeaderIconButton>
        }
      />

      <main className="px-5 pt-4">
        <div className="flex rounded-xl border border-line bg-field p-1" role="tablist" aria-label="Wallet sections">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`flex-1 rounded-lg py-2 text-[13.5px] font-semibold transition-colors ${
                tab === t.id ? "bg-card text-ink shadow-sm" : "text-ink3"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === "spot" ? (
          <section aria-label="Spot balance" className="mt-5">
            <p className="text-[13px] text-ink2">Spot balance</p>
            <p className="tnum mt-1 font-mono text-[32px] font-semibold text-ink">{fmtUsd(animated)}</p>
            <div className="mt-2">
              {ASSET_ORDER.filter((id) => id !== "NGN").map((id) => {
                const asset = ASSETS[id];
                const amount = balances[id];
                return (
                  <div key={id} className="flex items-center gap-3 border-b border-hair py-3.5">
                    <AssetIcon id={id} size={36} />
                    <div className="min-w-0 flex-1">
                      <p className="text-[14.5px] font-semibold text-ink">{asset.name}</p>
                      <p className="tnum font-mono text-[11.5px] text-ink3">
                        {fmtNum(amount, asset.decimals)} {asset.ticker}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="tnum font-mono text-[14.5px] font-medium text-ink">
                        {fmtUsd(amount * asset.price)}
                      </p>
                      <p className={`tnum font-mono text-[11.5px] font-semibold ${asset.change >= 0 ? "text-up2" : "text-down2"}`}>
                        {asset.change >= 0 ? "+" : ""}
                        {asset.change.toFixed(2)}%
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ) : null}

        {tab === "funding" ? (
          <section aria-label="Funding wallet" className="mt-5">
            <div className="rounded-2xl border border-line bg-card p-5">
              <div className="flex items-center gap-3">
                <AssetIcon id="NGN" size={40} />
                <div>
                  <p className="text-[15px] font-semibold text-ink">Nigerian Naira</p>
                  <p className="text-xs text-ink3">Funding wallet</p>
                </div>
              </div>
              <p className="tnum mt-4 font-mono text-[28px] font-semibold text-ink">
                {fmtNgn(balances.NGN)}
              </p>
              <p className="tnum mt-1 font-mono text-xs text-ink3">= {fmtUsd(balances.NGN / 1532)}</p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => router.push("/wallet/receive")}
                  className="flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-b from-primary2 to-[#6D28D9] text-sm font-semibold text-white active:scale-[0.99]"
                >
                  <ArrowDownToLine className="h-4 w-4" /> Deposit
                </button>
                <button
                  type="button"
                  onClick={() => router.push("/wallet/send")}
                  className="flex h-12 items-center justify-center gap-2 rounded-full border border-line bg-field text-sm font-semibold text-ink active:scale-[0.99]"
                >
                  <ArrowUpFromLine className="h-4 w-4" /> Withdraw
                </button>
              </div>
            </div>
            <p className="mt-4 px-1 text-[12.5px] leading-relaxed text-ink2">
              Deposit naira by bank transfer or P2P, then convert to USDT or USDC from the Swap tab.
            </p>
          </section>
        ) : null}

        {tab === "earn" ? (
          <section aria-label="Earn" className="mt-5">
            <div className="flex items-center gap-2">
              <Percent className="h-4 w-4 text-primary3" />
              <h2 className="text-[15.5px] font-semibold text-ink">Stake and grow your idle assets</h2>
            </div>

            <div className="mt-3 flex flex-col gap-3">
              {STAKE_OFFERS.map((offer) => {
                const asset = ASSETS[offer.asset];
                return (
                  <div key={offer.asset} className="flex items-center gap-3 rounded-2xl border border-line bg-card p-4">
                    <AssetIcon id={offer.asset} size={38} />
                    <div className="min-w-0 flex-1">
                      <p className="text-[14.5px] font-semibold text-ink">{asset.name}</p>
                      <p className="text-[11.5px] text-ink3">{offer.term}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-[15px] font-bold text-up2">{offer.apy.toFixed(1)}% APY</p>
                      <button
                        type="button"
                        onClick={() => {
                          setStakeAsset(offer);
                          setStakeAmount("");
                        }}
                        className="mt-1 rounded-full bg-primary px-4 py-1.5 text-[12.5px] font-semibold text-white active:scale-95"
                      >
                        Stake
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between">
                <h3 className="text-[14.5px] font-semibold text-ink">Your stakes</h3>
                {staked.length > 0 ? (
                  <span className="tnum font-mono text-[12.5px] text-ink2">{fmtUsd(stakedValue)}</span>
                ) : null}
              </div>
              {staked.length === 0 ? (
                <div className="mt-3 flex flex-col items-center rounded-2xl border border-dashed border-line py-10 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-card">
                    <Plus className="h-6 w-6 text-ink3" />
                  </div>
                  <p className="mt-3 text-[14px] font-semibold text-ink">No stakes yet</p>
                  <p className="mt-1 max-w-[230px] text-[12.5px] leading-relaxed text-ink2">
                    Stake USDT, SOL or ETH to earn rewards paid out weekly.
                  </p>
                </div>
              ) : (
                <div className="mt-2 flex flex-col gap-3">
                  {staked.map((pos) => {
                    const asset = ASSETS[pos.asset];
                    const yearly = pos.amount * (pos.apy / 100) * asset.price;
                    return (
                      <div key={pos.id} className="flex items-center gap-3 rounded-2xl border border-line bg-card p-4">
                        <AssetIcon id={pos.asset} size={34} />
                        <div className="min-w-0 flex-1">
                          <p className="text-[14px] font-semibold text-ink">{asset.name}</p>
                          <p className="tnum font-mono text-[11.5px] text-ink3">
                            {fmtNum(pos.amount, asset.decimals)} {asset.ticker} at {pos.apy.toFixed(1)}% APY
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-mono text-[13px] font-semibold text-up2">+{fmtUsd(yearly)}/yr</p>
                          <span className="mt-0.5 inline-block rounded-full bg-up/15 px-2 py-0.5 text-[10.5px] font-semibold text-up2">
                            Active
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        ) : null}
      </main>

      <BottomSheet open={stakeAsset !== null} onClose={() => setStakeAsset(null)} title="Stake">
        {stakeAsset ? (
          <>
            <div className="flex items-center gap-3 rounded-xl border border-line bg-field p-3">
              <AssetIcon id={stakeAsset.asset} size={32} />
              <div className="flex-1">
                <p className="text-sm font-semibold text-ink">{ASSETS[stakeAsset.asset].name}</p>
                <p className="text-xs text-ink3">{stakeAsset.term}</p>
              </div>
              <p className="font-mono text-[15px] font-bold text-up2">{stakeAsset.apy.toFixed(1)}%</p>
            </div>
            <label className="mt-4 block text-[13px] font-medium text-ink2">Amount</label>
            <div className="mt-2 flex items-center gap-2 rounded-xl border border-line bg-field px-4">
              <input
                value={stakeAmount}
                onChange={(e) => setStakeAmount(e.target.value.replace(/[^0-9.]/g, ""))}
                inputMode="decimal"
                placeholder="0.00"
                className="tnum h-12 w-full bg-transparent font-mono text-[16px] text-ink placeholder:text-ink3 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setStakeAmount(String(balances[stakeAsset.asset]))}
                className="text-[12.5px] font-semibold text-primary3"
              >
                Max
              </button>
            </div>
            <p className="mt-2 text-xs text-ink3">
              Available: {fmtNum(balances[stakeAsset.asset], ASSETS[stakeAsset.asset].decimals)}{" "}
              {ASSETS[stakeAsset.asset].ticker}
            </p>
            {stakeAmount ? (
              <p className="mt-3 rounded-xl bg-up/10 px-4 py-3 text-[13px] text-up2">
                Estimated reward: {fmtUsd((parseFloat(stakeAmount) || 0) * (stakeAsset.apy / 100) * ASSETS[stakeAsset.asset].price)} per year
              </p>
            ) : null}
            <button
              type="button"
              onClick={() => {
                const value = parseFloat(stakeAmount) || 0;
                if (value <= 0 || value > balances[stakeAsset.asset]) {
                  toast("Enter an amount within your balance", "error");
                  return;
                }
                addStake(stakeAsset.asset, value, stakeAsset.apy);
                toast(`Staked ${fmtNum(value, ASSETS[stakeAsset.asset].decimals)} ${ASSETS[stakeAsset.asset].ticker}`);
                setStakeAsset(null);
              }}
              className="mt-5 flex h-[52px] w-full items-center justify-center rounded-full bg-gradient-to-b from-primary2 to-[#6D28D9] text-[15px] font-semibold text-white active:scale-[0.99]"
            >
              Stake {ASSETS[stakeAsset.asset].ticker}
            </button>
          </>
        ) : null}
      </BottomSheet>
    </div>
  );
}
