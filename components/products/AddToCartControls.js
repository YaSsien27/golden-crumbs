"use client";

import { useEffect, useState } from "react";
import QuantityStepper from "@/components/products/QuantityStepper";
import CartIcon from "@/components/icons/CartIcon";
import CheckIcon from "@/components/icons/CheckIcon";
import { buttonClass } from "@/components/ui/buttonClass";
import { useCart } from "@/hooks/useCart";

const ADDED_MESSAGE_MS = 1500;

// Quantity stepper + "Add to cart". Used on the menu stage and the item page.
// buttonStyle can recolour the button, e.g. to stand out on a coloured stage.
// layout: "column" (stepper above the button) or "row" (side by side).
// label: the button text, e.g. "Add Brownie to cart".
// iconOnly: a round button with a cart icon (shows a tick for a moment after adding).
export default function AddToCartControls({ product, className = "", buttonStyle, layout = "column", label = "Add to cart", iconOnly = false }) {
  const isRow = layout === "row";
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
    <div className={`flex gap-2 ${isRow ? "flex-wrap items-center" : "flex-col"} ${className}`}>
      <QuantityStepper
        value={quantity}
        onChange={setQuantity}
        label={`Quantity of ${product.name}`}
        className={isRow ? "" : "w-full justify-between"}
      />
      {iconOnly ? (
        <button
          type="button"
          onClick={handleAdd}
          style={buttonStyle}
          aria-label={justAdded ? "Added to cart" : `Add ${product.name} to cart`}
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gold text-jaggery"
        >
          {justAdded ? <CheckIcon className="size-5" /> : <CartIcon className="size-5" />}
        </button>
      ) : (
        <button type="button" onClick={handleAdd} style={buttonStyle} className={buttonClass({ size: "sm", className: isRow ? "" : "w-full" })}>
          {justAdded ? "Added to cart" : label}
        </button>
      )}
    </div>
  );
}
