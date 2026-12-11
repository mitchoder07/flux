"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Check, ClipboardPaste, Plus, QrCode, ScanLine } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { AssetIcon } from "@/components/AssetIcon";
import { BottomSheet } from "@/components/BottomSheet";
import { ASSETS, ASSET_ORDER, NETWORKS, type AssetId } from "@/lib/data";
import { fmtNgn, fmtNum, fmtUsd, truncateMiddle, shortHash } from "@/lib/format";
import { useFlux } from "@/lib/store";

const DEMO_ADDRESS = "0x8Fa310f4B0a3D5c2F9A5f7B49a17e1e329c33c91D";

export default function SendPage() {
  const router = useRouter();
  const balances = useFlux((s) => s.balances);
  const applyDelta = useFlux((s) => s.applyDelta);
  const addTx = useFlux((s) => s.addTx);
  const addressBook = useFlux((s) => s.addressBook);
  const addAddress = useFlux((s) => s.addAddress);
  const toast = useFlux((s) => s.toast);

  const [asset, setAsset] = useState<AssetId>("USDT");
  const [networkId, setNetworkId] = useState("eth");
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [picker, setPicker] = useState<null | "asset" | "network">(null);
  const [scanOpen, setScanOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newAddress, setNewAddress] = useState("");
  const [review, setReview] = useState(false);
  const [phase, setPhase] = useState<"idle" | "processing" | "done">("idle");
  const [hash, setHash] = useState("");

  const assetMeta = ASSETS[asset];
  const network = NETWORKS.find((n) => n.id === networkId) ?? NETWORKS[0];
  const amt = parseFloat(amount) || 0;
  const usd = amt * assetMeta.price;
  const insufficient = amt > balances[asset];
  const invalidRecipient = recipient.length > 0 && recipient.length < 20;
  const canReview = amt > 0 && recipient.length >= 20 && !insufficient;

  const paste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text.trim().length >= 20) {
        setRecipient(text.trim());
        return;
      }
      throw new Error("empty");
    } catch {
      setRecipient(DEMO_ADDRESS);
      toast("Pasted a demo address");
    }
  };

  const reviewTx = () => {
    if (!canReview) {
      if (insufficient) toast(`Not enough ${assetMeta.ticker} balance`, "error");
      return;
    }
    setReview(true);
  };

  const send = () => {
    setPhase("processing");
    setTimeout(() => {
      const txHash = shortHash();
      setHash(txHash);
      applyDelta(asset, -amt);
      addTx({
        id: `txnew${Date.now()}`,
        type: "send",
        asset,
        title: `Sent ${assetMeta.name}`,
        subtitle: `To ${truncateMiddle(recipient)}`,
        signedAmount: `-${fmtNum(amt, assetMeta.decimals)} ${assetMeta.ticker}`,
        valueUsd: usd,
        status: "Completed",
        dateLabel: "TODAY, DEC 11",
        time: "Just now",
        counterparty: recipient,
        network: network.name,
        fee: fmtUsd(network.feeUsd),
        hash: txHash,
        confirmations: { current: 12, required: 12 },
      });
      toast(`Sent ${fmtNum(amt, assetMeta.decimals)} ${assetMeta.ticker}`);
      setPhase("done");
    }, 1500);
  };

  return (
    <div className="min-h-screen pb-28">
      <AppHeader title="Send" back="/wallet" />

      <main className="px-5 pt-5">
        <button
          type="button"
          onClick={() => setPicker("asset")}
          aria-label="Select asset"
          className="flex h-14 w-full items-center gap-3 rounded-xl border border-line bg-field px-4"
        >
          <AssetIcon id={asset} size={32} />
          <div className="flex-1 text-left">
            <p className="text-[15px] font-semibold text-ink">{assetMeta.ticker}</p>
            <p className="text-xs text-ink3">{assetMeta.name}</p>
          </div>
          <span className="tnum font-mono text-[12px] text-ink3">
            {fmtNum(balances[asset], assetMeta.decimals)} {assetMeta.ticker}
          </span>
        </button>

        <label className="mt-5 block text-[13px] font-medium text-ink2">Send to</label>
        <div className="mt-2 flex gap-2">
          <input
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder="Address (0x... or Solana)"
            aria-label="Recipient address"
            className={`h-12 min-w-0 flex-1 rounded-xl border bg-field px-4 font-mono text-[13.5px] text-ink placeholder:font-sans placeholder:text-ink3 focus:outline-none ${
              invalidRecipient ? "border-down/60" : "border-line focus:border-primary/60"
            }`}
          />
          <button
            type="button"
            onClick={paste}
            aria-label="Paste address"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line bg-card text-primary3 active:bg-field"
          >
            <ClipboardPaste className="h-4.5 w-4.5" />
          </button>
          <button
            type="button"
            onClick={() => setScanOpen(true)}
            aria-label="Scan QR code"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line bg-card text-primary3 active:bg-field"
          >
            <QrCode className="h-4.5 w-4.5" />
          </button>
        </div>
        {invalidRecipient ? <p className="mt-1.5 text-xs font-medium text-down2">Enter a valid wallet address</p> : null}

        <div className="mt-4">
          <p className="mb-2 text-[12px] font-medium text-ink3">Saved recipients</p>
          <div className="flex flex-wrap gap-2">
            {addressBook.map((entry) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => setRecipient(entry.address)}
                className="flex items-center gap-2 rounded-full border border-line bg-field py-1.5 pl-1.5 pr-3.5 active:bg-card"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-[10.5px] font-bold text-white">
                  {entry.label.slice(0, 2).toUpperCase()}
                </span>
                <span className="text-[13px] font-medium text-ink">{entry.label}</span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => setAddOpen(true)}
              className="flex items-center gap-1.5 rounded-full border border-dashed border-primary/50 bg-primary/10 px-3.5 py-2 text-[13px] font-medium text-primary3 active:bg-primary/20"
            >
              <Plus className="h-3.5 w-3.5" /> Add
            </button>
          </div>
        </div>

        <label className="mt-6 block text-[13px] font-medium text-ink2">Amount</label>
        <div className="mt-2 flex items-center gap-2 rounded-xl border border-line bg-field px-4">
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ""))}
            inputMode="decimal"
            placeholder="0.00"
            aria-label="Amount to send"
            className={`tnum h-12 w-full bg-transparent font-mono text-[16px] text-ink placeholder:text-ink3 focus:outline-none ${
              insufficient ? "text-down2" : ""
            }`}
          />
          <button
            type="button"
            onClick={() => setAmount(String(balances[asset]))}
            className="rounded-full bg-primary/15 px-3 py-1 text-[12px] font-semibold text-primary3"
          >
            Max
          </button>
          <span className="text-[12.5px] font-semibold text-ink2">{assetMeta.ticker}</span>
        </div>
        {insufficient ? (
          <p className="mt-1.5 text-xs font-medium text-down2">
            Insufficient balance. You have {fmtNum(balances[asset], assetMeta.decimals)} {assetMeta.ticker}
          </p>
        ) : (
          amt > 0 && (
            <p className="tnum mt-1.5 font-mono text-xs text-ink3">
              = {fmtUsd(usd)} ({fmtNgn(usd * 1532, 0)})
            </p>
          )
        )}

        <button
          type="button"
          onClick={() => setPicker("network")}
          className="mt-5 flex w-full items-center justify-between rounded-xl border border-line bg-field px-4 py-3.5"
        >
          <div>
            <p className="text-[14px] font-medium text-ink">{network.name}</p>
            <p className="text-[11.5px] text-ink3">{network.eta}</p>
          </div>
          <div className="text-right">
            <p className="tnum font-mono text-[13px] text-ink">Fee ~{fmtUsd(network.feeUsd)}</p>
            <p className="text-[11.5px] text-ink3">Network fee</p>
          </div>
        </button>

        <button
          type="button"
          disabled={!canReview}
          onClick={reviewTx}
          className="mt-7 flex h-[54px] w-full items-center justify-center rounded-full bg-gradient-to-b from-primary2 to-[#6D28D9] text-[15px] font-semibold text-white shadow-lg shadow-primary/25 transition-all active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
        >
          Review Transaction
        </button>
      </main>

      <BottomSheet open={picker !== null} onClose={() => setPicker(null)} title={picker === "asset" ? "Select asset" : "Select network"}>
        {picker === "asset" ? (
          <div className="flex flex-col">
            {ASSET_ORDER.filter((id) => id !== "NGN").map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setAsset(id);
                  setPicker(null);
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
        ) : (
          <div className="flex flex-col">
            {NETWORKS.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => {
                  setNetworkId(n.id);
                  setPicker(null);
                }}
                className="flex items-center justify-between rounded-xl px-3 py-3.5 text-left transition-colors active:bg-field"
              >
                <div>
                  <p className="text-[14.5px] font-medium text-ink">{n.name}</p>
                  <p className="text-[11.5px] text-ink3">{n.eta}</p>
                </div>
                <p className="tnum font-mono text-[13px] text-ink2">~{fmtUsd(n.feeUsd)}</p>
              </button>
            ))}
          </div>
        )}
      </BottomSheet>

      <BottomSheet open={scanOpen} onClose={() => setScanOpen(false)} title="Scan QR code">
        <div className="relative flex h-52 items-center justify-center overflow-hidden rounded-2xl border border-line bg-field">
          <QrCode className="h-16 w-16 text-ink3/40" />
          <span className="scanline absolute left-4 right-4 h-0.5 rounded-full bg-primary3 shadow-[0_0_16px_4px_rgba(124,58,237,0.5)]" />
          <span className="absolute left-3 top-3 h-6 w-6 rounded-tl-lg border-l-2 border-t-2 border-primary3" />
          <span className="absolute right-3 top-3 h-6 w-6 rounded-tr-lg border-r-2 border-t-2 border-primary3" />
          <span className="absolute bottom-3 left-3 h-6 w-6 rounded-bl-lg border-b-2 border-l-2 border-primary3" />
          <span className="absolute bottom-3 right-3 h-6 w-6 rounded-br-lg border-b-2 border-r-2 border-primary3" />
        </div>
        <p className="mt-3 text-center text-xs text-ink3">Point your camera at a Flux or EVM address QR code</p>
        <button
          type="button"
          onClick={() => {
            setRecipient(DEMO_ADDRESS);
            setScanOpen(false);
            toast("Address scanned");
          }}
          className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full border border-primary/50 bg-primary/10 text-sm font-semibold text-primary3 active:bg-primary/20"
        >
          <ScanLine className="h-4 w-4" /> Simulate scan
        </button>
      </BottomSheet>

      <BottomSheet open={addOpen} onClose={() => setAddOpen(false)} title="Add recipient">
        <label className="block text-[13px] font-medium text-ink2">Name</label>
        <input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="e.g. Sister Ify"
          className="mt-2 h-12 w-full rounded-xl border border-line bg-field px-4 text-[15px] text-ink placeholder:text-ink3 focus:border-primary/60 focus:outline-none"
        />
        <label className="mt-4 block text-[13px] font-medium text-ink2">Address</label>
        <input
          value={newAddress}
          onChange={(e) => setNewAddress(e.target.value)}
          placeholder="0x..."
          className="mt-2 h-12 w-full rounded-xl border border-line bg-field px-4 font-mono text-[13.5px] text-ink placeholder:font-sans placeholder:text-ink3 focus:border-primary/60 focus:outline-none"
        />
        <button
          type="button"
          onClick={() => {
            if (!newName.trim() || newAddress.trim().length < 20) {
              toast("Enter a name and valid address", "error");
              return;
            }
            addAddress({ id: "", label: newName.trim(), name: newName.trim(), address: newAddress.trim() });
            toast(`${newName.trim()} saved to your address book`);
            setNewName("");
            setNewAddress("");
            setAddOpen(false);
          }}
          className="mt-5 flex h-[52px] w-full items-center justify-center rounded-full bg-gradient-to-b from-primary2 to-[#6D28D9] text-[15px] font-semibold text-white active:scale-[0.99]"
        >
          Save recipient
        </button>
      </BottomSheet>

      <BottomSheet open={review} onClose={() => (phase === "idle" ? setReview(false) : undefined)} title="Confirm transaction">
        {phase === "idle" ? (
          <>
            <div className="flex flex-col gap-3 rounded-2xl border border-line bg-field p-4">
              <Row label="To" value={truncateMiddle(recipient)} mono />
              <Row label="Amount" value={`${fmtNum(amt, assetMeta.decimals)} ${assetMeta.ticker}`} mono />
              <Row label="Network" value={network.name} />
              <Row label="Fee" value={fmtUsd(network.feeUsd)} mono />
              <Row label="Total" value={fmtUsd(usd + network.feeUsd)} mono />
            </div>
            <p className="mt-3 text-center text-xs text-ink3">Confirm with your 6-digit PIN or Face ID</p>
            <button
              type="button"
              onClick={send}
              className="mt-4 flex h-[52px] w-full items-center justify-center rounded-full bg-gradient-to-b from-primary2 to-[#6D28D9] text-[15px] font-semibold text-white active:scale-[0.99]"
            >
              Confirm and Send
            </button>
          </>
        ) : phase === "processing" ? (
          <div className="flex flex-col items-center py-12">
            <motion.div
              className="h-12 w-12 rounded-full border-[3px] border-line border-t-primary3"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
            />
            <p className="mt-5 text-[15px] font-semibold text-ink">Sending...</p>
            <p className="mt-1 text-sm text-ink2">{network.eta.toLowerCase()}</p>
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
            <h3 className="mt-5 text-[19px] font-bold text-ink">Sent successfully</h3>
            <p className="tnum mt-1.5 font-mono text-sm text-ink2">
              {fmtNum(amt, assetMeta.decimals)} {assetMeta.ticker} to {truncateMiddle(recipient)}
            </p>
            <p className="tnum mt-3 rounded-full bg-field px-4 py-2 font-mono text-[12px] text-ink3">
              {truncateMiddle(hash, 10, 8)}
            </p>
            <button
              type="button"
              onClick={() => router.push("/home")}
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

function Row({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="shrink-0 text-[13px] text-ink2">{label}</span>
      <span className={`truncate text-[13.5px] font-medium text-ink ${mono ? "tnum font-mono" : ""}`}>{value}</span>
    </div>
  );
}
