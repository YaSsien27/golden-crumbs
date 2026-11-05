"use client";

import { useState } from "react";
import TextField from "@/components/ui/TextField";
import { buttonClass } from "@/components/ui/buttonClass";
import { updateShopSettings } from "@/services/settingsService";
import { getPhoneError, normalizePhone } from "@/lib/phone";
import { FIELD_LIMITS } from "@/lib/fieldLimits";
import { SectionTitle } from "@/components/ui/Headings";
import { blankToNull } from "@/lib/text";

const MAX_NOTICE_DAYS = 60;

function toFormValues(settings) {
  return {
    acceptingOrders: settings.accepting_orders,
    minNoticeDays: settings.min_notice_days.toString(),
    bankName: settings.bank_name ?? "",
    bankBranch: settings.bank_branch ?? "",
    bankAccountName: settings.bank_account_name ?? "",
    bankAccountNumber: settings.bank_account_number ?? "",
    whatsappNumber: settings.whatsapp_number ?? "",
  };
}

function validate(values) {
  const errors = {};
  const days = Number(values.minNoticeDays);
  if (!Number.isInteger(days) || days < 1 || days > MAX_NOTICE_DAYS) {
    errors.minNoticeDays = `Please enter a whole number from 1 to ${MAX_NOTICE_DAYS}.`;
  }
  const whatsappError = values.whatsappNumber.trim() && getPhoneError(values.whatsappNumber);
  if (whatsappError) errors.whatsappNumber = whatsappError;
  return errors;
}

export default function SettingsForm({ settings }) {
  const [values, setValues] = useState(() => toFormValues(settings));
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ saving: false, message: "", isError: false });

  const setField = (field) => (value) => setValues((current) => ({ ...current, [field]: value }));

  async function handleSubmit(event) {
    event.preventDefault();
    const problems = validate(values);
    setErrors(problems);
    if (Object.keys(problems).length > 0) return;

    setStatus({ saving: true, message: "", isError: false });
    try {
      await updateShopSettings({
        accepting_orders: values.acceptingOrders,
        min_notice_days: Number(values.minNoticeDays),
        bank_name: blankToNull(values.bankName),
        bank_branch: blankToNull(values.bankBranch),
        bank_account_name: blankToNull(values.bankAccountName),
        bank_account_number: blankToNull(values.bankAccountNumber),
        whatsapp_number: values.whatsappNumber.trim() ? normalizePhone(values.whatsappNumber) : null,
      });
      setStatus({ saving: false, message: "Settings saved.", isError: false });
    } catch {
      setStatus({ saving: false, message: "We couldn't save the settings. Please try again.", isError: true });
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex max-w-2xl flex-col gap-8">
      <section aria-labelledby="settings-orders" className="flex flex-col gap-4 rounded-card bg-coconut p-5 shadow-counter">
        <SectionTitle id="settings-orders">Orders</SectionTitle>
        <label className="flex min-h-11 items-center gap-3">
          <input
            type="checkbox"
            checked={values.acceptingOrders}
            onChange={(event) => setField("acceptingOrders")(event.target.checked)}
            className="size-5 accent-gold"
          />
          Accepting new orders
        </label>
        <TextField
          id="min-notice-days"
          label="Minimum notice (days)"
          value={values.minNoticeDays}
          onChange={setField("minNoticeDays")}
          error={errors.minNoticeDays}
          type="number"
          min="1"
          max={MAX_NOTICE_DAYS}
          inputMode="numeric"
          hint="How many days ahead customers must order, to leave time to bake and post."
          className="max-w-xs"
        />
      </section>

      <section aria-labelledby="settings-bank" className="flex flex-col gap-4 rounded-card bg-coconut p-5 shadow-counter">
        <SectionTitle id="settings-bank">Bank details</SectionTitle>
        <p className="text-sm text-husk">Shown to customers when their order is waiting for payment.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField id="bank-name" label="Bank name" value={values.bankName} onChange={setField("bankName")} maxLength={FIELD_LIMITS.bankText} />
          <TextField id="bank-branch" label="Branch" value={values.bankBranch} onChange={setField("bankBranch")} maxLength={FIELD_LIMITS.bankText} />
          <TextField
            id="bank-account-name"
            label="Account name"
            value={values.bankAccountName}
            onChange={setField("bankAccountName")}
            maxLength={FIELD_LIMITS.bankText}
          />
          <TextField
            id="bank-account-number"
            label="Account number"
            value={values.bankAccountNumber}
            onChange={setField("bankAccountNumber")}
            maxLength={FIELD_LIMITS.bankAccountNumber}
            inputMode="numeric"
          />
        </div>
      </section>

      <section aria-labelledby="settings-whatsapp" className="flex flex-col gap-4 rounded-card bg-coconut p-5 shadow-counter">
        <SectionTitle id="settings-whatsapp">WhatsApp</SectionTitle>
        <TextField
          id="whatsapp-number"
          label="Shop WhatsApp number"
          value={values.whatsappNumber}
          onChange={setField("whatsappNumber")}
          error={errors.whatsappNumber}
          maxLength={FIELD_LIMITS.phoneInput}
          type="tel"
          inputMode="tel"
          placeholder="0771234567"
          hint="Customers send their payment slip to this number."
          className="max-w-xs"
        />
      </section>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status.saving} className={buttonClass()}>
          {status.saving ? "Saving…" : "Save settings"}
        </button>
        {status.message && (
          <p role="status" className={status.isError ? "text-chili" : "text-leaf"}>
            {status.message}
          </p>
        )}
      </div>
    </form>
  );
}
