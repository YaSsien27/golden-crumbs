"use client";

import { useState } from "react";
import { buttonClass } from "@/components/ui/buttonClass";

// Courier and tracking number once the order is dispatched.
export default function TrackingBox({ order }) {
  const [copied, setCopied] = useState(false);

  async function copyTrackingNumber() {
    try {
      await navigator.clipboard.writeText(order.tracking_number);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="rounded-card border border-leaf bg-coconut p-4">
      <h3 className="font-display text-lg font-semibold">On its way with {order.courier_name}</h3>
      {order.tracking_number && (
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <p>
            Tracking number: <strong>{order.tracking_number}</strong>
          </p>
          <button type="button" onClick={copyTrackingNumber} className={buttonClass({ variant: "secondary", size: "sm" })}>
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      )}
    </section>
  );
}
