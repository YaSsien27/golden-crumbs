"use client";

import { useEffect, useState } from "react";
import QuantityStepper from "@/components/products/QuantityStepper";
import { buttonClass } from "@/components/ui/buttonClass";
import { useCart } from "@/hooks/useCart";

const ADDED_MESSAGE_MS = 1500;

// Quantity stepper + "Add to cart". Used on the menu cards and the item page.
export default function AddToCartControls({ product, className = "" }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  // Show "Added to cart" for a moment, then go back to "Add to cart".
  useEffect(() => {
    if (!justAdded) return;
    const timer = setTimeout(() => setJustAdded(false), ADDED_MESSAGE_MS);
    return () => clearTimeout(timer);
  }, [justAdded]);

  function handleAdd() {
    addItem(product, quantity);
    setQuantity(1);
    setJustAdded(true);
  }

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <QuantityStepper
        value={quantity}
        onChange={setQuantity}
        label={`Quantity of ${product.name}`}
        className="w-full justify-between"
      />
      <button type="button" onClick={handleAdd} className={buttonClass({ size: "sm", className: "w-full" })}>
        {justAdded ? "Added to cart" : "Add to cart"}
      </button>
    </div>
  );
}
