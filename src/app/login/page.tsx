"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ScanFace } from "lucide-react";
import { AuthShell, FieldLabel, FieldError, Input, PrimaryButton, AuthFooterLink } from "@/components/AuthUI";
import { BottomSheet } from "@/components/BottomSheet";
import { useFlux } from "@/lib/store";

interface Errors {
  email?: string;
  password?: string;
}

export default function LoginPage() {
  const router = useRouter();
  const login = useFlux((s) => s.login);
  const toast = useFlux((s) => s.toast);
  const authed = useFlux((s) => s.authed);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [forgot, setForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");

  // Already signed in - don't show the login form again.
  useEffect(() => {
    if (authed) router.replace("/home");
  }, [authed, router]);

  const submit = () => {
    const e: Errors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter a valid email address";
    if (password.length < 1) e.password = "Enter your password";
    setErrors(e);
    if (Object.keys(e).length === 0) {
      login(email);
      router.push("/home");
    }
  };

  const faceId = () => {
    login(email || "ada.obi@example.com");
    router.push("/home");
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to your Flux wallet."
      back="/"
      footer={<AuthFooterLink text="New to Flux?" href="/signup" label="Create an account" />}
    >
      <div className="flex flex-col gap-5">
        <div>
          <FieldLabel>Email</FieldLabel>
          <Input
            value={email}
            onChange={setEmail}
            type="email"
            placeholder="you@example.com"
            inputMode="email"
            error={!!errors.email}
          />
          <FieldError>{errors.email}</FieldError>
        </div>

        <div>
          <FieldLabel>Password</FieldLabel>
          <Input
            value={password}
            onChange={setPassword}
            type="password"
            placeholder="Your password"
            error={!!errors.password}
          />
          <div className="mt-2 flex justify-end">
            <button
              type="button"
              onClick={() => setForgot(true)}
              className="text-[13px] font-medium text-primary3"
            >
              Forgot password?
            </button>
          </div>
          <FieldError>{errors.password}</FieldError>
        </div>

        <PrimaryButton onClick={submit} className="mt-2">
          Continue
        </PrimaryButton>

        <div className="my-1 flex items-center gap-4">
          <span className="h-px flex-1 bg-line" />
          <span className="text-xs text-ink3">or</span>
          <span className="h-px flex-1 bg-line" />
        </div>

        <button
          type="button"
          onClick={faceId}
          className="flex h-[54px] w-full items-center justify-center gap-3 rounded-full border border-line bg-card text-[15px] font-semibold text-ink transition-colors active:bg-field"
        >
          <ScanFace className="h-5 w-5 text-primary3" />
          Continue with Face ID
        </button>
      </div>

      <BottomSheet open={forgot} onClose={() => setForgot(false)} title="Reset your password">
        <p className="text-sm leading-relaxed text-ink2">
          Enter the email linked to your wallet and we will send a reset link.
        </p>
        <div className="mt-4">
          <FieldLabel>Email</FieldLabel>
          <Input value={forgotEmail} onChange={setForgotEmail} type="email" placeholder="you@example.com" inputMode="email" />
        </div>
        <PrimaryButton
          className="mt-5"
          onClick={() => {
            if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(forgotEmail)) {
              setForgot(false);
              toast(`Reset link sent to ${forgotEmail}`);
            } else {
              toast("Enter a valid email address", "error");
            }
          }}
        >
          Send reset link
        </PrimaryButton>
      </BottomSheet>
    </AuthShell>
  );
}
