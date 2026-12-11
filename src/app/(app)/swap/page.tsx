"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Check, ChevronDown, RefreshCw, TriangleAlert } from "lucide-react";
import { AppHeader, HeaderIconButton } from "@/components/AppHeader";
import { AssetIcon } from "@/components/AssetIcon";
import { BottomSheet } from "@/components/BottomSheet";
import { ASSETS, ASSET_ORDER, type AssetId } from "@/lib/data";
import { fmtNum, fmtUsd, shortHash } from "@/lib/format";
import { useFlux } from "@/lib/store";

const SLIPPAGES = [0.1, 0.5, 1.0];
const FEE_RATE = 0.001;

export default function SwapPage() {
  const router = useRouter();
  const balances = useFlux((s) => s.balances);
  const applyDelta = useFlux((s) => s.applyDelta);
  const addTx = useFlux((s) => s.addTx);
  const toast = useFlux((s) => s.toast);

  const [payId, setPayId] = useState<AssetId>("USDT");
  const [receiveId, setReceiveId] = useState<AssetId>("ETH");
  const [amount, setAmount] = useState("250.00");
  const [slippage, setSlippage] = useState(0.5);
  const [rotate, setRotate] = useState(0);
  const [selector, setSelector] = useState<null | "pay" | "receive">(null);
  const [confirm, setConfirm] = useState(false);
  const [phase, setPhase] = useState<"idle" | "processing" | "done">("idle");
  const [ageSec, setAgeSec] = useState(5);
  const [jitter, setJitter] = useState(1);

  useEffect(() => {
    const t = setInterval(() => {
      setAgeSec((s) => {
        if (s >= 30) {
          setJitter(1 + (Math.random() - 0.5) * 0.002);
          return 0;
        }
        return s + 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const pay = ASSETS[payId];
  const receive = ASSETS[receiveId];
  const amt = parseFloat(amount) || 0;
  const usdValue = amt * pay.price * jitter;
  const rate = (pay.price / receive.price) * jitter;
  const receiveAmount = amt * rate * (1 - FEE_RATE);
  const feeUsd = usdValue * FEE_RATE;
  const impact = usdValue * 0.0015;
  const insufficient = amt > balances[payId];

  const impactLevel = impact > 1 ? "high" : impact > 0.5 ? "medium" : "low";
  const impactColor = impactLevel === "high" ? "text-down2" : "text-warn2";
  const impactBg = impactLevel === "high" ? "bg-down/10 border-down/30" : "bg-warn/10 border-warn/30";

  const swapSides = () => {
    setPayId(receiveId);
    setReceiveId(payId);
    setRotate(rotate + 180);
  };

  const doSwap = () => {
    setPhase("processing");
    setTimeout(() => {
      applyDelta(payId, -amt);
      applyDelta(receiveId, receiveAmount);
      addTx({
        id: `txnew${Date.now()}`,
        type: "swap",
        asset: receiveId,
        title: `Swapped ${pay.ticker}`,
        subtitle: `${pay.ticker} to ${receive.ticker}`,
        signedAmount: `+${fmtNum(receiveAmount, ASSETS[receiveId].decimals)} ${receive.ticker}`,
        valueUsd: usdValue,
        status: "Completed",
        dateLabel: "TODAY, DEC 11",
        time: "Just now",
        counterparty: "Flux Swap",
        network: "Ethereum (ERC-20)",
        fee: fmtUsd(feeUsd),
        hash: shortHash(),
        confirmations: { current: 12, required: 12 },
      });
      toast(`Swapped ${fmtNum(amt, pay.decimals)} ${pay.ticker} for ${fmtNum(receiveAmount, receive.decimals)} ${receive.ticker}`);
      setPhase("done");
    }, 1400);
  };

  const options = useMemo(() => ASSET_ORDER.filter((id) => id !== "NGN"), []);

  return (
    <div className="min-h-screen pb-28">
      <AppHeader
        title="Swap"
        right={
          <HeaderIconButton
            label="Refresh rates"
            onClick={() => {
              setJitter(1 + (Math.random() - 0.5) * 0.002);
              setAgeSec(0);
            }}
          >
            <RefreshCw className="h-[17px] w-[17px]" />
          </HeaderIconButton>
        }
      />

      <main className="px-5 pt-4">
        <section aria-label="You pay" className="rounded-2xl border border-line bg-card p-4">
          <div className="flex items-center justify-between">
            <span className="text-[12.5px] font-medium text-ink2">You Pay</span>
            <span className="tnum font-mono text-[11.5px] text-ink3">
              Balance: {fmtNum(balances[payId], pay.decimals)}
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setSelector("pay")}
              className="flex h-10 shrink-0 items-center gap-2 rounded-full border border-[#2A3350] bg-field pl-1.5 pr-3"
              aria-label="Select asset to pay"
            >
              <AssetIcon id={payId} size={28} />
              <span className="text-[14px] font-semibold text-ink">{pay.ticker}</span>
              <ChevronDown className="h-4 w-4 text-ink2" />
            </button>
            <input
              value={amount}
              onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ""))}
              inputMode="decimal"
              aria-label="Amount to pay"
              placeholder="0.00"
              className={`tnum w-full min-w-0 bg-transparent text-right font-mono text-[25px] font-bold focus:outline-none ${
                insufficient ? "text-down2" : "text-ink"
              } placeholder:text-ink3`}
            />
          </div>
          <div className="mt-1 flex items-center justify-between">
            {insufficient ? (
              <p className="text-xs font-medium text-down2">Insufficient {pay.ticker} balance</p>
            ) : (
              <span />
            )}
            <span className="tnum font-mono text-xs text-ink3">= {fmtUsd(usdValue)}</span>
          </div>
        </section>

        <div className="relative z-10 -my-[18px] flex justify-center">
          <motion.button
            type="button"
            aria-label="Flip swap direction"
            onClick={swapSides}
            animate={{ rotate }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            whileTap={{ scale: 0.92 }}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/40 ring-4 ring-base"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="m17 2 4 4-4 4" />
              <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
              <path d="m7 22-4-4 4-4" />
              <path d="M21 13v1a4 4 0 0 1-4 4H3" />
            </svg>
          </motion.button>
        </div>

        <section aria-label="You receive" className="rounded-2xl border border-line bg-card p-4 pt-7">
          <div className="flex items-center justify-between">
            <span className="text-[12.5px] font-medium text-ink2">You Receive</span>
            <span className="tnum font-mono text-[11.5px] text-ink3">
              Balance: {fmtNum(balances[receiveId], receive.decimals)}
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setSelector("receive")}
              className="flex h-10 shrink-0 items-center gap-2 rounded-full border border-[#2A3350] bg-field pl-1.5 pr-3"
              aria-label="Select asset to receive"
            >
              <AssetIcon id={receiveId} size={28} />
              <span className="text-[14px] font-semibold text-ink">{receive.ticker}</span>
              <ChevronDown className="h-4 w-4 text-ink2" />
            </button>
            <p className="tnum w-full min-w-0 text-right font-mono text-[25px] font-bold text-up2">
              {amt > 0 ? fmtNum(receiveAmount, Math.min(receive.decimals + 2, 6)) : "0.00"}
            </p>
          </div>
          <p className="tnum mt-1 text-right font-mono text-xs text-ink3">
            = {fmtUsd(receiveAmount * receive.price)}
          </p>
        </section>

        <div className="mt-5 flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <RefreshCw className="h-3.5 w-3.5 text-ink3" />
            <span className="tnum font-mono text-[13px] font-medium text-ink2">
              1 {pay.ticker} = {fmtNum(rate, 6)} {receive.ticker}
            </span>
          </div>
          <span className="text-[11.5px] text-ink3">Updated {ageSec}s ago</span>
        </div>

        {impact > 0.1 ? (
          <div className={`mt-3 flex items-start gap-3 rounded-2xl border p-4 ${impactBg}`}>
            <TriangleAlert className={`mt-0.5 h-4.5 w-4.5 shrink-0 ${impactColor}`} />
            <div>
              <p className={`text-[13px] font-semibold ${impactColor}`}>
                Price impact {impact.toFixed(2)}% ({impactLevel === "high" ? "High" : impactLevel === "medium" ? "Medium" : "Low"})
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-ink2">
                {impactLevel === "high"
                  ? "This trade moves the price. Consider swapping a smaller amount."
                  : `Within your ${slippage.toFixed(1)}% slippage tolerance.`}
              </p>
            </div>
          </div>
        ) : null}

        <div className="mt-4 flex items-center justify-between rounded-2xl border border-line bg-field px-4 py-3.5">
          <span className="text-sm font-medium text-ink">Slippage tolerance</span>
          <div className="flex gap-1.5">
            {SLIPPAGES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSlippage(s)}
                aria-pressed={slippage === s}
                className={`tnum rounded-full px-3 py-1.5 font-mono text-[12.5px] font-semibold transition-colors ${
                  slippage === s ? "bg-primary text-white" : "bg-card text-ink2"
                }`}
              >
                {s.toFixed(1)}%
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 px-1">
          <div className="flex justify-between text-[13.5px]">
            <span className="text-ink2">Swap fee (0.1%)</span>
            <span className="tnum font-mono font-medium text-ink">{fmtUsd(feeUsd)}</span>
          </div>
          <div className="flex justify-between text-[13.5px]">
            <span className="text-ink2">Rate locked for</span>
            <span className="font-medium text-ink">{Math.max(0, 30 - ageSec)} seconds</span>
          </div>
        </div>

        <button
          type="button"
          disabled={amt <= 0 || insufficient}
          onClick={() => setConfirm(true)}
          className="mt-6 flex h-[54px] w-full items-center justify-center rounded-full bg-gradient-to-b from-primary2 to-[#6D28D9] text-[15px] font-semibold text-white shadow-lg shadow-primary/25 transition-all active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
        >
          Swap Now
        </button>
      </main>

      <BottomSheet open={selector !== null} onClose={() => setSelector(null)} title="Select asset">
        <div className="flex flex-col">
          {options
            .filter((id) => (selector === "pay" ? id !== receiveId : id !== payId))
            .map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  if (selector === "pay") setPayId(id);
                  else setReceiveId(id);
                  setSelector(null);
                }}
                className="flex items-center gap-3 rounded-xl px-2 py-3 text-left transition-colors active:bg-field"
              >
                <AssetIcon id={id} size={32} />
                <div className="flex-1">
                  <p className="text-[14.5px] font-semibold text-ink">{ASSETS[id].name}</p>
                  <p className="text-[11.5px] text-ink3">{ASSETS[id].ticker}</p>
                </div>
                <p className="tnum font-mono text-[13px] text-ink2">
                  {fmtNum(balances[id], ASSETS[id].decimals)}
                </p>
              </button>
            ))}
        </div>
      </BottomSheet>

      <BottomSheet open={confirm} onClose={() => (phase === "idle" ? setConfirm(false) : undefined)} title="Confirm swap">
        {phase === "idle" ? (
          <>
            <div className="flex flex-col gap-3 rounded-2xl border border-line bg-field p-4">
              <SummaryRow label="You pay" value={`${fmtNum(amt, pay.decimals)} ${pay.ticker}`} mono />
              <SummaryRow label="You receive" value={`${fmtNum(receiveAmount, Math.min(receive.decimals + 2, 6))} ${receive.ticker}`} mono />
              <SummaryRow label="Rate" value={`1 ${pay.ticker} = ${fmtNum(rate, 6)} ${receive.ticker}`} mono />
              <SummaryRow label="Price impact" value={`${impact.toFixed(2)}%`} mono />
              <SummaryRow label="Swap fee" value={fmtUsd(feeUsd)} mono />
              <SummaryRow label="Max slippage" value={`${slippage.toFixed(1)}%`} mono />
            </div>
            <button
              type="button"
              onClick={doSwap}
              className="mt-5 flex h-[52px] w-full items-center justify-center rounded-full bg-gradient-to-b from-primary2 to-[#6D28D9] text-[15px] font-semibold text-white active:scale-[0.99]"
            >
              Confirm Swap
            </button>
          </>
        ) : phase === "processing" ? (
          <div className="flex flex-col items-center py-12">
            <motion.div
              className="h-12 w-12 rounded-full border-[3px] border-line border-t-primary3"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
            />
            <p className="mt-5 text-[15px] font-semibold text-ink">Swapping...</p>
            <p className="mt-1 text-sm text-ink2">Locking your rate</p>
          </div>
        ) : (
          <div className="flex flex-col items-center py-8 text-center">
            <motion.div
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 16 }}
              className="flex h-20 w-20 items-center justify-center rounded-full bg-up/15"
            >
              <Check className="h-10 w-10 text-up2" strokeWidth={2.5} />
            </motion.div>
            <h3 className="mt-5 text-[19px] font-bold text-ink">Swap completed</h3>
            <p className="tnum mt-1.5 font-mono text-sm text-ink2">
              {fmtNum(amt, pay.decimals)} {pay.ticker} to {fmtNum(receiveAmount, Math.min(receive.decimals + 2, 6))} {receive.ticker}
            </p>
            <button
              type="button"
              onClick={() => {
                setConfirm(false);
                setPhase("idle");
                setAmount("0.00");
                router.push("/home");
              }}
              className="mt-7 flex h-[52px] w-full items-center justify-center rounded-full bg-gradient-to-b from-primary2 to-[#6D28D9] text-[15px] font-semibold text-white active:scale-[0.99]"
            >
              Done
            </button>
          </div>
        )}
      </BottomSheet>
    </div>
  );
}

function SummaryRow({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[13px] text-ink2">{label}</span>
      <span className={`text-[13.5px] font-medium text-ink ${mono ? "tnum font-mono" : ""}`}>{value}</span>
    </div>
  );
}
