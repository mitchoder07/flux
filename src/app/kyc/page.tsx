"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Check, ChevronDown, ChevronRight, Loader2, ShieldCheck } from "lucide-react";
import { AuthShell, FieldLabel, FieldError, Input, PrimaryButton } from "@/components/AuthUI";
import { BottomSheet } from "@/components/BottomSheet";
import { COUNTRIES, DOC_TYPES } from "@/lib/data";
import { useFlux } from "@/lib/store";

type Phase = "form" | "loading" | "success";

export default function KycPage() {
  const router = useRouter();
  const login = useFlux((s) => s.login);
  const user = useFlux((s) => s.user);
  const [name, setName] = useState(user.name);
  const [dob, setDob] = useState("1996-03-14");
  const [country, setCountry] = useState("Nigeria");
  const [docType, setDocType] = useState("International Passport");
  const [docNumber, setDocNumber] = useState("A08394521");
  const [picker, setPicker] = useState<null | "country" | "doc">(null);
  const [phase, setPhase] = useState<Phase>("form");
  const [error, setError] = useState<string>();

  const submit = () => {
    if (!name.trim()) {
      setError("Enter your full legal name");
      return;
    }
    if (!dob) {
      setError("Enter your date of birth");
      return;
    }
    if (!docNumber.trim()) {
      setError("Enter your document number");
      return;
    }
    setError(undefined);
    setPhase("loading");
    setTimeout(() => setPhase("success"), 1600);
  };

  return (
    <AuthShell
      title="Verify your identity"
      subtitle="Takes about 2 minutes. You only do this once."
      back="/signup"
    >
      {phase === "form" ? (
        <div className="flex flex-col gap-5">
          <div>
            <FieldLabel>Full name</FieldLabel>
            <Input value={name} onChange={setName} placeholder="As shown on your ID" error={!!error && !name.trim()} />
          </div>

          <div>
            <FieldLabel>Date of birth</FieldLabel>
            <Input value={dob} onChange={setDob} type="date" />
          </div>

          <div>
            <FieldLabel>Country of residence</FieldLabel>
            <button
              type="button"
              onClick={() => setPicker("country")}
              className="flex h-12 w-full items-center justify-between rounded-xl border border-line bg-field px-4 text-[15px] text-ink"
            >
              {country}
              <ChevronDown className="h-4 w-4 text-ink3" />
            </button>
          </div>

          <div>
            <FieldLabel>ID type</FieldLabel>
            <button
              type="button"
              onClick={() => setPicker("doc")}
              className="flex h-12 w-full items-center justify-between rounded-xl border border-line bg-field px-4 text-[15px] text-ink"
            >
              {docType}
              <ChevronDown className="h-4 w-4 text-ink3" />
            </button>
          </div>

          <div>
            <FieldLabel>ID number</FieldLabel>
            <Input value={docNumber} onChange={setDocNumber} placeholder="Document number" error={!!error && !docNumber.trim()} />
            <FieldError>{error}</FieldError>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-line bg-card p-4">
            <ShieldCheck className="mt-0.5 h-4.5 w-4.5 shrink-0 text-up2" />
            <p className="text-[12.5px] leading-relaxed text-ink2">
              Your details are encrypted and used only for verification.
            </p>
          </div>

          <PrimaryButton onClick={submit} className="mt-1">
            Verify Identity
          </PrimaryButton>
        </div>
      ) : phase === "loading" ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-5 py-24">
          <Loader2 className="h-10 w-10 animate-spin text-primary3" />
          <p className="text-[15px] font-semibold text-ink">Verifying your identity</p>
          <p className="text-sm text-ink2">Checking your {docType.toLowerCase()} details</p>
        </div>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center py-20 text-center">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className="flex h-20 w-20 items-center justify-center rounded-full bg-up/15"
          >
            <Check className="h-10 w-10 text-up2" strokeWidth={2.5} />
          </motion.div>
          <h2 className="mt-6 text-[22px] font-bold text-ink">Identity verified</h2>
          <p className="mt-2 max-w-[280px] text-sm leading-relaxed text-ink2">
            Level 2 approved. Your wallet is ready, {name.split(" ")[0]}.
          </p>
          <PrimaryButton className="mt-10" onClick={() => { login(user.email, name); router.push("/home"); }}>
            Continue to wallet
          </PrimaryButton>
        </div>
      )}

      <BottomSheet
        open={picker !== null}
        onClose={() => setPicker(null)}
        title={picker === "country" ? "Country of residence" : "ID type"}
      >
        <div className="flex flex-col">
          {(picker === "country" ? COUNTRIES : DOC_TYPES).map((opt) => {
            const selected = picker === "country" ? country === opt : docType === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  if (picker === "country") setCountry(opt);
                  else setDocType(opt);
                  setPicker(null);
                }}
                className="flex items-center justify-between rounded-xl px-4 py-3.5 text-left text-[15px] text-ink transition-colors active:bg-field"
              >
                {opt}
                {selected ? <Check className="h-4 w-4 text-primary3" strokeWidth={3} /> : <ChevronRight className="h-4 w-4 text-ink3/50" />}
              </button>
            );
          })}
        </div>
      </BottomSheet>
    </AuthShell>
  );
}
