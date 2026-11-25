"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/hooks/useCart";
import CartIcon from "@/components/icons/CartIcon";

// Pages that already show the cart, or are admin pages, where the button would be in the way.
const HIDDEN_ON = ["/cart", "/checkout"];
const HIDDEN_UNDER = "/admin";

export default function FloatingCartButton() {
  const pathname = usePathname();
  const { itemCount } = useCart();

  if (HIDDEN_ON.includes(pathname) || pathname.startsWith(HIDDEN_UNDER)) return null;

  const countLabel = itemCount === 1 ? "1 item" : `${itemCount} items`;

  return (
    <Link
      href="/cart"
      aria-label={`Cart, ${countLabel}`}
      className="fixed right-4 bottom-4 z-40 flex size-14 items-center justify-center rounded-full bg-jaggery text-cream shadow-counter ring-2 ring-cream md:right-8 md:bottom-8"
    >
      <CartIcon className="size-6" />
      {itemCount > 0 && (
        // key={itemCount} replays the small bounce each time the count changes
        <span
          key={itemCount}
          className="absolute -top-1 -right-1 flex h-6 min-w-6 animate-cart-bounce items-center justify-center rounded-full bg-gold px-1.5 text-xs font-bold text-jaggery motion-reduce:animate-none"
        >
          {itemCount}
        </span>
      )}
    </Link>
  );
}
