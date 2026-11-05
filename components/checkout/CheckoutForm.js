"use client";

import { useState } from "react";
import OrderItemsList from "@/components/orders/OrderItemsList";
import PostageNote from "@/components/orders/PostageNote";
import SummaryRow from "@/components/orders/SummaryRow";
import TextField from "@/components/ui/TextField";
import { buttonClass } from "@/components/ui/buttonClass";
import { useCart } from "@/hooks/useCart";
import { placeOrder } from "@/services/orderService";
import { saveMyAddress } from "@/services/profileService";
import { validateCheckout } from "@/lib/checkoutValidation";
import { getEarliestNeededBy } from "@/lib/orderRules";
import { cartLines } from "@/lib/orderMath";
import { formatDate } from "@/lib/dates";
import { formatPrice } from "@/lib/format";
import { normalizePhone } from "@/lib/phone";
import { FIELD_LIMITS } from "@/lib/fieldLimits";
import { SectionTitle } from "@/components/ui/Headings";
import FormError from "@/components/ui/FormError";

// Start with the customer's saved details.
function initialValues(profile) {
  return {
    receiverName: profile?.full_name ?? "",
    phone: profile?.phone ?? "",
    address: profile?.address ?? "",
    city: profile?.city ?? "",
    postalCode: profile?.postal_code ?? "",
    neededBy: "",
    notes: "",
    saveAddress: true,
  };
}

export default function CheckoutForm({ profile, settings, onPlaced }) {
  const { items, subtotal } = useCart();
  const [values, setValues] = useState(() => initialValues(profile));
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const earliestNeededBy = getEarliestNeededBy(settings.min_notice_days);
  const setField = (field) => (value) => setValues((current) => ({ ...current, [field]: value }));

  async function handleSubmit(event) {
    event.preventDefault();
    const problems = validateCheckout(values, earliestNeededBy);
    setErrors(problems);
    if (Object.keys(problems).length > 0) {
      setSubmitError("Please check the details marked in red.");
      return;
    }

    setSubmitting(true);
    setSubmitError("");
    try {
      const orderNumber = await placeOrder({ ...values, items, phone: normalizePhone(values.phone) });
      if (values.saveAddress && profile) {
        // Saving the address is a nice-to-have; the order is already placed.
        await saveMyAddress(profile.id, values).catch(() => {});
      }
      onPlaced(orderNumber);
    } catch (err) {
      setSubmitError(err.message || "We couldn't place your order. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-6 lg:grid-cols-[1fr_380px] lg:items-start">
      <div className="flex flex-col gap-8">
        <fieldset className="flex flex-col gap-4">
          <SectionTitle as="legend" className="mb-4">Who is it for?</SectionTitle>
          <TextField
            id="receiver-name"
            label="Receiver's name"
            value={values.receiverName}
            onChange={setField("receiverName")}
            error={errors.receiverName}
            autoComplete="name"
            maxLength={FIELD_LIMITS.personName}
          />
          <TextField
            id="receiver-phone"
            label="Receiver's mobile number"
            value={values.phone}
            onChange={setField("phone")}
            error={errors.phone}
            maxLength={FIELD_LIMITS.phoneInput}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="0771234567"
          />
        </fieldset>

        <fieldset className="flex flex-col gap-4">
          <SectionTitle as="legend" className="mb-4">Where should we send it?</SectionTitle>
          <TextField
            id="address"
            label="Address"
            value={values.address}
            onChange={setField("address")}
            error={errors.address}
            multiline
            autoComplete="street-address"
            maxLength={FIELD_LIMITS.address}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              id="city"
              label="City"
              value={values.city}
              onChange={setField("city")}
              error={errors.city}
              autoComplete="address-level2"
              maxLength={FIELD_LIMITS.city}
            />
            <TextField
              id="postal-code"
              label="Postal code (optional)"
              value={values.postalCode}
              onChange={setField("postalCode")}
              inputMode="numeric"
              autoComplete="postal-code"
              maxLength={FIELD_LIMITS.postalCode}
            />
          </div>
          <label className="flex min-h-11 items-center gap-3">
            <input
              type="checkbox"
              checked={values.saveAddress}
              onChange={(event) => setField("saveAddress")(event.target.checked)}
              className="size-5 accent-gold"
            />
            Save this address for next time
          </label>
        </fieldset>

        <fieldset className="flex flex-col gap-4">
          <SectionTitle as="legend" className="mb-4">When do you need it?</SectionTitle>
          <TextField
            id="needed-by"
            label="Needed by"
            value={values.neededBy}
            onChange={setField("neededBy")}
            error={errors.neededBy}
            type="date"
            min={earliestNeededBy}
            hint={`Earliest date: ${formatDate(earliestNeededBy)}`}
            className="max-w-xs"
          />
          <TextField
            id="notes"
            label="Notes (optional)"
            value={values.notes}
            onChange={setField("notes")}
            multiline
            placeholder='e.g. "Happy Birthday Amma" on the cake'
            maxLength={FIELD_LIMITS.notes}
          />
        </fieldset>
      </div>

      <aside className="flex flex-col gap-4 rounded-card bg-coconut p-5 shadow-counter lg:sticky lg:top-6">
        <SectionTitle>Your order</SectionTitle>
        <OrderItemsList lines={cartLines(items)} />
        <dl className="border-t border-husk/30 pt-3">
          <SummaryRow label="Sweets total" value={formatPrice(subtotal)} strong />
        </dl>
        <PostageNote />
        <p className="text-sm">Pay by bank transfer after we confirm the total.</p>

        <FormError>{submitError}</FormError>

        <button type="submit" disabled={submitting} className={buttonClass({ className: "w-full" })}>
          {submitting ? "Placing your order…" : "Place order"}
        </button>
      </aside>
    </form>
  );
}
