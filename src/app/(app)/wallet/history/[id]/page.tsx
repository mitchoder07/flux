"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Copy, ExternalLink } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { AssetIcon } from "@/components/AssetIcon";
import { truncateMiddle } from "@/lib/format";
import { useFlux } from "@/lib/store";

const STATUS_STYLES = {
  Completed: "bg-up/15 text-up2",
  Pending: "bg-warn/15 text-warn2",
  Failed: "bg-down/15 text-down2",
};

const MAIN_ADDRESS = "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEeb";

export default function TransactionDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const transactions = useFlux((s) => s.transactions);
  const toast = useFlux((s) => s.toast);

  const tx = transactions.find((t) => t.id === params.id);

  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Clipboard blocked, still show feedback
    }
    toast("Address copied");
  };

  if (!tx) {
    return (
      <div className="min-h-screen pb-28">
        <AppHeader title="Transaction" back="/wallet/history" />
        <main className="flex flex-col items-center px-5 pt-24 text-center">
          <p className="text-[16px] font-semibold text-ink">Transaction not found</p>
          <p className="mt-1.5 text-sm text-ink2">This transaction may have been removed.</p>
          <button
            type="button"
            onClick={() => router.push("/wallet/history")}
            className="mt-6 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white"
          >
            Back to history
          </button>
        </main>
      </div>
    );
  }

  const isOut = tx.signedAmount.startsWith("-");

  return (
    <div className="min-h-screen pb-28">
      <AppHeader title="Transaction" back="/wallet/history" />

      <main className="px-5 pt-6">
        <div className="flex flex-col items-center text-center">
          <span className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold ${STATUS_STYLES[tx.status]}`}>
            {tx.status}
          </span>
          <div className="mt-5">
            <AssetIcon id={tx.asset} size={48} />
          </div>
          <p className="tnum mt-4 font-mono text-[28px] font-semibold text-ink">{tx.signedAmount}</p>
          <p className="tnum mt-1 font-mono text-[13px] text-ink3">
            = {tx.valueUsd > 0 ? `$${tx.valueUsd.toLocaleString("en-US", { maximumFractionDigits: 2 })}` : "$0.00"} at time of {tx.type === "receive" ? "receive" : "send"}
          </p>
        </div>

        <section aria-label="Transaction details" className="mt-8 rounded-2xl border border-line bg-card px-4">
          <DetailRow label="Date" value={`${tx.dateLabel.replace(", ", ", ")} ${tx.time}`} />

          <div className="border-t border-hair py-3.5">
            <p className="text-[12.5px] text-ink2">From</p>
            <div className="mt-1 flex items-center justify-between gap-3">
              <div>
                <p className="text-[14px] font-medium text-ink">{isOut ? "Flux Wallet" : tx.counterparty.slice(0, 10) + "..."}</p>
                <p className="tnum font-mono text-[12px] text-ink3">{truncateMiddle(isOut ? MAIN_ADDRESS : tx.counterparty)}</p>
              </div>
              <button
                type="button"
                aria-label="Copy from address"
                onClick={() => copy(isOut ? MAIN_ADDRESS : tx.counterparty)}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-field text-ink2 active:bg-line"
              >
                <Copy className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="border-t border-hair py-3.5">
            <p className="text-[12.5px] text-ink2">To</p>
            <div className="mt-1 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[14px] font-medium text-ink">{isOut ? tx.counterparty.slice(0, 10) + "..." : "Flux Wallet"}</p>
                <p className="tnum font-mono text-[12px] text-ink3">
                  {truncateMiddle(isOut ? tx.counterparty : MAIN_ADDRESS)}
                </p>
              </div>
              <button
                type="button"
                aria-label="Copy to address"
                onClick={() => copy(isOut ? tx.counterparty : MAIN_ADDRESS)}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-field text-ink2 active:bg-line"
              >
                <Copy className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <DetailRow label="Network" value={tx.network} border />
          <DetailRow label="Network fee" value={tx.fee} border />
          <DetailRow
            label="Confirmations"
            value={`${tx.confirmations.current} of ${tx.confirmations.required} required`}
            border
          />

          <div className="border-t border-hair py-3.5">
            <p className="text-[12.5px] text-ink2">Tx hash</p>
            <div className="mt-1 flex items-center justify-between gap-3">
              <p className="tnum font-mono text-[12px] text-ink">{truncateMiddle(tx.hash, 10, 8)}</p>
              <button
                type="button"
                aria-label="Copy transaction hash"
                onClick={() => copy(tx.hash)}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-field text-ink2 active:bg-line"
              >
                <Copy className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </section>

        {tx.confirmations.current >= tx.confirmations.required && tx.status === "Completed" ? (
          <Link
            href={`https://etherscan.io/tx/${tx.hash}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex h-[52px] w-full items-center justify-center gap-2 rounded-full border border-primary/50 bg-primary/10 text-[14px] font-semibold text-primary3 active:bg-primary/20"
          >
            View on Etherscan <ExternalLink className="h-4 w-4" />
          </Link>
        ) : (
          <div className="mt-5 flex h-[52px] w-full items-center justify-center gap-2 rounded-full border border-line bg-field text-[14px] font-medium text-ink2">
            {tx.status === "Pending"
              ? "Waiting for network confirmations"
              : "This transaction did not confirm, no fee was charged"}
          </div>
        )}
      </main>
    </div>
  );
}

function DetailRow({ label, value, border }: { label: string; value: string; border?: boolean }) {
  return (
    <div className={`flex items-center justify-between gap-3 py-3.5 ${border ? "border-t border-hair" : ""}`}>
      <span className="shrink-0 text-[12.5px] text-ink2">{label}</span>
      <span className="tnum text-right font-mono text-[13px] font-medium text-ink">{value}</span>
    </div>
  );
}
