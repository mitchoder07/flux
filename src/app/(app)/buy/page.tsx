"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Banknote, Check, CreditCard, Landmark, Users } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { AssetIcon } from "@/components/AssetIcon";
import { BottomSheet } from "@/components/BottomSheet";
import { ASSETS, NGN_RATE, type AssetId } from "@/lib/data";
import { fmtNgn, fmtNum, fmtUsd, shortHash } from "@/lib/format";
import { useFlux } from "@/lib/store";

const BUY_ASSETS: AssetId[] = ["BTC", "ETH", "USDT", "USDC"];
const CHIPS = [10000, 50000, 100000];

type Method = "bank" | "card" | "p2p";

const METHODS: { id: Method; label: string; detail: string; fee: number; Icon: typeof Landmark }[] = [
  { id: "bank", label: "Bank Transfer", detail: "Free, arrives in minutes", fee: 0, Icon: Landmark },
  { id: "card", label: "Card", detail: "Visa, Mastercard, 1.5% fee", fee: 1.5, Icon: CreditCard },
  { id: "p2p", label: "P2P Trading", detail: "0% fee, verified traders", fee: 0, Icon: Users },
];

export default function BuyPage() {
  const router = useRouter();
  const applyDelta = useFlux((s) => s.applyDelta);
  const addTx = useFlux((s) => s.addTx);
  const toast = useFlux((s) => s.toast);

  const [asset, setAsset] = useState<AssetId>("USDT");
  const [ngn, setNgn] = useState("50000");
  const [method, setMethod] = useState<Method>("bank");
  const [selector, setSelector] = useState(false);
  const [pay, setPay] = useState(false);
  const [phase, setPhase] = useState<"idle" | "processing" | "done">("idle");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");

  const meta = ASSETS[asset];
  const ngnValue = parseFloat(ngn) || 0;
  const platformFeeRate = 0.005;
  const platformFee = ngnValue * platformFeeRate;
  const methodFee = (ngnValue * METHODS.find((m) => m.id === method)!.fee) / 100;
  const networkFee = 120;
  const total = ngnValue + platformFee + methodFee + networkFee;
  const usdAmount = ngnValue / NGN_RATE;
  const assetAmount = usdAmount / meta.price;

  const startPayment = () => {
    if (ngnValue < 1000) {
      toast("Minimum purchase is ₦1,000", "error");
      return;
    }
    setPay(true);
  };

  const processPayment = () => {
    setPhase("processing");
    setTimeout(() => {
      applyDelta(asset, assetAmount);
      addTx({
        id: `txnew${Date.now()}`,
        type: "buy",
        asset,
        title: `Bought ${meta.name}`,
        subtitle: method === "card" ? "Card" : method === "bank" ? "Bank Transfer" : "P2P Trading",
        signedAmount: `+${fmtNum(assetAmount, meta.decimals)} ${meta.ticker}`,
        valueUsd: usdAmount,
        status: "Completed",
        dateLabel: "TODAY, DEC 11",
        time: "Just now",
        counterparty: method === "card" ? "Visa ending 4242" : method === "bank" ? "Bank Transfer" : "P2P from Chidi O.",
        network: "Flux Buy",
        fee: fmtNgn(platformFee + methodFee + networkFee),
        hash: shortHash(),
        confirmations: { current: 1, required: 1 },
      });
      toast(`Bought ${fmtNum(assetAmount, meta.decimals)} ${meta.ticker}`);
      setPhase("done");
    }, 1600);
  };

  return (
    <div className="min-h-screen pb-28">
      <AppHeader title="Buy Crypto" back="/home" />

      <main className="px-5 pt-5">
        <button
          type="button"
          onClick={() => setSelector(true)}
          aria-label="Select asset to buy"
          className="flex h-14 w-full items-center gap-3 rounded-xl border border-line bg-field px-4"
        >
          <AssetIcon id={asset} size={32} />
          <div className="flex-1 text-left">
            <p className="text-[15px] font-semibold text-ink">{meta.ticker}</p>
            <p className="text-xs text-ink3">{meta.name}</p>
          </div>
          <span className="text-xs font-medium text-ink3">Asset to buy</span>
        </button>

        <div className="mt-5 rounded-2xl border border-line bg-card p-4">
          <p className="text-[12.5px] font-medium text-ink2">You pay</p>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-[22px] font-semibold text-ink3">₦</span>
            <input
              value={ngn}
              onChange={(e) => setNgn(e.target.value.replace(/[^0-9]/g, ""))}
              inputMode="numeric"
              aria-label="Amount in naira"
              className="tnum h-10 w-full bg-transparent font-mono text-[26px] font-bold text-ink placeholder:text-ink3 focus:outline-none"
            />
          </div>
          <p className="tnum mt-1 font-mono text-[13px] text-ink3">= {fmtNum(assetAmount, Math.min(meta.decimals, 4))} {meta.ticker}</p>
          <div className="mt-3 flex gap-2">
            {CHIPS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setNgn(String(c))}
                className={`tnum flex-1 rounded-full border py-2 font-mono text-[12.5px] font-semibold transition-colors ${
                  ngnValue === c ? "border-primary bg-primary/15 text-primary3" : "border-line bg-field text-ink2"
                }`}
              >
                {c.toLocaleString("en-US")}
              </button>
            ))}
          </div>
          <p className="mt-3 text-[12px] text-ink3">
            1 {meta.ticker} = {fmtNgn(meta.price * NGN_RATE)} ({fmtUsd(meta.price, meta.price < 10 ? 4 : 2)})
          </p>
        </div>

        <p className="mt-6 px-1 text-[12px] font-semibold uppercase tracking-wide text-ink3">Pay with</p>
        <div className="mt-2 flex flex-col gap-2">
          {METHODS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMethod(m.id)}
              aria-pressed={method === m.id}
              className={`flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition-colors ${
                method === m.id ? "border-primary/60 bg-primary/10" : "border-line bg-card"
              }`}
            >
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${method === m.id ? "bg-primary/20 text-primary3" : "bg-field text-ink2"}`}>
                <m.Icon className="h-5 w-5" />
              </span>
              <div className="flex-1">
                <p className="text-[14.5px] font-semibold text-ink">{m.label}</p>
                <p className="text-[11.5px] text-ink3">{m.detail}</p>
              </div>
              {method === m.id ? <Check className="h-4.5 w-4.5 text-primary3" strokeWidth={3} /> : null}
            </button>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-line bg-card px-4">
          <FeeRow label={`Platform fee (0.5%)`} value={fmtNgn(platformFee)} />
          {methodFee > 0 ? <FeeRow label="Card fee (1.5%)" value={fmtNgn(methodFee)} border /> : null}
          <FeeRow label="Network fee" value={fmtNgn(networkFee)} border />
          <FeeRow label="Total" value={fmtNgn(total)} border strong />
        </div>

        <button
          type="button"
          onClick={startPayment}
          className="mt-7 flex h-[54px] w-full items-center justify-center rounded-full bg-gradient-to-b from-primary2 to-[#6D28D9] text-[15px] font-semibold text-white shadow-lg shadow-primary/25 transition-all active:scale-[0.99]"
        >
          Continue to Payment
        </button>
        <p className="mt-3 flex items-center justify-center gap-1.5 text-[12px] text-ink3">
          <Banknote className="h-3.5 w-3.5" /> Naira deposits are insured up to ₦5,000,000
        </p>
      </main>

      <BottomSheet open={selector} onClose={() => setSelector(false)} title="Select asset">
        <div className="flex flex-col">
          {BUY_ASSETS.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setAsset(id);
                setSelector(false);
              }}
              className="flex items-center gap-3 rounded-xl px-2 py-3 text-left transition-colors active:bg-field"
            >
              <AssetIcon id={id} size={32} />
              <div className="flex-1">
                <p className="text-[14.5px] font-semibold text-ink">{ASSETS[id].name}</p>
                <p className="text-[11.5px] text-ink3">{ASSETS[id].ticker}</p>
              </div>
              {asset === id ? <Check className="h-4 w-4 text-primary3" strokeWidth={3} /> : null}
            </button>
          ))}
        </div>
      </BottomSheet>

      <BottomSheet open={pay} onClose={() => (phase === "idle" ? setPay(false) : undefined)} title={phase === "idle" ? (method === "card" ? "Card payment" : "Confirm payment") : "Buy order"}>
        {phase === "idle" ? (
          method === "card" ? (
            <>
              <div className="relative overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-[#2E1A4E] to-[#1C1246] p-5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-[#CBB9F2]">Flux Card Pay</span>
                  <CreditCard className="h-5 w-5 text-[#CBB9F2]" />
                </div>
                <p className="tnum mt-6 font-mono text-[17px] tracking-wider text-white">
                  {cardNumber ? cardNumber.padEnd(16, "•").replace(/(.{4})/g, "$1 ").trim() : "•••• •••• •••• ••••"}
                </p>
                <div className="mt-4 flex justify-between text-[12px] text-[#CBB9F2]">
                  <span>ADA OBI</span>
                  <span className="font-mono">{cardExpiry || "MM/YY"}</span>
                </div>
              </div>

              <label className="mt-5 block text-[13px] font-medium text-ink2">Card number</label>
              <input
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, "").slice(0, 16))}
                inputMode="numeric"
                placeholder="4242 4242 4242 4242"
                className="tnum mt-2 h-12 w-full rounded-xl border border-line bg-field px-4 font-mono text-[15px] text-ink placeholder:text-ink3 focus:border-primary/60 focus:outline-none"
              />
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[13px] font-medium text-ink2">Expiry</label>
                  <input
                    value={cardExpiry}
                    onChange={(e) => {
                      const v = e.target.value.replace(/\D/g, "").slice(0, 4);
                      setCardExpiry(v.length > 2 ? `${v.slice(0, 2)}/${v.slice(2)}` : v);
                    }}
                    inputMode="numeric"
                    placeholder="11/28"
                    className="tnum mt-2 h-12 w-full rounded-xl border border-line bg-field px-4 font-mono text-[15px] text-ink placeholder:text-ink3 focus:border-primary/60 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-ink2">CVV</label>
                  <input
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
                    inputMode="numeric"
                    placeholder="•••"
                    className="tnum mt-2 h-12 w-full rounded-xl border border-line bg-field px-4 font-mono text-[15px] text-ink placeholder:text-ink3 focus:border-primary/60 focus:outline-none"
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (cardNumber.length < 16 || cardExpiry.length < 5 || cardCvv.length < 3) {
                    toast("Enter complete card details", "error");
                    return;
                  }
                  processPayment();
                }}
                className="mt-5 flex h-[52px] w-full items-center justify-center rounded-full bg-gradient-to-b from-primary2 to-[#6D28D9] text-[15px] font-semibold text-white active:scale-[0.99]"
              >
                Pay {fmtNgn(total)}
              </button>
            </>
          ) : (
            <>
              <div className="flex flex-col gap-3 rounded-2xl border border-line bg-field p-4">
                <SummaryLine label="You buy" value={`${fmtNum(assetAmount, Math.min(meta.decimals, 4))} ${meta.ticker}`} mono />
                <SummaryLine label="You pay" value={fmtNgn(total)} mono />
                <SummaryLine label="Method" value={method === "bank" ? "Bank Transfer" : "P2P Trading"} />
              </div>
              <p className="mt-3 text-center text-xs text-ink3">
                {method === "bank"
                  ? "You will be redirected to your bank to approve this transfer."
                  : "Matched with a verified trader. Funds release after confirmation."}
              </p>
              <button
                type="button"
                onClick={processPayment}
                className="mt-4 flex h-[52px] w-full items-center justify-center rounded-full bg-gradient-to-b from-primary2 to-[#6D28D9] text-[15px] font-semibold text-white active:scale-[0.99]"
              >
                Pay {fmtNgn(total)}
              </button>
            </>
          )
        ) : phase === "processing" ? (
          <div className="flex flex-col items-center py-12">
            <motion.div
              className="h-12 w-12 rounded-full border-[3px] border-line border-t-primary3"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
            />
            <p className="mt-5 text-[15px] font-semibold text-ink">Processing payment</p>
            <p className="mt-1 text-sm text-ink2">Do not close the app</p>
          </div>
        ) : (
          <div className="flex flex-col items-center py-6 text-center">
            <motion.div
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 16 }}
              className="flex h-20 w-20 items-center justify-center rounded-full bg-up/15"
            >
              <Check className="h-10 w-10 text-up2" strokeWidth={2.5} />
            </motion.div>
            <h3 className="mt-5 text-[19px] font-bold text-ink">Purchase complete</h3>
            <p className="tnum mt-1.5 font-mono text-sm text-ink2">
              {fmtNum(assetAmount, Math.min(meta.decimals, 4))} {meta.ticker} added to your wallet
            </p>
            <button
              type="button"
              onClick={() => {
                setPay(false);
                setPhase("idle");
                router.push("/home");
              }}
              className="mt-6 flex h-[52px] w-full items-center justify-center rounded-full bg-gradient-to-b from-primary2 to-[#6D28D9] text-[15px] font-semibold text-white active:scale-[0.99]"
            >
              Done
            </button>
          </div>
        )}
      </BottomSheet>
    </div>
  );
}

function FeeRow({ label, value, border, strong }: { label: string; value: string; border?: boolean; strong?: boolean }) {
  return (
    <div className={`flex items-center justify-between py-3.5 ${border ? "border-t border-hair" : ""}`}>
      <span className={`text-[13.5px] ${strong ? "font-semibold text-ink" : "text-ink2"}`}>{label}</span>
      <span className={`tnum font-mono text-[13.5px] ${strong ? "font-bold text-ink" : "font-medium text-ink"}`}>{value}</span>
    </div>
  );
}

function SummaryLine({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[13px] text-ink2">{label}</span>
      <span className={`text-[13.5px] font-medium text-ink ${mono ? "tnum font-mono" : ""}`}>{value}</span>
    </div>
  );
}
