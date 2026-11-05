"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { buttonClass } from "@/components/ui/buttonClass";
import { useCart } from "@/hooks/useCart";

// Puts the same sweets back in the cart (at today's prices) and opens the cart.
// Sweets that are no longer on the menu are skipped.
export default function ReorderButton({ order }) {
  const router = useRouter();
  const { addItem } = useCart();
  const [message, setMessage] = useState("");

  function handleReorder() {
    const available = order.order_items.filter((item) => item.products?.is_active);
    if (available.length === 0) {
      setMessage("These sweets aren't on the menu any more.");
      return;
    }
    available.forEach((item) => addItem(item.products, item.quantity));
    router.push("/cart");
  }

  return (
    <div>
      <button type="button" onClick={handleReorder} className={buttonClass({ variant: "secondary", size: "sm" })}>
        Reorder
      </button>
      {message && <p className="mt-1 text-sm text-husk">{message}</p>}
    </div>
  );
}
