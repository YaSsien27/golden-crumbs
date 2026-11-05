"use client";

import { useState } from "react";
import { buttonClass } from "@/components/ui/buttonClass";
import FormError from "@/components/ui/FormError";

// A danger button that asks "are you sure?" before running onConfirm (which may be async).
export default function ConfirmButton({ label, confirmLabel, keepLabel = "No, keep it", onConfirm }) {
  const [step, setStep] = useState("idle"); // idle → asking → working
  const [error, setError] = useState("");

  async function handleConfirm() {
    setStep("working");
    setError("");
    try {
      await onConfirm();
      setStep("idle");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setStep("asking");
    }
  }

  if (step === "idle") {
    return (
      <button type="button" onClick={() => setStep("asking")} className={buttonClass({ variant: "danger", size: "sm" })}>
        {label}
      </button>
    );
  }

  const working = step === "working";
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={handleConfirm}
        disabled={working}
        className={buttonClass({ variant: "danger", size: "sm" })}
      >
        {working ? "Please wait…" : confirmLabel}
      </button>
      <button
        type="button"
        onClick={() => setStep("idle")}
        disabled={working}
        className={buttonClass({ variant: "secondary", size: "sm" })}
      >
        {keepLabel}
      </button>
      <FormError className="w-full text-sm">{error}</FormError>
    </div>
  );
}
