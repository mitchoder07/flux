"use client";

import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { ChevronDown, Copy, Share2, TriangleAlert } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { AssetIcon } from "@/components/AssetIcon";
import { BottomSheet } from "@/components/BottomSheet";
import { ASSETS, ASSET_ORDER, NETWORKS, type AssetId } from "@/lib/data";
import { truncateMiddle } from "@/lib/format";
import { useFlux } from "@/lib/store";

export default function ReceivePage() {
  const [asset, setAsset] = useState<AssetId>("USDT");
  const [networkId, setNetworkId] = useState("eth");
  const [picker, setPicker] = useState<null | "asset" | "network">(null);
  const toast = useFlux((s) => s.toast);

  const network = NETWORKS.find((n) => n.id === networkId) ?? NETWORKS[0];
  const address = network.address;
  const assetMeta = ASSETS[asset];

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(address);
    } catch {
      // Clipboard unavailable, still confirm in the UI
    }
    toast("Address copied");
  };

  const shareAddress = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: `Flux ${assetMeta.ticker} address`, text: address });
        return;
      } catch {
        // User dismissed the share sheet, fall back to copy
      }
    }
    try {
      await navigator.clipboard.writeText(address);
      toast("Address copied");
    } catch {
      toast("Address copied");
    }
  };

  return (
    <div className="min-h-screen pb-28">
      <AppHeader title="Receive" back="/wallet" />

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
          <ChevronDown className="h-4 w-4 text-ink2" />
        </button>

        <button
          type="button"
          onClick={() => setPicker("network")}
          aria-label="Select network"
          className="mt-3 flex h-14 w-full items-center gap-3 rounded-xl border border-line bg-field px-4"
        >
          <span className="flex h-2.5 w-2.5 rounded-full bg-up" />
          <span className="flex-1 text-left text-[15px] font-medium text-ink">{network.name}</span>
          <ChevronDown className="h-4 w-4 text-ink2" />
        </button>

        <p className="mt-3 px-1 text-[12px] leading-relaxed text-ink3">
          Your address is different on every network. Always confirm the network matches the sender before sharing.
        </p>

        <div className="mt-5 flex flex-col items-center">
          <div className="relative rounded-2xl bg-white p-4 shadow-lg shadow-black/30">
            <QRCodeSVG
              value={address}
              size={180}
              bgColor="#FFFFFF"
              fgColor="#0B111F"
              level="M"
              marginSize={0}
            />
            <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl border-4 border-white bg-primary">
              <svg width="18" height="18" viewBox="0 0 32 32" fill="none" aria-hidden>
                <g fill="#FFFFFF" transform="translate(-9.5 -8) scale(1.5)">
                  <rect x="9.4" y="7" width="4.4" height="18" rx="2.2" />
                  <rect x="9.4" y="7" width="11.6" height="4.4" rx="2.2" />
                  <rect x="9.4" y="15.8" width="8.6" height="4.4" rx="2.2" />
                  <path d="M17.6 13.5 24.6 18 17.6 22.5Z" />
                </g>
              </svg>
            </span>
          </div>

          <button
            type="button"
            onClick={copyAddress}
            className="tnum mt-4 rounded-full border border-line bg-field px-5 py-2 font-mono text-[14px] font-medium text-ink transition-colors active:bg-line"
          >
            {truncateMiddle(address)}
          </button>
          <p className="mt-2 text-[11.5px] text-ink3">Tap the address to copy</p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={copyAddress}
            className="flex h-[52px] items-center justify-center gap-2 rounded-full bg-gradient-to-b from-primary2 to-[#6D28D9] text-[14px] font-semibold text-white active:scale-[0.99]"
          >
            <Copy className="h-4 w-4" /> Copy Address
          </button>
          <button
            type="button"
            onClick={shareAddress}
            className="flex h-[52px] items-center justify-center gap-2 rounded-full border border-[#2A3350] bg-card text-[14px] font-semibold text-ink active:scale-[0.99]"
          >
            <Share2 className="h-4 w-4" /> Share Address
          </button>
        </div>

        <div className="mt-5 flex gap-3 rounded-2xl border border-down/30 bg-down/10 p-4">
          <TriangleAlert className="mt-0.5 h-4.5 w-4.5 shrink-0 text-down2" />
          <div>
            <p className="text-[12.5px] font-medium text-[#F3B6B6]">
              Send only {assetMeta.ticker} ({network.name.split(" ")[0]}) to this address.
            </p>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink2">
              Minimum deposit 1 {assetMeta.ticker}. Any other asset or network may be lost permanently.
            </p>
          </div>
        </div>
      </main>

      <BottomSheet open={picker !== null} onClose={() => setPicker(null)} title={picker === "asset" ? "Select asset" : "Select network"}>
        {picker === "asset" ? (
          <div className="flex flex-col">
            {ASSET_ORDER.map((id) => (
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
                className="flex items-center gap-3 rounded-xl px-3 py-3.5 text-left transition-colors active:bg-field"
              >
                <span className="flex h-2.5 w-2.5 rounded-full bg-up" />
                <div className="flex-1">
                  <p className="text-[14.5px] font-medium text-ink">{n.name}</p>
                  <p className="tnum font-mono text-[11px] text-ink3">{truncateMiddle(n.address, 10, 8)}</p>
                </div>
                <p className="text-[11px] text-ink3">{n.eta}</p>
              </button>
            ))}
          </div>
        )}
      </BottomSheet>
    </div>
  );
}
