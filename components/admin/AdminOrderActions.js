"use client";

import { useState } from "react";
import TextField from "@/components/ui/TextField";
import { buttonClass } from "@/components/ui/buttonClass";
import { updateOrder } from "@/services/orderService";
import { FIELD_LIMITS } from "@/lib/fieldLimits";
import FormError from "@/components/ui/FormError";

// The next step for an order, depending on its status.
export default function AdminOrderActions({ order, onChanged }) {
  const [postage, setPostage] = useState(order.delivery_fee?.toString() ?? "");
  const [courier, setCourier] = useState(order.courier_name ?? "");
  const [tracking, setTracking] = useState(order.tracking_number ?? "");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function save(changes) {
    setBusy(true);
    setError("");
    try {
      await updateOrder(order.id, changes);
      onChanged();
    } catch {
      setError("We couldn't update this order. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  function savePostage() {
    if (postage.trim() === "" || !(Number(postage) >= 0)) {
      setError("Please enter the postage (0 or more).");
      return;
    }
    save({ delivery_fee: Number(postage), status: "awaiting_payment" });
  }

  function markDispatched() {
    if (!courier.trim()) {
      setError("Please enter the courier or post service.");
      return;
    }
    save({ courier_name: courier.trim(), tracking_number: tracking.trim() || null, status: "dispatched" });
  }

  const primary = buttonClass({ size: "sm" });

  return (
    <div className="flex flex-col gap-3">
      {order.status === "pending" && (
        <div className="flex flex-wrap items-end gap-3">
          <TextField
            id={`postage-${order.id}`}
            label="Postage (Rs.)"
            value={postage}
            onChange={setPostage}
            type="number"
            min="0"
            inputMode="numeric"
            className="w-40"
          />
          <button type="button" onClick={savePostage} disabled={busy} className={primary}>
            Save postage and ask for payment
          </button>
        </div>
      )}

      {order.status === "awaiting_payment" && (
        <button
          type="button"
          onClick={() => save({ status: "paid", paid_at: new Date().toISOString() })}
          disabled={busy}
          className={`${primary} self-start`}
        >
          Mark as paid
        </button>
      )}

      {order.status === "paid" && (
        <button type="button" onClick={() => save({ status: "baking" })} disabled={busy} className={`${primary} self-start`}>
          Start baking
        </button>
      )}

      {order.status === "baking" && (
        <div className="flex flex-wrap items-end gap-3">
          <TextField
            id={`courier-${order.id}`}
            label="Courier or post service"
            value={courier}
            onChange={setCourier}
            placeholder="e.g. Sri Lanka Post"
            maxLength={FIELD_LIMITS.courier}
            className="w-56"
          />
          <TextField
            id={`tracking-${order.id}`}
            label="Tracking number (optional)"
            value={tracking}
            onChange={setTracking}
            maxLength={FIELD_LIMITS.trackingNumber}
            className="w-56"
          />
          <button type="button" onClick={markDispatched} disabled={busy} className={primary}>
            Mark dispatched
          </button>
        </div>
      )}

      {order.status === "dispatched" && (
        <button
          type="button"
          onClick={() => save({ status: "delivered" })}
          disabled={busy}
          className={`${primary} self-start`}
        >
          Mark delivered
        </button>
      )}

      <FormError className="text-sm">{error}</FormError>
    </div>
  );
}
