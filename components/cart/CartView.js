"use client";

import Link from "next/link";
import EmptyCart from "@/components/cart/EmptyCart";
import ProductImage from "@/components/products/ProductImage";
import QuantityStepper from "@/components/products/QuantityStepper";
import PostageNote from "@/components/orders/PostageNote";
import SummaryRow from "@/components/orders/SummaryRow";
import PageMessage from "@/components/ui/PageMessage";
import { buttonClass } from "@/components/ui/buttonClass";
import { useCart } from "@/hooks/useCart";
import { useHydrated } from "@/hooks/useHydrated";
import { formatPrice } from "@/lib/format";

export default function CartView() {
  const hydrated = useHydrated();
  const { items, subtotal, updateQuantity, removeItem } = useCart();

  if (!hydrated) return <PageMessage>Loading your cart…</PageMessage>;
  if (items.length === 0) return <EmptyCart />;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px] lg:items-start">
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li key={item.productId} className="flex gap-3 rounded-card bg-coconut p-3 shadow-counter">
            <ProductImage
              name={item.name}
              imageUrl={item.imageUrl}
              sizes="80px"
              className="w-20 shrink-0"
              letterClass="text-2xl"
            />
            <div className="flex flex-1 flex-col gap-2">
              <div className="flex justify-between gap-2">
                <Link href={`/menu/${item.productId}`} className="font-display font-semibold">
                  {item.name}
                </Link>
                <p className="font-display font-bold">{formatPrice(item.price * item.quantity)}</p>
              </div>
              <p className="text-sm text-husk">{formatPrice(item.price)} each</p>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <QuantityStepper
                  value={item.quantity}
                  onChange={(quantity) => updateQuantity(item.productId, quantity)}
                  label={`Quantity of ${item.name}`}
                />
                <button
                  type="button"
                  onClick={() => removeItem(item.productId)}
                  className="min-h-11 px-2 text-sm font-semibold text-chili underline"
                >
                  Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <aside className="flex flex-col gap-4 rounded-card bg-coconut p-5 shadow-counter">
        <dl>
          <SummaryRow label="Sweets total" value={formatPrice(subtotal)} strong />
        </dl>
        <PostageNote />
        <Link href="/checkout" className={buttonClass({ className: "w-full" })}>
          Checkout
        </Link>
      </aside>
    </div>
  );
}
