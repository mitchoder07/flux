"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  BookOpen,
  ChevronRight,
  CreditCard,
  HelpCircle,
  Info,
  LogOut,
  Shield,
  BadgeCheck,
  User,
  Plus,
} from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { BottomSheet } from "@/components/BottomSheet";
import { FAQS } from "@/lib/data";
import { useFlux } from "@/lib/store";

interface SavedCard {
  id: string;
  brand: string;
  last4: string;
  expiry: string;
}

export default function SettingsPage() {
  const router = useRouter();
  const user = useFlux((s) => s.user);
  const notifications = useFlux((s) => s.notifications);
  const logout = useFlux((s) => s.logout);
  const toast = useFlux((s) => s.toast);
  const login = useFlux((s) => s.login);

  const unread = notifications.filter((n) => !n.read).length;

  const [account, setAccount] = useState(false);
  const [cards, setCards] = useState(false);
  const [help, setHelp] = useState(false);
  const [about, setAbout] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [addCard, setAddCard] = useState(false);
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [newCardNumber, setNewCardNumber] = useState("");
  const [savedCards, setSavedCards] = useState<SavedCard[]>([
    { id: "c1", brand: "Visa", last4: "4242", expiry: "11/28" },
    { id: "c2", brand: "Mastercard", last4: "8807", expiry: "07/27" },
  ]);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  const initials = user.name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="min-h-screen pb-28">
      <AppHeader title="Settings" />

      <main className="px-5 pt-4">
        <section aria-label="Profile" className="flex items-center gap-4 rounded-[18px] border border-line bg-card p-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-b from-primary2 to-[#5B21B6] text-[17px] font-bold text-white">
            {initials}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <p className="truncate text-[16px] font-bold text-ink">{user.name}</p>
              <span className="rounded-full bg-primary3/15 px-2 py-0.5 text-[10px] font-semibold text-primary3">Level 2</span>
            </div>
            <p className="mt-0.5 truncate text-[12.5px] text-ink3">{user.email}</p>
            <div className="mt-1.5 flex items-center gap-1.5">
              <BadgeCheck className="h-3.5 w-3.5 text-up" />
              <span className="text-[12px] font-medium text-up2">Identity verified</span>
            </div>
          </div>
        </section>

        <p className="mb-2 mt-6 px-1 text-[11.5px] font-semibold uppercase tracking-wide text-ink3">Account</p>
        <section className="overflow-hidden rounded-2xl border border-line bg-card">
          <SettingsRow
            icon={<User className="h-4.5 w-4.5 text-primary3" />}
            tint="bg-primary/15"
            title="Account"
            subtitle="Name, email, KYC level"
            onClick={() => setAccount(true)}
          />
          <SettingsRow
            icon={<CreditCard className="h-4.5 w-4.5 text-[#60A5FA]" />}
            tint="bg-[#60A5FA]/15"
            title="Payment Methods"
            subtitle={savedCards.length > 0 ? `${savedCards[0].brand} ending ${savedCards[0].last4}` : "Add a card"}
            onClick={() => setCards(true)}
          />
          <Link
            href="/settings/notifications"
            className="flex items-center gap-3 border-t border-hair px-3 py-3.5 transition-colors active:bg-field"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-warn/15">
              <Bell className="h-4.5 w-4.5 text-warn2" />
            </span>
            <div className="flex-1">
              <p className="text-[14.5px] font-medium text-ink">Notifications</p>
              <p className="text-[11.5px] text-ink3">Push, email, price alerts</p>
            </div>
            {unread > 0 ? (
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-down text-[9.5px] font-bold text-white">
                {unread}
              </span>
            ) : null}
            <ChevronRight className="h-4 w-4 text-ink3/60" />
          </Link>
        </section>

        <p className="mb-2 mt-6 px-1 text-[11.5px] font-semibold uppercase tracking-wide text-ink3">Security and support</p>
        <section className="overflow-hidden rounded-2xl border border-line bg-card">
          <Link
            href="/settings/security"
            className="flex items-center gap-3 px-3 py-3.5 transition-colors active:bg-field"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-up/15">
              <Shield className="h-4.5 w-4.5 text-up2" />
            </span>
            <div className="flex-1">
              <p className="text-[14.5px] font-medium text-ink">Security</p>
              <p className="text-[11.5px] text-ink3">2FA, biometrics, PIN</p>
            </div>
            <ChevronRight className="h-4 w-4 text-ink3/60" />
          </Link>
          <SettingsRow
            icon={<HelpCircle className="h-4.5 w-4.5 text-[#22D3EE]" />}
            tint="bg-[#22D3EE]/15"
            title="Help Center"
            subtitle="FAQ and live chat"
            onClick={() => setHelp(true)}
          />
          <SettingsRow
            icon={<Info className="h-4.5 w-4.5 text-ink2" />}
            tint="bg-ink2/15"
            title="About Flux"
            subtitle="Version 2.4.1"
            onClick={() => setAbout(true)}
          />
        </section>

        <button
          type="button"
          onClick={() => setLogoutOpen(true)}
          className="mt-6 flex w-full items-center gap-3 rounded-2xl border border-down/25 bg-down/[0.08] px-4 py-4 active:bg-down/15"
        >
          <LogOut className="h-5 w-5 text-down2" />
          <span className="text-[15px] font-semibold text-down2">Log Out</span>
        </button>
      </main>

      <BottomSheet open={account} onClose={() => setAccount(false)} title="Account">
        <label className="block text-[13px] font-medium text-ink2">Full name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-2 h-12 w-full rounded-xl border border-line bg-field px-4 text-[15px] text-ink focus:border-primary/60 focus:outline-none"
        />
        <label className="mt-4 block text-[13px] font-medium text-ink2">Email</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-2 h-12 w-full rounded-xl border border-line bg-field px-4 text-[15px] text-ink focus:border-primary/60 focus:outline-none"
        />
        <div className="mt-4 flex items-center justify-between rounded-xl border border-line bg-field px-4 py-3">
          <span className="text-[14px] text-ink2">KYC level</span>
          <span className="flex items-center gap-1.5 text-[14px] font-semibold text-up2">
            Level 2 <BadgeCheck className="h-4 w-4" />
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            if (!name.trim() || !email.includes("@")) {
              toast("Enter a valid name and email", "error");
              return;
            }
            login(email, name);
            toast("Profile updated");
            setAccount(false);
          }}
          className="mt-5 flex h-[52px] w-full items-center justify-center rounded-full bg-gradient-to-b from-primary2 to-[#6D28D9] text-[15px] font-semibold text-white active:scale-[0.99]"
        >
          Save changes
        </button>
      </BottomSheet>

      <BottomSheet open={cards} onClose={() => setCards(false)} title="Payment methods">
        <div className="flex flex-col gap-3">
          {savedCards.map((c) => (
            <div key={c.id} className="flex items-center gap-3 rounded-2xl border border-line bg-field px-4 py-3.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-card text-ink">
                <CreditCard className="h-5 w-5" />
              </span>
              <div className="flex-1">
                <p className="text-[14.5px] font-semibold text-ink">
                  {c.brand} ending {c.last4}
                </p>
                <p className="text-[11.5px] text-ink3">Expires {c.expiry}</p>
              </div>
              <button
                type="button"
                aria-label={`Remove ${c.brand} card`}
                onClick={() => {
                  setSavedCards(savedCards.filter((x) => x.id !== c.id));
                  toast("Card removed");
                }}
                className="text-[12.5px] font-semibold text-down2"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setAddCard(true)}
          className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full border border-dashed border-primary/50 bg-primary/10 text-sm font-semibold text-primary3"
        >
          <Plus className="h-4 w-4" /> Add payment method
        </button>
      </BottomSheet>

      <BottomSheet open={addCard} onClose={() => setAddCard(false)} title="Add card">
        <label className="block text-[13px] font-medium text-ink2">Card number</label>
        <input
          value={newCardNumber}
          onChange={(e) => setNewCardNumber(e.target.value.replace(/\D/g, "").slice(0, 16))}
          inputMode="numeric"
          placeholder="4242 4242 4242 4242"
          className="tnum mt-2 h-12 w-full rounded-xl border border-line bg-field px-4 font-mono text-[15px] text-ink placeholder:text-ink3 focus:border-primary/60 focus:outline-none"
        />
        <button
          type="button"
          onClick={() => {
            if (newCardNumber.length < 16) {
              toast("Enter a full 16 digit card number", "error");
              return;
            }
            const last4 = newCardNumber.slice(-4);
            setSavedCards([...savedCards, { id: `c${Date.now()}`, brand: "Visa", last4, expiry: "12/29" }]);
            setNewCardNumber("");
            setAddCard(false);
            toast("Card added to your account");
          }}
          className="mt-5 flex h-[52px] w-full items-center justify-center rounded-full bg-gradient-to-b from-primary2 to-[#6D28D9] text-[15px] font-semibold text-white active:scale-[0.99]"
        >
          Add card
        </button>
      </BottomSheet>

      <BottomSheet open={help} onClose={() => setHelp(false)} title="Help Center">
        <div className="flex flex-col gap-2 pb-2">
          {FAQS.map((f, i) => (
            <div key={f.q} className="overflow-hidden rounded-2xl border border-line bg-field">
              <button
                type="button"
                onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                aria-expanded={faqOpen === i}
                className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
              >
                <span className="text-[14px] font-semibold text-ink">{f.q}</span>
                <ChevronRight className={`h-4 w-4 shrink-0 text-ink3 transition-transform ${faqOpen === i ? "rotate-90" : ""}`} />
              </button>
              {faqOpen === i ? (
                <p className="border-t border-hair px-4 py-3 text-[13px] leading-relaxed text-ink2">{f.a}</p>
              ) : null}
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            setHelp(false);
            toast("Support chat request sent, we reply in minutes");
          }}
          className="mt-2 flex h-[52px] w-full items-center justify-center rounded-full border border-primary/50 bg-primary/10 text-[15px] font-semibold text-primary3 active:bg-primary/20"
        >
          Start a live chat
        </button>
      </BottomSheet>

      <BottomSheet open={about} onClose={() => setAbout(false)} title="About Flux">
        <div className="flex flex-col items-center py-2 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-[26%] border border-primary2/60 bg-gradient-to-b from-primary2 to-[#5B21B6]">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" fill="#FFFFFF" />
            </svg>
          </span>
          <p className="mt-3 text-[17px] font-bold text-ink">Flux</p>
          <p className="text-[12.5px] text-ink3">Version 2.4.1 (build 2410)</p>
          <p className="mt-3 max-w-[280px] text-[13px] leading-relaxed text-ink2">
            A mobile first wallet for everyday money in West Africa. Hold stablecoins, send money home and swap
            between naira and crypto in seconds.
          </p>
          <Link
            href="/case-study"
            className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-full border border-primary/50 bg-primary/10 text-sm font-semibold text-primary3"
          >
            <BookOpen className="h-4 w-4" /> View the design case study
          </Link>
        </div>
      </BottomSheet>

      <BottomSheet open={logoutOpen} onClose={() => setLogoutOpen(false)} title="Log out">
        <p className="text-sm leading-relaxed text-ink2">
          Are you sure you want to log out of Flux on this device? You will need your password or Face ID to sign
          back in.
        </p>
        <div className="mt-5 flex gap-3">
          <button
            type="button"
            onClick={() => setLogoutOpen(false)}
            className="h-[52px] flex-1 rounded-full border border-line bg-field text-[15px] font-semibold text-ink active:bg-card"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              logout();
              toast("Logged out of Flux");
              router.push("/");
            }}
            className="h-[52px] flex-1 rounded-full bg-down text-[15px] font-semibold text-white active:opacity-90"
          >
            Log out
          </button>
        </div>
      </BottomSheet>
    </div>
  );
}

function SettingsRow({
  icon,
  tint,
  title,
  subtitle,
  onClick,
}: {
  icon: React.ReactNode;
  tint: string;
  title: string;
  subtitle: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-3 border-t border-hair px-3 py-3.5 text-left transition-colors first:border-t-0 active:bg-field"
    >
      <span className={`flex h-9 w-9 items-center justify-center rounded-[10px] ${tint}`}>{icon}</span>
      <div className="flex-1">
        <p className="text-[14.5px] font-medium text-ink">{title}</p>
        <p className="text-[11.5px] text-ink3">{subtitle}</p>
      </div>
      <ChevronRight className="h-4 w-4 text-ink3/60" />
    </button>
  );
}
