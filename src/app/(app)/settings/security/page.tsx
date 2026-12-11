"use client";

import { useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { KeyRound, ScanFace, ShieldCheck, Smartphone, Lock, ChevronRight } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { BottomSheet } from "@/components/BottomSheet";
import { useFlux } from "@/lib/store";

const BACKUP_CODES = ["4F8A-2K1D", "9QW3-7ZX2", "PL05-MN8E", "TTR9-1BVC", "XZ4L-8QAS", "WKJ2-5FDN", "H7QP-3LMZ", "D2BV-9RTX"];

export default function SecurityPage() {
  const twoFA = useFlux((s) => s.twoFA);
  const setTwoFA = useFlux((s) => s.setTwoFA);
  const biometric = useFlux((s) => s.biometric);
  const setBiometric = useFlux((s) => s.setBiometric);
  const devices = useFlux((s) => s.devices);
  const revokeDevice = useFlux((s) => s.revokeDevice);
  const revokeAll = useFlux((s) => s.revokeAll);
  const toast = useFlux((s) => s.toast);

  const [twoFAModal, setTwoFAModal] = useState(false);
  const [pinModal, setPinModal] = useState(false);
  const [pin, setPin] = useState("");
  const [passwordSheet, setPasswordSheet] = useState(false);
  const [revokeAllOpen, setRevokeAllOpen] = useState(false);
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [pinError, setPinError] = useState("");

  const pinRefs = useRef<(HTMLInputElement | null)[]>([]);

  const points = 80;

  const setPinDigit = (value: string, idx: number) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    const nextPin = pin.split("");
    nextPin[idx] = digit;
    const joined = nextPin.join("").replace(/ undefined/g, "");
    setPin(joined.slice(0, 6));
    setPinError("");
    if (digit && idx < 5) pinRefs.current[idx + 1]?.focus();
    if (digit && idx === 5) {
      setTimeout(() => {
        if (joined.length === 6 && !joined.includes(" ")) {
          toast("Transaction PIN updated");
          setPin("");
          setPinModal(false);
        }
      }, 150);
    }
  };

  return (
    <div className="min-h-screen pb-28">
      <AppHeader title="Security" back="/settings" />

      <main className="px-5 pt-4">
        <section aria-label="Security level" className="rounded-2xl border border-line bg-card p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-up2" />
              <p className="text-[15px] font-semibold text-ink">Security level</p>
            </div>
            <span className="text-[13px] font-semibold text-up2">High</span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-field">
            <div className="h-full rounded-full bg-gradient-to-r from-primary to-up2" style={{ width: `${points}%` }} />
          </div>
          <p className="mt-2 text-xs text-ink3">{points} of 100 points</p>
        </section>

        <p className="mb-2 mt-6 px-1 text-[11.5px] font-semibold uppercase tracking-wide text-ink3">
          Login and transactions
        </p>
        <section className="divide-y divide-hair overflow-hidden rounded-2xl border border-line bg-card">
          <ToggleRow
            title="Two-Factor Authentication"
            subtitle="Google Authenticator"
            checked={twoFA}
            onToggle={() => {
              if (twoFA) {
                setTwoFA(false);
                toast("2FA disabled", "info");
              } else {
                setTwoFAModal(true);
              }
            }}
          />
          <ToggleRow
            title="Biometric Login"
            subtitle="Face ID"
            checked={biometric}
            onToggle={(v) => {
              setBiometric(v);
              toast(v ? "Face ID enabled" : "Face ID disabled");
            }}
          />
          <button
            type="button"
            onClick={() => setPinModal(true)}
            className="flex w-full items-center gap-3 px-4 py-3.5 text-left active:bg-field"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-primary/15">
              <Lock className="h-4.5 w-4.5 text-primary3" />
            </span>
            <div className="flex-1">
              <p className="text-[14.5px] font-medium text-ink">Transaction PIN</p>
              <p className="text-[11.5px] text-ink3">Enabled for sends and swaps</p>
            </div>
            <ChevronRight className="h-4 w-4 text-ink3/60" />
          </button>
          <button
            type="button"
            onClick={() => setPasswordSheet(true)}
            className="flex w-full items-center gap-3 px-4 py-3.5 text-left active:bg-field"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-warn/15">
              <KeyRound className="h-4.5 w-4.5 text-warn2" />
            </span>
            <div className="flex-1">
              <p className="text-[14.5px] font-medium text-ink">Change Password</p>
              <p className="text-[11.5px] text-ink3">Last changed Nov 2, 2026</p>
            </div>
            <ChevronRight className="h-4 w-4 text-ink3/60" />
          </button>
        </section>

        <p className="mb-2 mt-6 px-1 text-[11.5px] font-semibold uppercase tracking-wide text-ink3">
          Trusted devices
        </p>
        <section className="divide-y divide-hair overflow-hidden rounded-2xl border border-line bg-card">
          {devices.map((d) => (
            <div key={d.id} className="flex items-center gap-3 px-4 py-3.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-field text-ink2">
                <Smartphone className="h-4.5 w-4.5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate text-[14.5px] font-medium text-ink">{d.name}</p>
                  {d.current ? (
                    <span className="rounded-full bg-up/15 px-2 py-0.5 text-[10px] font-semibold text-up2">Active now</span>
                  ) : null}
                </div>
                <p className="truncate text-[11.5px] text-ink3">{d.detail}</p>
              </div>
              {!d.current ? (
                <button
                  type="button"
                  onClick={() => {
                    revokeDevice(d.id);
                    toast(`${d.name} revoked`);
                  }}
                  className="rounded-full border border-line px-3.5 py-1.5 text-[12px] font-semibold text-ink2 active:bg-field"
                >
                  Revoke
                </button>
              ) : null}
            </div>
          ))}
        </section>

        <button
          type="button"
          onClick={() => setRevokeAllOpen(true)}
          className="mt-5 flex h-[52px] w-full items-center justify-center rounded-full border border-down/40 bg-down/10 text-[14.5px] font-semibold text-down2 active:bg-down/20"
        >
          Revoke All Sessions
        </button>
      </main>

      <BottomSheet open={twoFAModal} onClose={() => setTwoFAModal(false)} title="Enable 2FA">
        <p className="text-[13px] leading-relaxed text-ink2">
          Scan this code with Google Authenticator or any TOTP app, then save your backup codes somewhere safe.
        </p>
        <div className="mt-4 flex justify-center">
          <div className="rounded-2xl bg-white p-4">
            <QRCodeSVG value="otpauth://totp/Flux:ada.obi%40example.com?secret=JBSWY3DPEHPK3PXP&issuer=Flux" size={150} level="M" marginSize={0} />
          </div>
        </div>
        <p className="mt-3 text-center font-mono text-[13px] tracking-widest text-ink2">JBSWY3DPEHPK3PXP</p>
        <p className="mt-5 text-[13px] font-semibold text-ink">Backup codes</p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {BACKUP_CODES.map((code) => (
            <span key={code} className="rounded-lg border border-line bg-field px-3 py-2 text-center font-mono text-[12.5px] text-ink2">
              {code}
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            setTwoFA(true);
            setTwoFAModal(false);
            toast("2FA enabled");
          }}
          className="mt-5 flex h-[52px] w-full items-center justify-center rounded-full bg-gradient-to-b from-primary2 to-[#6D28D9] text-[15px] font-semibold text-white active:scale-[0.99]"
        >
          I saved my backup codes
        </button>
      </BottomSheet>

      <BottomSheet open={pinModal} onClose={() => setPinModal(false)} title="Transaction PIN">
        <p className="text-center text-[13px] leading-relaxed text-ink2">
          Enter a new 6 digit PIN to authorize sends and swaps
        </p>
        <div className="mt-5 flex justify-center gap-2.5">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <input
              key={i}
              ref={(el) => {
                pinRefs.current[i] = el;
              }}
              value={pin[i] ?? ""}
              onChange={(e) => setPinDigit(e.target.value, i)}
              onKeyDown={(e) => {
                if (e.key === "Backspace" && !pin[i] && i > 0) pinRefs.current[i - 1]?.focus();
              }}
              inputMode="numeric"
              maxLength={1}
              aria-label={`PIN digit ${i + 1}`}
              className="h-12 w-11 rounded-xl border border-line bg-field text-center font-mono text-[20px] font-bold text-ink focus:border-primary/60 focus:outline-none"
            />
          ))}
        </div>
        {pinError ? <p className="mt-2 text-center text-xs font-medium text-down2">{pinError}</p> : null}
        <p className="mt-4 text-center text-[11.5px] text-ink3">Keep your PIN private. Flux staff will never ask for it.</p>
      </BottomSheet>

      <BottomSheet open={passwordSheet} onClose={() => setPasswordSheet(false)} title="Change password">
        <label className="block text-[13px] font-medium text-ink2">Current password</label>
        <input
          value={current}
          onChange={(e) => setCurrent(e.target.value)}
          type="password"
          className="mt-2 h-12 w-full rounded-xl border border-line bg-field px-4 text-[15px] text-ink focus:border-primary/60 focus:outline-none"
        />
        <label className="mt-4 block text-[13px] font-medium text-ink2">New password</label>
        <input
          value={next}
          onChange={(e) => setNext(e.target.value)}
          type="password"
          className="mt-2 h-12 w-full rounded-xl border border-line bg-field px-4 text-[15px] text-ink focus:border-primary/60 focus:outline-none"
        />
        <label className="mt-4 block text-[13px] font-medium text-ink2">Confirm new password</label>
        <input
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          type="password"
          className="mt-2 h-12 w-full rounded-xl border border-line bg-field px-4 text-[15px] text-ink focus:border-primary/60 focus:outline-none"
        />
        <button
          type="button"
          onClick={() => {
            if (!current || next.length < 8 || next !== confirm) {
              toast("Check your entries, passwords must match", "error");
              return;
            }
            setCurrent("");
            setNext("");
            setConfirm("");
            setPasswordSheet(false);
            toast("Password changed");
          }}
          className="mt-5 flex h-[52px] w-full items-center justify-center rounded-full bg-gradient-to-b from-primary2 to-[#6D28D9] text-[15px] font-semibold text-white active:scale-[0.99]"
        >
          Update password
        </button>
      </BottomSheet>

      <BottomSheet open={revokeAllOpen} onClose={() => setRevokeAllOpen(false)} title="Revoke all sessions">
        <p className="text-sm leading-relaxed text-ink2">
          This signs out every device except the one you are using now. You will need to log in again on those
          devices.
        </p>
        <div className="mt-5 flex gap-3">
          <button
            type="button"
            onClick={() => setRevokeAllOpen(false)}
            className="h-[52px] flex-1 rounded-full border border-line bg-field text-[15px] font-semibold text-ink"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              revokeAll();
              setRevokeAllOpen(false);
              toast("All other sessions revoked");
            }}
            className="h-[52px] flex-1 rounded-full bg-down text-[15px] font-semibold text-white active:opacity-90"
          >
            Revoke all
          </button>
        </div>
      </BottomSheet>
    </div>
  );
}

function ToggleRow({
  title,
  subtitle,
  checked,
  onToggle,
}: {
  title: string;
  subtitle: string;
  checked: boolean;
  onToggle: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center gap-3 px-4 py-3.5">
      <span className={`flex h-9 w-9 items-center justify-center rounded-[10px] ${checked ? "bg-up/15" : "bg-field"}`}>
        {checked ? <ShieldCheck className="h-4.5 w-4.5 text-up2" /> : <ScanFace className="h-4.5 w-4.5 text-ink2" />}
      </span>
      <div className="flex-1">
        <p className="text-[14.5px] font-medium text-ink">{title}</p>
        <p className="text-[11.5px] text-ink3">{subtitle}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={title}
        onClick={() => onToggle(!checked)}
        className={`relative h-6.5 w-11 rounded-full transition-colors ${checked ? "bg-primary" : "bg-line"}`}
        style={{ height: 26, width: 44 }}
      >
        <span
          className={`absolute top-[3px] h-5 w-5 rounded-full bg-white shadow transition-all ${checked ? "left-[21px]" : "left-[3px]"}`}
        />
      </button>
    </div>
  );
}
