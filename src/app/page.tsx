"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Repeat, ShieldCheck } from "lucide-react";
import { AssetIcon } from "@/components/AssetIcon";
import { FluxLogo } from "@/components/DesktopSidebar";
import { useFlux } from "@/lib/store";

const SLIDES = [
  {
    title: "Send and receive crypto\nin seconds",
    body: "Move money across borders with a few taps. Fees from $0.01, no hidden charges.",
  },
  {
    title: "Swap between stablecoins\nand tokens",
    body: "Convert USDT to ETH or naira in one step, at the rate you see, locked for 30 seconds.",
  },
  {
    title: "Track every transaction\nin real time",
    body: "Live confirmations, instant alerts and full history in one place.",
  },
];

export default function SplashPage() {
  const router = useRouter();
  const authed = useFlux((s) => s.authed);
  const [phase, setPhase] = useState<"splash" | "slides">("splash");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setPhase("slides"), 1900);
    return () => clearTimeout(t);
  }, []);

  // Already signed in (session restored from localStorage by SessionSync):
  // skip the splash + onboarding slides and go straight into the app.
  useEffect(() => {
    if (authed) router.replace("/home");
  }, [authed, router]);

  const next = () => {
    if (index < SLIDES.length - 1) {
      setIndex(index + 1);
    } else {
      router.push("/signup");
    }
  };

  const skip = () => router.push("/signup");

  return (
    <main className="min-h-screen bg-base">
      <AnimatePresence mode="wait">
        {phase === "splash" ? (
          <motion.section
            key="splash"
            className="relative mx-auto flex min-h-screen w-full max-w-[420px] flex-col items-center justify-center overflow-hidden px-8 sm:border-x sm:border-line/60"
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
          >
            <div aria-hidden className="absolute left-1/2 top-1/4 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-primary/20 blur-[120px]" />
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="relative"
            >
              <FluxLogo size={96} />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.3, ease: "easeOut" }}
              className="mt-6 flex flex-col items-center"
            >
              <h1 className="text-[30px] font-bold tracking-wide text-ink">Flux</h1>
              <p className="mt-1 text-sm text-ink2">Secure crypto wallet</p>
            </motion.div>
            <div className="absolute bottom-28 flex flex-col items-center gap-4">
              <svg width="34" height="34" viewBox="0 0 34 34" aria-label="Loading">
                <circle cx="17" cy="17" r="16" fill="none" stroke="#2A3350" strokeWidth="2.5" />
                <path
                  d="M17 1 A16 16 0 0 1 33 17"
                  fill="none"
                  stroke="#A78BFA"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                >
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    from="0 17 17"
                    to="360 17 17"
                    dur="0.9s"
                    repeatCount="indefinite"
                  />
                </path>
              </svg>
              <p className="text-[12.5px] text-ink3">Securing your session</p>
            </div>
            <p className="absolute bottom-7 text-[12px] text-ink3">v2.4.1</p>
          </motion.section>
        ) : (
          <motion.section
            key="slides"
            className="mx-auto flex min-h-screen w-full max-w-[420px] flex-col px-5 pb-8 pt-6 sm:border-x sm:border-line/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <header className="flex items-center justify-between">
              <FluxLogo size={34} />
              <button
                type="button"
                onClick={skip}
                className="rounded-full border border-line bg-card px-4 py-1.5 text-sm font-medium text-ink2 transition-colors active:bg-field"
              >
                Skip
              </button>
            </header>

            <div className="flex flex-1 flex-col items-center justify-center py-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="flex w-full justify-center"
                >
                  {index === 0 ? <SlideOne /> : index === 1 ? <SlideTwo /> : <SlideThree />}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex flex-col items-center">
              <div className="mb-6 flex justify-center gap-2" role="tablist" aria-label="Onboarding slides">
                {SLIDES.map((s, i) => (
                  <button
                    key={s.title}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Slide ${i + 1}`}
                    onClick={() => setIndex(i)}
                    className={`h-2 rounded-full transition-all duration-200 ${
                      i === index ? "w-6 bg-primary3" : "w-2 bg-ink3/40"
                    }`}
                  />
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="text-center"
                >
                  <h2 className="whitespace-pre-line text-[26px] font-bold leading-snug text-ink">
                    {SLIDES[index].title}
                  </h2>
                  <p className="mx-auto mt-3 max-w-[320px] text-[14.5px] leading-relaxed text-ink2">
                    {SLIDES[index].body}
                  </p>
                </motion.div>
              </AnimatePresence>

              <button
                type="button"
                onClick={next}
                className="mt-7 flex h-[54px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-primary2 to-[#6D28D9] text-[15px] font-semibold text-white shadow-lg shadow-primary/25 transition-transform active:scale-[0.99]"
              >
                {index === SLIDES.length - 1 ? "Get Started" : "Next"}
                <ArrowRight className="h-4 w-4" />
              </button>

              <p className="mt-5 text-center text-sm text-ink2">
                Already have an account?{" "}
                <Link href="/login" className="font-semibold text-primary3">
                  Log in
                </Link>
              </p>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}

function SlideOne() {
  return (
    <div className="flex w-full max-w-[320px] flex-col items-center">
      <div className="w-full rounded-2xl border border-line bg-card p-4 shadow-lg shadow-black/20">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-[13px] font-bold text-white">
            AU
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-ink">Abdulla</p>
            <p className="text-xs text-ink3">Lagos, NG</p>
          </div>
          <p className="font-mono text-[13px] font-semibold text-ink">₦250,000.00</p>
        </div>
      </div>

      <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-up/15">
        <ArrowUpRight className="h-4 w-4 text-up2" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.25, ease: "easeOut" }}
        className="w-full rounded-2xl border border-line bg-card p-4 shadow-lg shadow-black/20"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-up text-[13px] font-bold text-white">
            AO
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-ink">Adaeze O.</p>
            <p className="text-xs text-ink3">Accra, GH</p>
          </div>
          <p className="truncate font-mono text-[12px] text-ink2">0x8Fa3...c91D</p>
        </div>
      </motion.div>
    </div>
  );
}

function SlideTwo() {
  return (
    <div className="w-full max-w-[320px] rounded-2xl border border-line bg-card p-5 shadow-lg shadow-black/20">
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-field px-3 py-1 text-[11px] font-semibold text-ink2">
          Fee 0.3%
        </span>
        <span className="flex items-center gap-1.5 text-[11px] text-ink3">
          <ShieldCheck className="h-3.5 w-3.5 text-up2" />
          Rate locked for 30s
        </span>
      </div>

      <div className="relative mt-5 flex items-center justify-between">
        <div aria-hidden className="absolute inset-x-12 top-1/2 -translate-y-1/2 border-t border-dashed border-line" />
        <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-field">
          <AssetIcon id="USDT" size={32} />
        </span>
        <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/30 ring-4 ring-card">
          <Repeat className="h-4 w-4" />
        </span>
        <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-field">
          <AssetIcon id="ETH" size={32} />
        </span>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 rounded-xl bg-field px-4 py-3">
        <span className="text-xs font-medium text-ink2">Rate</span>
        <span className="font-mono text-[13px] text-ink">1 USDT = 0.00026 ETH</span>
      </div>
    </div>
  );
}

function SlideThree() {
  return (
    <div className="w-full max-w-[320px] rounded-2xl border border-line bg-card p-5 shadow-lg shadow-black/20">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-ink">Portfolio</p>
        <span className="rounded-full bg-up/15 px-3 py-1 text-[11px] font-semibold text-up2">+2.4%</span>
      </div>
      <p className="mt-2 font-mono text-[28px] font-semibold text-ink">$9,761.01</p>
      <p className="mt-1 text-xs text-ink3">Up $229.10 today</p>
      <div className="mt-4 flex flex-col gap-2">
        <div className="flex items-center gap-3 rounded-xl bg-field px-3 py-2.5">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-up opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-up" />
          </span>
          <p className="text-[12.5px] font-medium text-ink">Received</p>
          <p className="ml-auto font-mono text-[12.5px] font-semibold text-up2">+50.00 USDT</p>
        </div>
        <div className="flex items-center gap-3 rounded-xl bg-field px-3 py-2.5">
          <Repeat className="h-4 w-4 text-primary3" />
          <p className="text-[12.5px] font-medium text-ink">Swap completed</p>
          <p className="ml-auto font-mono text-[12.5px] text-ink2">0.0878 ETH</p>
        </div>
      </div>
    </div>
  );
}
