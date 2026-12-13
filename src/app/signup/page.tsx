"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Check } from "lucide-react";
import { AuthShell, FieldLabel, FieldError, Input, PrimaryButton, AuthFooterLink } from "@/components/AuthUI";
import { useFlux } from "@/lib/store";

interface Errors {
  email?: string;
  password?: string;
  confirm?: string;
  terms?: string;
}

export default function SignupPage() {
  const router = useRouter();
  const login = useFlux((s) => s.login);
  const authed = useFlux((s) => s.authed);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  // Already signed in - skip signup and go straight to the app.
  useEffect(() => {
    if (authed) router.replace("/home");
  }, [authed, router]);

  const strength = passwordStrength(password);

  const submit = () => {
    const e: Errors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter a valid email address";
    if (password.length < 8) e.password = "Use at least 8 characters";
    if (confirm !== password || !confirm) e.confirm = "Passwords do not match";
    if (!terms) e.terms = "Please accept the Terms to continue";
    setErrors(e);
    if (Object.keys(e).length === 0) {
      login(email);
      router.push("/kyc");
    }
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="It takes less than a minute."
      back="/"
      footer={<AuthFooterLink text="Already have an account?" href="/login" label="Log in" />}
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
            type={show ? "text" : "password"}
            placeholder="Create a password"
            error={!!errors.password}
            right={
              <button
                type="button"
                aria-label={show ? "Hide password" : "Show password"}
                onClick={() => setShow(!show)}
                className="flex h-8 w-8 items-center justify-center text-ink3"
              >
                {show ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
              </button>
            }
          />
          <div className="mt-2 flex items-center gap-3">
            <div className="flex flex-1 gap-1.5">
              {[1, 2, 3].map((i) => (
                <span
                  key={i}
                  className={`h-1 flex-1 rounded-full transition-colors ${
                    strength >= i
                      ? strength === 1
                        ? "bg-down"
                        : strength === 2
                          ? "bg-warn"
                          : "bg-up"
                      : "bg-line"
                  }`}
                />
              ))}
            </div>
            <span className="text-[11.5px] font-medium text-ink3">
              {password.length === 0 ? "8+ characters" : strength === 1 ? "Weak" : strength === 2 ? "Fair" : "Strong"}
            </span>
          </div>
          <FieldError>{errors.password}</FieldError>
        </div>

        <div>
          <FieldLabel>Confirm password</FieldLabel>
          <Input
            value={confirm}
            onChange={setConfirm}
            type={show ? "text" : "password"}
            placeholder="Repeat your password"
            error={!!errors.confirm}
          />
          <FieldError>{errors.confirm}</FieldError>
        </div>

        <div>
          <button
            type="button"
            onClick={() => setTerms(!terms)}
            className="flex items-start gap-3 text-left"
            aria-pressed={terms}
          >
            <span
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                terms ? "border-primary bg-primary" : "border-ink3/60 bg-field"
              }`}
            >
              {terms ? <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} /> : null}
            </span>
            <span className="text-[13px] leading-snug text-ink2">
              I agree to the{" "}
              <span className="font-semibold text-primary3">Terms of Service</span> and{" "}
              <span className="font-semibold text-primary3">Privacy Policy</span> of Flux
            </span>
          </button>
          <FieldError>{errors.terms}</FieldError>
        </div>

        <PrimaryButton onClick={submit} className="mt-2">
          Continue
        </PrimaryButton>
      </div>
    </AuthShell>
  );
}

function passwordStrength(pw: string): 0 | 1 | 2 | 3 {
  if (pw.length === 0) return 0;
  let score = 0;
  if (pw.length >= 8) score += 1;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score += 1;
  if (/\d/.test(pw) || /[^A-Za-z0-9]/.test(pw)) score += 1;
  return Math.min(3, Math.max(1, score)) as 0 | 1 | 2 | 3;
}
