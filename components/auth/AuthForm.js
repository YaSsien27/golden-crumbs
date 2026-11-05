"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import PillTabs from "@/components/ui/PillTabs";
import TextField from "@/components/ui/TextField";
import { buttonClass } from "@/components/ui/buttonClass";
import { useUser } from "@/hooks/useUser";
import { logInWithPhone, MIN_PASSWORD_LENGTH, signUpWithPhone } from "@/services/authService";
import { getPhoneError, normalizePhone } from "@/lib/phone";
import { FIELD_LIMITS } from "@/lib/fieldLimits";
import { PageTitle } from "@/components/ui/Headings";
import FormError from "@/components/ui/FormError";

const MODES = [
  { value: "login", label: "Log in" },
  { value: "signup", label: "Create account" },
];

const EMPTY_VALUES = { fullName: "", phone: "", password: "" };

function validate(mode, values) {
  if (mode === "signup" && !values.fullName.trim()) return "Please enter your name.";
  const phoneError = getPhoneError(values.phone);
  if (phoneError) return phoneError;
  if (values.password.length < MIN_PASSWORD_LENGTH) {
    return `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
  }
  return "";
}

// Log in / create account with phone number + password.
// After success the customer goes to `redirectTo` (e.g. back to checkout).
export default function AuthForm({ redirectTo }) {
  const router = useRouter();
  const { user, loading } = useUser();
  const [mode, setMode] = useState("login");
  const [values, setValues] = useState(EMPTY_VALUES);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Already logged in (or just logged in): move on.
  useEffect(() => {
    if (!loading && user) router.replace(redirectTo);
  }, [loading, user, router, redirectTo]);

  const setField = (field) => (value) => setValues((current) => ({ ...current, [field]: value }));

  async function handleSubmit(event) {
    event.preventDefault();
    const problem = validate(mode, values);
    setError(problem);
    if (problem) return;

    setSubmitting(true);
    const details = { phone: normalizePhone(values.phone), password: values.password };
    try {
      if (mode === "signup") {
        await signUpWithPhone({ ...details, fullName: values.fullName.trim() });
      } else {
        await logInWithPhone(details);
      }
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  }

  const isSignup = mode === "signup";

  return (
    <div className="mx-auto max-w-md">
      <PageTitle>{isSignup ? "Create your account" : "Log in"}</PageTitle>
      <p className="mt-2 text-husk">Use your mobile number and a password. No SMS needed.</p>

      <div className="mt-6">
        <PillTabs
          options={MODES}
          selected={mode}
          onSelect={(next) => {
            setMode(next);
            setError("");
          }}
          label="Log in or create an account"
        />
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-4">
        {isSignup && (
          <TextField id="full-name" label="Full name" value={values.fullName} onChange={setField("fullName")} autoComplete="name" maxLength={FIELD_LIMITS.personName} />
        )}
        <TextField
          id="phone"
          label="Mobile number"
          value={values.phone}
          onChange={setField("phone")}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          maxLength={FIELD_LIMITS.phoneInput}
          placeholder="0771234567"
        />
        <TextField
          id="password"
          label="Password"
          value={values.password}
          onChange={setField("password")}
          type="password"
          autoComplete={isSignup ? "new-password" : "current-password"}
          hint={isSignup ? `At least ${MIN_PASSWORD_LENGTH} characters.` : undefined}
        />

        <FormError>{error}</FormError>

        <button type="submit" disabled={submitting} className={buttonClass({ className: "w-full" })}>
          {submitting ? "Please wait…" : isSignup ? "Create account" : "Log in"}
        </button>
      </form>
    </div>
  );
}
